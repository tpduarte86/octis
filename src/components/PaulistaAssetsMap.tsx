import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';
import type L from 'leaflet';
import {
  ArrowDownRight,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  Layers,
  LocateFixed,
  MapPin,
  TrainFront,
} from 'lucide-react';
import type {
  PresentationBuilding,
  PresentationBuildingClass,
} from '../data/paulistaPresentationData';

type BasemapMode = 'clean' | 'streets';

interface PaulistaAssetsMapProps {
  buildings: PresentationBuilding[];
  shortlist: string[];
  focusedSlug: string | null;
  onSelectSlug: (slug: string | null) => void;
  onToggleShortlist: (slug: string) => void;
  onJumpToCard: (slug: string) => void;
}

interface MetroStation {
  name: string;
  line: string;
  lat: number;
  lng: number;
}

const METRO_STATIONS: MetroStation[] = [
  { name: 'Metrô Consolação / Paulista', line: 'L2-Verde · L4-Amarela', lat: -23.554308, lng: -46.660365 },
  { name: 'Metrô Trianon-MASP', line: 'L2-Verde', lat: -23.563312, lng: -46.654203 },
  { name: 'Metrô Brigadeiro', line: 'L2-Verde', lat: -23.568589, lng: -46.647763 },
  { name: 'Metrô Higienópolis-Mackenzie', line: 'L4-Amarela', lat: -23.548619, lng: -46.652307 },
];

const viteEnv =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};

const CARTO_API_KEY =
  viteEnv.VITE_CARTO_BASEMAPS_KEY || 'cb1_5r78_1_0b6a5bb63159eb799e4c1464';

const CARTO_TILE_LAYERS: Record<
  BasemapMode,
  { url: string; attribution: string }
> = {
  clean: {
    url: `https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png?key=${encodeURIComponent(
      CARTO_API_KEY
    )}`,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions" target="_blank" rel="noopener noreferrer">CARTO</a>',
  },
  streets: {
    url: `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${encodeURIComponent(
      CARTO_API_KEY
    )}`,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions" target="_blank" rel="noopener noreferrer">CARTO</a>',
  },
};

const OSM_FALLBACK_LAYER = {
  url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
};

const CLASS_PIN_STYLE: Record<
  PresentationBuildingClass,
  { bg: string; fg: string; border: string; label: string }
> = {
  AAA: { bg: '#c59b27', fg: '#0a1d37', border: '#ffffff', label: 'Classe AAA' },
  A: { bg: '#0a1d37', fg: '#ffffff', border: '#ffffff', label: 'Classe A' },
  BB: { bg: '#334155', fg: '#ffffff', border: '#ffffff', label: 'Classe BB' },
  B: { bg: '#ffffff', fg: '#0a1d37', border: '#0a1d37', label: 'Classe B' },
};

function padIndex(n: number): string {
  return String(n).padStart(2, '0');
}

function formatInt(value: number): string {
  return new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 }).format(value);
}

function formatCurrency(value: number): string {
  return `R$ ${new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)}`;
}

function buildMapsUrl(b: PresentationBuilding): string {
  const q = encodeURIComponent(`${b.name}, ${b.street}, ${b.number}, São Paulo - SP`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function PaulistaAssetsMap({
  buildings,
  shortlist,
  focusedSlug,
  onSelectSlug,
  onToggleShortlist,
  onJumpToCard,
}: PaulistaAssetsMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const leafletRef = useRef<typeof L | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const metroLayerRef = useRef<L.LayerGroup | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const [basemap, setBasemap] = useState<BasemapMode>('clean');
  const [useOsmFallback, setUseOsmFallback] = useState(false);
  const [showMetro, setShowMetro] = useState(true);

  const selectedBuilding = useMemo(() => {
    if (buildings.length === 0) return null;
    if (focusedSlug) {
      const found = buildings.find((b) => b.slug === focusedSlug);
      if (found) return found;
    }
    return buildings[0];
  }, [buildings, focusedSlug]);

  // Initialize Leaflet map strictly on the client (SSG/SSR safe)
  useEffect(() => {
    let cancelled = false;

    async function initMap() {
      if (!mapContainerRef.current || mapInstanceRef.current) return;
      const leafletMod = await import('leaflet');
      const Leaflet = leafletMod.default ?? leafletMod;
      if (cancelled || !mapContainerRef.current) return;

      leafletRef.current = Leaflet;

      const map = Leaflet.map(mapContainerRef.current, {
        center: [-23.5585, -46.6545],
        zoom: 14,
        scrollWheelZoom: false,
        zoomControl: false,
      });

      Leaflet.control.zoom({ position: 'bottomright' }).addTo(map);

      markersLayerRef.current = Leaflet.layerGroup().addTo(map);
      metroLayerRef.current = Leaflet.layerGroup().addTo(map);
      mapInstanceRef.current = map;
      setMapReady(true);

      // Ensure crisp sizing after initial layout paint
      requestAnimationFrame(() => {
        map.invalidateSize();
      });
    }

    initMap();

    return () => {
      cancelled = true;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        tileLayerRef.current = null;
        markersLayerRef.current = null;
        metroLayerRef.current = null;
      }
    };
  }, []);

  // Load CARTO tiles (Positron / Voyager) with automatic OSM fallback if host referrer is rejected
  useEffect(() => {
    const Leaflet = leafletRef.current;
    const map = mapInstanceRef.current;
    if (!mapReady || !Leaflet || !map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
      tileLayerRef.current = null;
    }

    if (useOsmFallback) {
      const osmLayer = Leaflet.tileLayer(OSM_FALLBACK_LAYER.url, {
        attribution: OSM_FALLBACK_LAYER.attribution,
        maxZoom: 19,
        className: basemap === 'clean' ? 'octis-osm-clean-tiles' : '',
      });
      osmLayer.addTo(map);
      osmLayer.bringToBack();
      tileLayerRef.current = osmLayer;
      return;
    }

    const tileCfg = CARTO_TILE_LAYERS[basemap];
    let errorCount = 0;
    const nextLayer = Leaflet.tileLayer(tileCfg.url, {
      attribution: tileCfg.attribution,
      maxZoom: 19,
    });

    nextLayer.on('tileerror', () => {
      errorCount += 1;
      if (errorCount >= 2) {
        setUseOsmFallback(true);
      }
    });

    nextLayer.addTo(map);
    nextLayer.bringToBack();
    tileLayerRef.current = nextLayer;
  }, [basemap, useOsmFallback, mapReady]);

  // Render Metro stations overlay
  useEffect(() => {
    const Leaflet = leafletRef.current;
    const metroLayer = metroLayerRef.current;
    if (!mapReady || !Leaflet || !metroLayer) return;

    metroLayer.clearLayers();
    if (!showMetro) return;

    for (const station of METRO_STATIONS) {
      const icon = Leaflet.divIcon({
        className: 'octis-metro-icon',
        html: `<div style="width:20px;height:20px;border-radius:3px;background:#ffffff;border:1.5px solid #475569;color:#0a1d37;font-family:'IBM Plex Mono',monospace;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 4px rgba(15,23,42,0.18);">M</div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      });

      const marker = Leaflet.marker([station.lat, station.lng], {
        icon,
        zIndexOffset: -200,
      });

      marker.bindTooltip(
        `<div style="font-family:'IBM Plex Sans',sans-serif;font-size:11px;line-height:1.35;"><strong>${escapeHtml(
          station.name
        )}</strong><br/><span style="color:#64748b;">${escapeHtml(station.line)}</span></div>`,
        { direction: 'top', offset: [0, -10], className: 'octis-map-tooltip' }
      );

      marker.addTo(metroLayer);
    }
  }, [showMetro, mapReady]);

  // Render numbered building markers synced with filter, focus & shortlist
  useEffect(() => {
    const Leaflet = leafletRef.current;
    const markersLayer = markersLayerRef.current;
    if (!mapReady || !Leaflet || !markersLayer) return;

    markersLayer.clearLayers();

    for (const b of buildings) {
      const isSelected = selectedBuilding?.slug === b.slug;
      const isShortlisted = shortlist.includes(b.slug);
      const pinStyle = CLASS_PIN_STYLE[b.buildingClass];
      const size = isSelected ? 34 : 28;
      const ringShadow = isSelected
        ? '0 0 0 3px #c59b27, 0 6px 14px rgba(10,29,55,0.34)'
        : isShortlisted
        ? '0 0 0 2px #c59b27, 0 3px 8px rgba(10,29,55,0.22)'
        : '0 2px 7px rgba(10,29,55,0.24)';

      const icon = Leaflet.divIcon({
        className: 'octis-asset-pin',
        html: `<div style="width:${size}px;height:${size}px;border-radius:9999px;background:${
          pinStyle.bg
        };color:${pinStyle.fg};border:2px solid ${
          pinStyle.border
        };box-shadow:${ringShadow};font-family:'IBM Plex Mono',monospace;font-size:${
          isSelected ? 12 : 11
        }px;font-weight:700;display:flex;align-items:center;justify-content:center;transition:transform 150ms ease;cursor:pointer;">${padIndex(
          b.index
        )}</div>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      });

      const marker = Leaflet.marker([b.coordinates.lat, b.coordinates.lng], {
        icon,
        zIndexOffset: isSelected ? 1000 : b.buildingClass === 'AAA' ? 200 : 100,
      });

      const rentLabel =
        b.askingRentM2 !== null ? `${formatCurrency(b.askingRentM2)}/m²` : 'Sob consulta';

      marker.bindTooltip(
        `<div style="font-family:'IBM Plex Sans',sans-serif;font-size:11.5px;line-height:1.35;">
          <div style="font-weight:600;color:#0a1d37;">${padIndex(b.index)} · ${escapeHtml(
          b.name
        )}</div>
          <div style="color:#475569;font-family:'IBM Plex Mono',monospace;font-size:10.5px;margin-top:2px;">
            Classe ${b.buildingClass} · ${formatInt(b.availableAreaM2)} m² · ${escapeHtml(rentLabel)}
          </div>
        </div>`,
        { direction: 'top', offset: [0, -14], className: 'octis-map-tooltip' }
      );

      marker.on('click', () => {
        onSelectSlug(b.slug);
      });

      marker.addTo(markersLayer);
    }
  }, [buildings, selectedBuilding?.slug, shortlist, mapReady, onSelectSlug]);

  // Fit bounds when building list changes
  const fitAllBuildings = () => {
    const Leaflet = leafletRef.current;
    const map = mapInstanceRef.current;
    if (!Leaflet || !map || buildings.length === 0) return;

    if (buildings.length === 1) {
      map.flyTo([buildings[0].coordinates.lat, buildings[0].coordinates.lng], 16, {
        duration: 0.55,
      });
      return;
    }

    const bounds = Leaflet.latLngBounds(
      buildings.map((b) => [b.coordinates.lat, b.coordinates.lng] as [number, number])
    );
    map.fitBounds(bounds, { padding: [46, 46], maxZoom: 16 });
  };

  useEffect(() => {
    if (!mapReady) return;
    fitAllBuildings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [buildings.length, mapReady]);

  // Smoothly pan/zoom when user clicks a specific building
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!mapReady || !map || !focusedSlug) return;
    const target = buildings.find((b) => b.slug === focusedSlug);
    if (!target) return;

    const currentZoom = map.getZoom();
    map.flyTo([target.coordinates.lat, target.coordinates.lng], Math.max(currentZoom, 15), {
      duration: 0.45,
    });
  }, [focusedSlug, buildings, mapReady]);

  return (
    <div className="border border-slate-200 bg-white">
      {/* Map Utility Bar */}
      <div className="px-4 sm:px-6 py-3 border-b border-slate-200 bg-[#f8fafc] flex flex-wrap items-center justify-between gap-3">
        {/* Clean Legend (Zero-Pill Editorial Metadata) */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
          {(['AAA', 'A', 'BB', 'B'] as PresentationBuildingClass[]).map((cls) => {
            const style = CLASS_PIN_STYLE[cls];
            return (
              <span key={cls} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span
                  className="inline-block w-3 h-3 rounded-full shrink-0"
                  style={{
                    backgroundColor: style.bg,
                    border:
                      cls === 'B'
                        ? '1.5px solid #0a1d37'
                        : '1px solid rgba(10, 29, 55, 0.25)',
                  }}
                  aria-hidden="true"
                />
                <span>{style.label}</span>
              </span>
            );
          })}
        </div>

        {/* Interactive Map Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center bg-slate-200/70 p-0.5">
            <button
              type="button"
              onClick={() => setBasemap('clean')}
              className={`px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                basemap === 'clean'
                  ? 'bg-white text-[#0a1d37] shadow-xs'
                  : 'text-slate-600 hover:text-[#0a1d37]'
              }`}
            >
              Mapa clean
            </button>
            <button
              type="button"
              onClick={() => setBasemap('streets')}
              className={`px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer inline-flex items-center gap-1 ${
                basemap === 'streets'
                  ? 'bg-white text-[#0a1d37] shadow-xs'
                  : 'text-slate-600 hover:text-[#0a1d37]'
              }`}
            >
              <Layers className="w-3 h-3" />
              Ruas detalhadas
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowMetro((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
              showMetro
                ? 'border-[#0a1d37] bg-[#0a1d37] text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:border-[#0a1d37]'
            }`}
          >
            <TrainFront className="w-3.5 h-3.5" />
            Metrô
          </button>

          <button
            type="button"
            onClick={() => {
              onSelectSlug(null);
              fitAllBuildings();
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border border-slate-300 bg-white text-[#0a1d37] hover:border-[#0a1d37] transition-colors whitespace-nowrap cursor-pointer"
          >
            <LocateFixed className="w-3.5 h-3.5" />
            Enquadrar todos
          </button>
        </div>
      </div>

      {/* Asymmetric 12-Col Split: Left Interactive Canvas | Right Inspector & Index */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Interactive Map Viewport */}
        <div className="lg:col-span-8 relative min-h-[440px] lg:min-h-[580px] bg-slate-100 border-b lg:border-b-0 lg:border-r border-slate-200">
          <div
            ref={mapContainerRef}
            className="w-full h-[440px] lg:h-[580px] z-0"
            aria-label="Mapa interativo dos edifícios corporativos na região da Avenida Paulista"
          />
          {!mapReady && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#f8fafc] text-xs text-slate-500">
              Carregando mapa interativo da região da Paulista...
            </div>
          )}
        </div>

        {/* Synchronized Inspector + Building Index */}
        <div className="lg:col-span-4 flex flex-col bg-white lg:h-[580px]">
          {selectedBuilding ? (
            <div className="p-4 sm:p-5 border-b border-slate-200 bg-[#f8fafc] shrink-0">
              <div className="flex gap-3.5">
                {selectedBuilding.photos[0] && (
                  <img
                    src={selectedBuilding.photos[0].src}
                    alt={selectedBuilding.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 object-cover border border-slate-200 shrink-0 bg-slate-100"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
                    <span className="font-mono font-semibold text-[#0a1d37]">
                      {padIndex(selectedBuilding.index)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#0a1d37]">
                      Classe {selectedBuilding.buildingClass}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{selectedBuilding.neighborhood}</span>
                  </div>
                  <h3 className="text-base font-semibold text-[#0a1d37] mt-0.5 leading-snug">
                    <Link
                      to={`/edificios/${selectedBuilding.octisDetailSlug || selectedBuilding.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-[#0a1d37] hover:underline underline-offset-2 transition-colors"
                      title={`Abrir página dedicada de ${selectedBuilding.name}`}
                    >
                      <span>{selectedBuilding.name}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#996515] shrink-0 transition-colors" />
                    </Link>
                  </h3>
                  <a
                    href={buildMapsUrl(selectedBuilding)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-slate-600 hover:text-[#0a1d37] underline decoration-slate-300 underline-offset-2 inline-flex items-center gap-1 mt-1"
                  >
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="truncate">
                      {selectedBuilding.street}, {selectedBuilding.number}
                    </span>
                    <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                  </a>
                </div>
              </div>

              <dl className="grid grid-cols-3 gap-2 mt-3.5 pt-3 border-t border-slate-200 text-xs">
                <div>
                  <dt className="text-[10.5px] text-slate-500">Disponível</dt>
                  <dd className="font-mono tabular-nums font-semibold text-[#0a1d37] mt-0.5">
                    {formatInt(selectedBuilding.availableAreaM2)} m²
                  </dd>
                </div>
                <div>
                  <dt className="text-[10.5px] text-slate-500">Aluguel</dt>
                  <dd className="font-mono tabular-nums font-semibold text-[#0a1d37] mt-0.5">
                    {selectedBuilding.askingRentM2 !== null
                      ? formatCurrency(selectedBuilding.askingRentM2)
                      : 'Sob consulta'}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10.5px] text-slate-500">Total / m²</dt>
                  <dd className="font-mono tabular-nums font-bold text-[#0a1d37] mt-0.5">
                    {formatCurrency(selectedBuilding.totalM2)}
                  </dd>
                </div>
              </dl>

              {selectedBuilding.implantationPlan && (
                <p className="text-[11px] font-mono text-[#0a1d37] mt-2.5 pt-2 border-t border-slate-200/80">
                  Implantação: {selectedBuilding.implantationPlan.shortLabel}
                </p>
              )}

              <div className="flex items-center gap-2 mt-3.5">
                <button
                  type="button"
                  onClick={() => onJumpToCard(selectedBuilding.slug)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#0a1d37] text-white hover:bg-[#122b4f] transition-colors whitespace-nowrap cursor-pointer btn-navy"
                  data-button-navy="true"
                >
                  Ver ficha e plantas
                  <ArrowDownRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleShortlist(selectedBuilding.slug)}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                    shortlist.includes(selectedBuilding.slug)
                      ? 'border-[#0a1d37] bg-[#0a1d37] text-white'
                      : 'border-slate-300 bg-white text-[#0a1d37] hover:border-[#0a1d37]'
                  }`}
                  aria-label={
                    shortlist.includes(selectedBuilding.slug)
                      ? `Remover ${selectedBuilding.name} da shortlist`
                      : `Incluir ${selectedBuilding.name} na shortlist`
                  }
                >
                  {shortlist.includes(selectedBuilding.slug) ? (
                    <BookmarkCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                  ) : (
                    <Bookmark className="w-3.5 h-3.5" />
                  )}
                  Shortlist
                </button>
              </div>
            </div>
          ) : (
            <div className="p-6 border-b border-slate-200 text-xs text-slate-500 text-center">
              Nenhum ativo disponível para o filtro selecionado.
            </div>
          )}

          {/* Synchronized Building Directory */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {buildings.map((b) => {
              const isSelected = selectedBuilding?.slug === b.slug;
              const isShortlisted = shortlist.includes(b.slug);
              return (
                <button
                  key={b.slug}
                  type="button"
                  onClick={() => onSelectSlug(b.slug)}
                  className={`w-full px-4 py-2.5 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#0a1d37]/[0.06]' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="min-w-0 flex items-center gap-2.5">
                    <span
                      className="w-6 h-6 rounded-full shrink-0 inline-flex items-center justify-center font-mono text-[10px] font-bold"
                      style={{
                        backgroundColor: CLASS_PIN_STYLE[b.buildingClass].bg,
                        color: CLASS_PIN_STYLE[b.buildingClass].fg,
                        border:
                          b.buildingClass === 'B'
                            ? '1.5px solid #0a1d37'
                            : '1px solid rgba(10, 29, 55, 0.15)',
                      }}
                    >
                      {padIndex(b.index)}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-xs truncate ${
                            isSelected
                              ? 'font-semibold text-[#0a1d37]'
                              : 'font-medium text-slate-800'
                          }`}
                        >
                          {b.name}
                        </span>
                        {isShortlisted && (
                          <BookmarkCheck className="w-3 h-3 text-[#c59b27] shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 truncate">
                        {b.street}, {b.number}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0 font-mono tabular-nums">
                    <div className="text-[11px] font-semibold text-[#0a1d37]">
                      {formatInt(b.availableAreaM2)} m²
                    </div>
                    <div className="text-[10px] text-slate-500">
                      {b.askingRentM2 !== null ? formatCurrency(b.askingRentM2) : 'Sob consulta'}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
