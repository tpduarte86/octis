import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Bookmark,
  BookmarkCheck,
  Crosshair,
  ExternalLink,
  Loader2,
  MapPin,
} from 'lucide-react';
import type {
  PresentationBuilding,
  PresentationBuildingClass,
} from '../data/paulistaPresentationData';

interface ResolvedCoordinate {
  lat: number;
  lng: number;
  placeId?: string;
  cachedAt: number;
}

type CoordRecord = Record<string, ResolvedCoordinate>;

// Initial viewport framing centered on Avenida Paulista, Sao Paulo (used only before API coordinates load)
const PAULISTA_DEFAULT_CENTER: google.maps.LatLngLiteral = {
  lat: -23.5614,
  lng: -46.6559,
};

// ToS-compliant 7-day client cache window (strictly within Google Maps Platform 30-day lat/lng limit)
const COORD_CACHE_KEY = 'octis_paulista_assets_coords_v1';
const COORD_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

const Z_INDEX_SELECTED = 1000;
const Z_INDEX_HOVER = 999;

// Module-level in-flight share to prevent duplicate Places API calls across React StrictMode remounts
let sharedResolutionInFlight: { key: string; promise: Promise<void> } | null = null;

function readValidCache(): CoordRecord {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(COORD_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as CoordRecord;
    const now = Date.now();
    const valid: CoordRecord = {};
    for (const [slug, entry] of Object.entries(parsed)) {
      if (
        entry &&
        typeof entry.lat === 'number' &&
        typeof entry.lng === 'number' &&
        typeof entry.cachedAt === 'number' &&
        now - entry.cachedAt < COORD_CACHE_TTL_MS
      ) {
        valid[slug] = entry;
      }
    }
    return valid;
  } catch {
    return {};
  }
}

function writeCache(coords: CoordRecord): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(COORD_CACHE_KEY, JSON.stringify(coords));
  } catch {
    // Ignore storage quota errors in private browsing modes
  }
}

function isQuotaError(err: unknown): boolean {
  const msg = String(err ?? '').toUpperCase();
  return (
    msg.includes('429') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QUOTA')
  );
}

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

function getMarkerPalette(
  buildingClass: PresentationBuildingClass,
  isSelected: boolean
): { bg: string; text: string; border: string; tip: string } {
  if (isSelected) {
    return {
      bg: 'bg-[#c59b27]',
      text: 'text-[#0a1d37]',
      border: 'border-[#0a1d37]',
      tip: 'border-t-[#0a1d37]',
    };
  }
  switch (buildingClass) {
    case 'AAA':
      return {
        bg: 'bg-[#c59b27]',
        text: 'text-[#0a1d37]',
        border: 'border-[#996515]',
        tip: 'border-t-[#996515]',
      };
    case 'A':
      return {
        bg: 'bg-[#0a1d37]',
        text: 'text-white',
        border: 'border-white',
        tip: 'border-t-[#0a1d37]',
      };
    case 'BB':
      return {
        bg: 'bg-[#334155]',
        text: 'text-white',
        border: 'border-white',
        tip: 'border-t-[#334155]',
      };
    case 'B':
    default:
      return {
        bg: 'bg-white',
        text: 'text-[#0a1d37]',
        border: 'border-[#0a1d37]',
        tip: 'border-t-[#0a1d37]',
      };
  }
}

interface AssetMarkerItemProps {
  key?: string | number;
  building: PresentationBuilding;
  position: google.maps.LatLngLiteral;
  zIndex: number;
  isSelected: boolean;
  isHovered: boolean;
  isShortlisted: boolean;
  onRegisterMarker: (
    slug: string,
    marker: google.maps.marker.AdvancedMarkerElement | null
  ) => void;
  onSelect: (slug: string, marker: google.maps.marker.AdvancedMarkerElement | null) => void;
  onHover: (slug: string | null) => void;
}

function AssetMarkerItem({
  building,
  position,
  zIndex,
  isSelected,
  isHovered,
  isShortlisted,
  onRegisterMarker,
  onSelect,
  onHover,
}: AssetMarkerItemProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  useEffect(() => {
    onRegisterMarker(building.slug, marker);
    return () => {
      onRegisterMarker(building.slug, null);
    };
  }, [building.slug, marker, onRegisterMarker]);

  const palette = getMarkerPalette(building.buildingClass, isSelected);
  const elevated = isSelected || isHovered;

  return (
    <AdvancedMarker
      ref={markerRef}
      position={position}
      zIndex={zIndex}
      title={`${padIndex(building.index)} - ${building.name} (${building.street}, ${building.number})`}
      onClick={() => onSelect(building.slug, marker)}
      onMouseEnter={() => onHover(building.slug)}
      onMouseLeave={() => onHover(null)}
    >
      <div
        className={`relative flex flex-col items-center transition-transform duration-150 select-none ${
          elevated ? 'scale-115' : 'hover:scale-110'
        }`}
      >
        <div
          className={`flex items-center gap-1 px-2 py-1 border text-[11px] font-mono font-bold leading-none shadow-md ${
            palette.bg
          } ${palette.text} ${palette.border} ${
            isShortlisted ? 'ring-2 ring-[#c59b27] ring-offset-1' : ''
          }`}
        >
          <span>{padIndex(building.index)}</span>
          {elevated && (
            <span className="font-sans font-semibold text-[10px] max-w-[130px] truncate pl-0.5">
              {building.name}
            </span>
          )}
        </div>
        <div
          className={`w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[6px] ${palette.tip}`}
        />
      </div>
    </AdvancedMarker>
  );
}

interface PaulistaMapCanvasProps {
  allBuildings: PresentationBuilding[];
  filteredBuildings: PresentationBuilding[];
  shortlist: string[];
  focusedSlug: string | null;
  onClearFocusedSlug: () => void;
  onToggleShortlist: (slug: string) => void;
  onJumpToBuilding: (slug: string) => void;
}

function PaulistaMapCanvas({
  allBuildings,
  filteredBuildings,
  shortlist,
  focusedSlug,
  onClearFocusedSlug,
  onToggleShortlist,
  onJumpToBuilding,
}: PaulistaMapCanvasProps) {
  const map = useMap();
  const placesLibrary = useMapsLibrary('places');
  const coreLibrary = useMapsLibrary('core');

  const [coords, setCoords] = useState<CoordRecord>(() => readValidCache());
  const [resolvingCount, setResolvingCount] = useState<number>(0);
  const [resolutionError, setResolutionError] = useState<string | null>(null);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const markerInstancesRef = useRef<
    Record<string, google.maps.marker.AdvancedMarkerElement | null>
  >({});
  const lastResolvedKeyRef = useRef<string>('');
  const allBuildingsRef = useRef<PresentationBuilding[]>(allBuildings);
  allBuildingsRef.current = allBuildings;

  const buildingsKey = useMemo(
    () => allBuildings.map((b) => b.slug).join('|'),
    [allBuildings]
  );

  // Resolve coordinates for any uncached buildings via Places API (New) Place.searchByText
  useEffect(() => {
    if (!placesLibrary || !buildingsKey) return;
    if (lastResolvedKeyRef.current === buildingsKey) return;

    const currentCache = readValidCache();
    const missing = allBuildingsRef.current.filter((b) => !currentCache[b.slug]);

    if (missing.length === 0) {
      setCoords(currentCache);
      lastResolvedKeyRef.current = buildingsKey;
      return;
    }

    let cancelled = false;
    setResolvingCount(missing.length);
    setResolutionError(null);

    const runResolution = async () => {
      const working: CoordRecord = { ...currentCache };
      let remaining = missing.length;
      const BATCH_SIZE = 4;

      for (let i = 0; i < missing.length; i += BATCH_SIZE) {
        if (cancelled) return;
        const batch = missing.slice(i, i + BATCH_SIZE);
        let quotaHit = false;

        await Promise.all(
          batch.map(async (building) => {
            try {
              const queries = [
                `${building.name}, ${building.street}, ${building.number}, São Paulo, SP`,
                `${building.street}, ${building.number}, ${building.neighborhood}, São Paulo, SP`,
              ];

              let matchedLat: number | null = null;
              let matchedLng: number | null = null;
              let matchedId: string | undefined;

              for (const textQuery of queries) {
                const response = await placesLibrary.Place.searchByText({
                  textQuery,
                  fields: ['id', 'location'],
                  maxResultCount: 1,
                  language: 'pt-BR',
                  region: 'BR',
                });
                const place = response?.places?.[0];
                const loc = place?.location;
                if (loc) {
                  matchedLat = typeof loc.lat === 'function' ? loc.lat() : Number(loc.lat);
                  matchedLng = typeof loc.lng === 'function' ? loc.lng() : Number(loc.lng);
                  matchedId = place.id;
                  break;
                }
              }

              if (
                matchedLat !== null &&
                matchedLng !== null &&
                Number.isFinite(matchedLat) &&
                Number.isFinite(matchedLng)
              ) {
                working[building.slug] = {
                  lat: matchedLat,
                  lng: matchedLng,
                  placeId: matchedId,
                  cachedAt: Date.now(),
                };
              }
            } catch (err) {
              if (isQuotaError(err)) {
                quotaHit = true;
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
                }
              } else {
                console.error(`Erro ao localizar ${building.name}:`, err);
              }
            } finally {
              remaining -= 1;
            }
          })
        );

        writeCache(working);
        if (!cancelled) {
          setCoords({ ...working });
          setResolvingCount(Math.max(0, remaining));
        }

        if (quotaHit) {
          if (!cancelled) {
            setResolutionError(
              'Limite temporário de consultas atingido ao localizar parte dos endereços.'
            );
            setResolvingCount(0);
          }
          break;
        }
      }

      if (!cancelled) {
        lastResolvedKeyRef.current = buildingsKey;
        setResolvingCount(0);
      }
    };

    if (!sharedResolutionInFlight || sharedResolutionInFlight.key !== buildingsKey) {
      const promise = runResolution().finally(() => {
        if (sharedResolutionInFlight?.key === buildingsKey) {
          sharedResolutionInFlight = null;
        }
      });
      sharedResolutionInFlight = { key: buildingsKey, promise };
    } else {
      void sharedResolutionInFlight.promise.then(() => {
        if (!cancelled) {
          setCoords(readValidCache());
          setResolvingCount(0);
          lastResolvedKeyRef.current = buildingsKey;
        }
      });
    }

    return () => {
      cancelled = true;
    };
  }, [placesLibrary, buildingsKey]);

  const handleRegisterMarker = useCallback(
    (slug: string, marker: google.maps.marker.AdvancedMarkerElement | null) => {
      markerInstancesRef.current[slug] = marker;
    },
    []
  );

  const visibleWithCoords = useMemo(() => {
    const items = filteredBuildings
      .map((building) => {
        const coord = coords[building.slug];
        return coord ? { building, coord } : null;
      })
      .filter((x): x is { building: PresentationBuilding; coord: ResolvedCoordinate } => x !== null);

    // Sort by latitude descending so southern pins stack naturally in front of northern pins
    return [...items].sort((a, b) => b.coord.lat - a.coord.lat);
  }, [filteredBuildings, coords]);

  const fitAllVisible = useCallback(() => {
    if (!map || !coreLibrary || visibleWithCoords.length === 0) return;
    if (visibleWithCoords.length === 1) {
      const only = visibleWithCoords[0].coord;
      map.panTo({ lat: only.lat, lng: only.lng });
      map.setZoom(16);
      return;
    }
    const bounds = new coreLibrary.LatLngBounds();
    for (const item of visibleWithCoords) {
      bounds.extend({ lat: item.coord.lat, lng: item.coord.lng });
    }
    map.fitBounds(bounds, { top: 48, right: 48, bottom: 48, left: 48 });
  }, [map, coreLibrary, visibleWithCoords]);

  const visibleSignature = useMemo(
    () => visibleWithCoords.map((item) => item.building.slug).join('|'),
    [visibleWithCoords]
  );

  // Auto-fit bounds whenever the visible set of resolved markers changes
  useEffect(() => {
    if (!visibleSignature) return;
    fitAllVisible();
  }, [visibleSignature, fitAllVisible]);

  // Focus a specific building when triggered externally (e.g. from a building card)
  useEffect(() => {
    if (!focusedSlug) return;
    const coord = coords[focusedSlug];
    setSelectedSlug(focusedSlug);
    if (map && coord) {
      map.panTo({ lat: coord.lat, lng: coord.lng });
      map.setZoom(16);
    }
    onClearFocusedSlug();
  }, [focusedSlug, coords, map, onClearFocusedSlug]);

  // Close InfoWindow if the selected building is filtered out
  useEffect(() => {
    if (selectedSlug && !filteredBuildings.some((b) => b.slug === selectedSlug)) {
      setSelectedSlug(null);
    }
  }, [filteredBuildings, selectedSlug]);

  const handleSelectAsset = useCallback(
    (slug: string, marker?: google.maps.marker.AdvancedMarkerElement | null) => {
      if (marker) {
        markerInstancesRef.current[slug] = marker;
      }
      setSelectedSlug(slug);
      const coord = coords[slug];
      if (map && coord) {
        map.panTo({ lat: coord.lat, lng: coord.lng });
        const currentZoom = map.getZoom();
        if (typeof currentZoom === 'number' && currentZoom < 15) {
          map.setZoom(16);
        }
      }
    },
    [coords, map]
  );

  const selectedBuilding = useMemo(
    () => filteredBuildings.find((b) => b.slug === selectedSlug) ?? null,
    [filteredBuildings, selectedSlug]
  );
  const selectedMarkerInstance = selectedSlug ? markerInstancesRef.current[selectedSlug] : null;
  const selectedCoord = selectedSlug ? coords[selectedSlug] : null;

  return (
    <div className="border border-slate-200 bg-white">
      {/* Map Header Bar with Class Legend & Reset Bounds */}
      <div className="px-4 sm:px-5 py-3 border-b border-slate-200 bg-[#f8fafc] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium">
            <span className="inline-block w-3 h-3 bg-[#c59b27] border border-[#996515]" />
            AAA
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium">
            <span className="inline-block w-3 h-3 bg-[#0a1d37]" />
            Classe A
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium">
            <span className="inline-block w-3 h-3 bg-[#334155]" />
            Classe BB
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium">
            <span className="inline-block w-3 h-3 bg-white border border-[#0a1d37]" />
            Classe B
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-600">
            <span className="inline-block w-3 h-3 bg-white border border-[#0a1d37] ring-2 ring-[#c59b27]" />
            Shortlist
          </span>
        </div>

        <div className="flex items-center gap-3">
          {resolvingCount > 0 && (
            <span className="inline-flex items-center gap-1.5 text-slate-500 font-mono tabular-nums">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0a1d37]" />
              Posicionando ativos ({visibleWithCoords.length}/{filteredBuildings.length})
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              setSelectedSlug(null);
              fitAllVisible();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 bg-white text-[#0a1d37] font-medium hover:border-[#0a1d37] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Crosshair className="w-3.5 h-3.5" />
            Enquadrar todos ({visibleWithCoords.length})
          </button>
        </div>
      </div>

      {resolutionError && (
        <div className="px-4 py-2 bg-amber-50 border-b border-amber-200 text-xs text-amber-900">
          {resolutionError}
        </div>
      )}

      {/* Split Map (8 cols) + Synchronized Asset Index (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 relative h-[460px] lg:h-[580px] w-full bg-slate-100">
          <GoogleMap
            mapId="DEMO_MAP_ID"
            defaultCenter={PAULISTA_DEFAULT_CENTER}
            defaultZoom={15}
            gestureHandling="cooperative"
            mapTypeControl={false}
            streetViewControl={true}
            fullscreenControl={true}
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            onClick={() => setSelectedSlug(null)}
            style={{ width: '100%', height: '100%' }}
          >
            {visibleWithCoords.map(({ building, coord }, idx) => {
              const isSelected = selectedSlug === building.slug;
              const isHovered = hoveredSlug === building.slug;
              const zIndex = isSelected
                ? Z_INDEX_SELECTED
                : isHovered
                  ? Z_INDEX_HOVER
                  : idx + 1;

              return (
                <AssetMarkerItem
                  key={building.slug}
                  building={building}
                  position={{ lat: coord.lat, lng: coord.lng }}
                  zIndex={zIndex}
                  isSelected={isSelected}
                  isHovered={isHovered}
                  isShortlisted={shortlist.includes(building.slug)}
                  onRegisterMarker={handleRegisterMarker}
                  onSelect={handleSelectAsset}
                  onHover={setHoveredSlug}
                />
              );
            })}

            {selectedBuilding && (selectedMarkerInstance || selectedCoord) && (
              <InfoWindow
                anchor={selectedMarkerInstance ?? undefined}
                position={
                  selectedMarkerInstance
                    ? undefined
                    : selectedCoord
                      ? { lat: selectedCoord.lat, lng: selectedCoord.lng }
                      : undefined
                }
                maxWidth={300}
                onCloseClick={() => setSelectedSlug(null)}
              >
                <div className="text-slate-900 font-sans w-[256px] sm:w-[272px] p-0.5">
                  {selectedBuilding.photos[0] && (
                    <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 mb-2.5 border border-slate-200">
                      <img
                        src={selectedBuilding.photos[0].src}
                        alt={selectedBuilding.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
                    <span className="font-semibold text-[#0a1d37]">
                      {padIndex(selectedBuilding.index)} · Classe {selectedBuilding.buildingClass}
                    </span>
                    <span>{formatInt(selectedBuilding.availableAreaM2)} m²</span>
                  </div>
                  <h3 className="text-sm font-semibold text-[#0a1d37] mt-1 leading-snug">
                    {selectedBuilding.name}
                  </h3>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    {selectedBuilding.street}, {selectedBuilding.number} ·{' '}
                    {selectedBuilding.neighborhood}
                  </p>
                  {selectedBuilding.implantationPlan && (
                    <p className="text-[11px] text-[#0a1d37] font-mono mt-1.5 bg-[#f8fafc] border border-slate-200 px-2 py-1">
                      Implantação: {selectedBuilding.implantationPlan.shortLabel}
                    </p>
                  )}

                  <div className="grid grid-cols-2 gap-2 mt-2.5 pt-2.5 border-t border-slate-200 text-[11px]">
                    <div>
                      <span className="text-slate-500 block">Aluguel / m²</span>
                      <span className="font-mono font-semibold text-[#0a1d37]">
                        {selectedBuilding.askingRentM2 !== null
                          ? formatCurrency(selectedBuilding.askingRentM2)
                          : 'Sob consulta'}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Total / m²</span>
                      <span className="font-mono font-bold text-[#0a1d37]">
                        {formatCurrency(selectedBuilding.totalM2)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={() => onJumpToBuilding(selectedBuilding.slug)}
                      className="flex-1 px-2.5 py-1.5 text-[11px] font-medium bg-[#0a1d37] text-white hover:bg-[#122b4f] transition-colors cursor-pointer text-center"
                    >
                      Ver ficha e plantas
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleShortlist(selectedBuilding.slug)}
                      className={`px-2.5 py-1.5 text-[11px] font-medium border transition-colors cursor-pointer inline-flex items-center gap-1 ${
                        shortlist.includes(selectedBuilding.slug)
                          ? 'bg-[#0a1d37] text-[#d4af37] border-[#0a1d37]'
                          : 'bg-white text-[#0a1d37] border-slate-300 hover:border-[#0a1d37]'
                      }`}
                    >
                      {shortlist.includes(selectedBuilding.slug) ? (
                        <BookmarkCheck className="w-3.5 h-3.5" />
                      ) : (
                        <Bookmark className="w-3.5 h-3.5" />
                      )}
                      Shortlist
                    </button>
                  </div>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        </div>

        {/* Synchronized Scrollable Asset List */}
        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-slate-200 h-[360px] lg:h-[580px] flex flex-col bg-white">
          <div className="px-4 py-3 border-b border-slate-200 bg-[#f8fafc] flex items-center justify-between text-xs">
            <span className="font-semibold text-[#0a1d37]">
              Ativos no mapa ({filteredBuildings.length})
            </span>
            <span className="text-slate-500">Clique para centralizar</span>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-200">
            {filteredBuildings.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                Nenhum ativo corresponde aos filtros atuais.
              </div>
            ) : (
              filteredBuildings.map((b) => {
                const isSelected = selectedSlug === b.slug;
                const isShortlisted = shortlist.includes(b.slug);
                const hasCoord = Boolean(coords[b.slug]);
                return (
                  <div
                    key={b.slug}
                    onMouseEnter={() => setHoveredSlug(b.slug)}
                    onMouseLeave={() => setHoveredSlug(null)}
                    className={`px-4 py-3 transition-colors flex items-start justify-between gap-2 ${
                      isSelected
                        ? 'bg-amber-50/70 border-l-2 border-l-[#c59b27]'
                        : 'hover:bg-[#f8fafc]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectAsset(b.slug)}
                      className="text-left flex-1 min-w-0 cursor-pointer"
                    >
                      <div className="flex items-center gap-1.5 text-[11px] font-mono">
                        <span className="font-bold text-[#0a1d37]">{padIndex(b.index)}</span>
                        <span className="text-slate-400">·</span>
                        <span className="font-semibold text-[#0a1d37]">{b.buildingClass}</span>
                        <span className="text-slate-400">·</span>
                        <span className="text-slate-600 tabular-nums">
                          {formatInt(b.availableAreaM2)} m²
                        </span>
                        {!hasCoord && resolvingCount > 0 && (
                          <Loader2 className="w-3 h-3 animate-spin text-slate-400 ml-1" />
                        )}
                      </div>
                      <p className="text-xs font-semibold text-[#0a1d37] mt-0.5 truncate">
                        {b.name}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5">
                        {b.street}, {b.number}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-[11px] font-mono tabular-nums text-slate-600">
                        <span>
                          {b.askingRentM2 !== null
                            ? formatCurrency(b.askingRentM2)
                            : 'Sob consulta'}
                        </span>
                        <span className="text-slate-300">|</span>
                        <span className="font-semibold text-[#0a1d37]">
                          Total {formatCurrency(b.totalM2)}
                        </span>
                      </div>
                    </button>

                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleShortlist(b.slug)}
                        aria-label={
                          isShortlisted
                            ? `Remover ${b.name} da shortlist`
                            : `Adicionar ${b.name} à shortlist`
                        }
                        className="p-1 text-slate-400 hover:text-[#0a1d37] transition-colors cursor-pointer"
                      >
                        {isShortlisted ? (
                          <BookmarkCheck className="w-4 h-4 text-[#c59b27]" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => onJumpToBuilding(b.slug)}
                        className="text-[10px] font-medium text-slate-500 hover:text-[#0a1d37] underline underline-offset-2 cursor-pointer"
                      >
                        Ficha
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export interface PaulistaAssetsMapProps {
  allBuildings: PresentationBuilding[];
  filteredBuildings: PresentationBuilding[];
  shortlist: string[];
  focusedSlug: string | null;
  onClearFocusedSlug: () => void;
  onToggleShortlist: (slug: string) => void;
  onJumpToBuilding: (slug: string) => void;
}

export function PaulistaAssetsMap({
  allBuildings,
  filteredBuildings,
  shortlist,
  focusedSlug,
  onClearFocusedSlug,
  onToggleShortlist,
  onJumpToBuilding,
}: PaulistaAssetsMapProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!isClient) {
    return (
      <div className="border border-slate-200 bg-[#f8fafc] h-[460px] lg:h-[580px] flex flex-col items-center justify-center text-slate-500 p-6 text-center">
        <MapPin className="w-6 h-6 text-[#0a1d37] mb-2" />
        <p className="text-sm font-medium text-[#0a1d37]">
          Mapa interativo dos 17 ativos na Região Paulista
        </p>
        <p className="text-xs text-slate-500 mt-1">
          Carregando visualização geográfica...
        </p>
      </div>
    );
  }

  if (!apiKey) {
    return (
      <div className="border border-slate-200 bg-[#f8fafc] p-6">
        <p className="text-sm font-semibold text-[#0a1d37]">
          Mapa interativo temporariamente indisponível
        </p>
        <p className="text-xs text-slate-600 mt-1">
          Acesse a localização individual de cada ativo diretamente no Google Maps:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mt-4">
          {filteredBuildings.map((b) => (
            <a
              key={b.slug}
              href={buildMapsUrl(b)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 px-3 py-2 bg-white border border-slate-200 text-xs text-[#0a1d37] hover:border-[#0a1d37] transition-colors"
            >
              <span className="truncate font-medium">
                {padIndex(b.index)} · {b.name}
              </span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey} language="pt-BR" region="BR" libraries={['marker', 'places']}>
      <PaulistaMapCanvas
        allBuildings={allBuildings}
        filteredBuildings={filteredBuildings}
        shortlist={shortlist}
        focusedSlug={focusedSlug}
        onClearFocusedSlug={onClearFocusedSlug}
        onToggleShortlist={onToggleShortlist}
        onJumpToBuilding={onJumpToBuilding}
      />
    </APIProvider>
  );
}
