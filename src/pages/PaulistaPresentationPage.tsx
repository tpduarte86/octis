import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpDown,
  Bookmark,
  BookmarkCheck,
  Building2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  MapPin,
  Maximize2,
  MessageCircle,
  Printer,
  Search,
  X,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { ImplantationStackingPlan } from '../components/ImplantationStackingPlan';
import { PaulistaAssetsMap } from '../components/PaulistaAssetsMap';
import {
  PAULISTA_STUDY_SESSION_KEY,
  StudyPinGate,
} from '../components/StudyPinGate';
import {
  PAULISTA_PRESENTATION_BUILDINGS,
  PAULISTA_STUDY_META,
  type PresentationBuilding,
  type PresentationBuildingClass,
  type PresentationMediaItem,
} from '../data/paulistaPresentationData';

type ClassFilter = 'ALL' | PresentationBuildingClass;
type SortKey =
  | 'index'
  | 'name'
  | 'buildingClass'
  | 'standardFloorplateM2'
  | 'availableAreaM2'
  | 'vacancyRatePct'
  | 'askingRentM2'
  | 'totalM2';

const CLASS_ORDER: Record<PresentationBuildingClass, number> = {
  AAA: 1,
  A: 2,
  BB: 3,
  B: 4,
};

function formatInt(value: number): string {
  return new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 }).format(value);
}

function formatDecimal(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatCurrency(value: number): string {
  return `R$ ${formatDecimal(value)}`;
}

function formatCurrencyRounded(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

function padIndex(n: number): string {
  return String(n).padStart(2, '0');
}

function buildMapsUrl(b: PresentationBuilding): string {
  const q = encodeURIComponent(`${b.name}, ${b.street}, ${b.number}, São Paulo - SP`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${PAULISTA_STUDY_META.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

interface LightboxState {
  buildingName: string;
  items: { src: string; caption: string; kind: 'Foto' | 'Planta' }[];
  currentIndex: number;
}

function SchematicFloorplate({ building }: { building: PresentationBuilding }) {
  const layout = building.schematicLayout;
  const modules = layout?.modules ?? 1;
  const isCenterCore = layout?.corePosition === 'center';

  return (
    <div className="w-full h-full flex flex-col justify-between bg-[#f8fafc] p-6 sm:p-8 text-[#0a1d37]">
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Esquema indicativo da laje tipo
          </p>
          <p className="text-sm font-semibold text-[#0a1d37] mt-0.5 font-mono tabular-nums">
            {layout?.typicalSqm ?? building.typicalFloorplate}
          </p>
        </div>
        <span className="text-xs font-mono text-slate-500">
          {building.floors}
        </span>
      </div>

      {/* Crisp inline SVG architectural diagram */}
      <div className="my-5 flex-1 flex items-center justify-center">
        <svg
          viewBox="0 0 360 190"
          className="w-full max-w-[340px] h-auto"
          role="img"
          aria-label={`Diagrama esquemático de laje tipo do edifício ${building.name}`}
        >
          {/* Subtle architectural blueprint grid */}
          <defs>
            <pattern id={`grid-${building.slug}`} width="18" height="18" patternUnits="userSpaceOnUse">
              <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#e2e8f0" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect x="18" y="14" width="324" height="156" fill={`url(#grid-${building.slug})`} stroke="#0a1d37" strokeWidth="2" />

          {/* Structural perimeter columns */}
          {[18, 99, 180, 261, 336].map((x) => (
            <React.Fragment key={x}>
              <rect x={x} y="14" width="6" height="6" fill="#0a1d37" />
              <rect x={x} y="164" width="6" height="6" fill="#0a1d37" />
            </React.Fragment>
          ))}

          {/* Module division lines if divisible */}
          {modules === 2 && (
            <line x1="180" y1="14" x2="180" y2="170" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 4" />
          )}
          {modules === 4 && (
            <>
              <line x1="180" y1="14" x2="180" y2="170" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 4" />
              <line x1="18" y1="92" x2="342" y2="92" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 4" />
            </>
          )}

          {/* Elevator & utility core */}
          {isCenterCore ? (
            <g>
              <rect x="138" y="64" width="84" height="56" fill="#e2e8f0" stroke="#0a1d37" strokeWidth="1.2" />
              <text x="180" y="90" textAnchor="middle" fontSize="9" fontFamily="IBM Plex Mono, monospace" fill="#0a1d37" fontWeight="600">
                CORE
              </text>
              <text x="180" y="103" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Sans, sans-serif" fill="#475569">
                Elevadores / WC
              </text>
            </g>
          ) : (
            <g>
              <rect x="268" y="24" width="64" height="136" fill="#e2e8f0" stroke="#0a1d37" strokeWidth="1.2" />
              <text x="300" y="88" textAnchor="middle" fontSize="9" fontFamily="IBM Plex Mono, monospace" fill="#0a1d37" fontWeight="600">
                CORE
              </text>
              <text x="300" y="101" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Sans, sans-serif" fill="#475569">
                Elevadores
              </text>
            </g>
          )}

          {/* Open space label */}
          <text
            x={isCenterCore ? 78 : 142}
            y={isCenterCore ? 52 : 95}
            textAnchor="middle"
            fontSize="10"
            fontFamily="IBM Plex Sans, sans-serif"
            fill="#334155"
            fontWeight="500"
          >
            Área útil open space
          </text>

          {/* Dimension indicator */}
          <line x1="18" y1="182" x2="342" y2="182" stroke="#64748b" strokeWidth="0.9" />
          <line x1="18" y1="178" x2="18" y2="186" stroke="#64748b" strokeWidth="0.9" />
          <line x1="342" y1="178" x2="342" y2="186" stroke="#64748b" strokeWidth="0.9" />
        </svg>
      </div>

      <div className="border-t border-slate-200 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-slate-600 leading-relaxed max-w-md">
          {layout?.note ??
            'Planta técnica em DWG disponível sob solicitação com o proprietário para estudo de test-fit gratuito.'}
        </p>
        <a
          href={buildWhatsAppUrl(
            `Olá Thiago, gostaria da planta técnica em DWG e estudo de test-fit do edifício ${building.name} (${building.street}, ${building.number}).`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#0a1d37] border border-[#0a1d37] hover:bg-[#0a1d37] hover:text-white transition-colors whitespace-nowrap shrink-0 print:hidden"
        >
          Solicitar DWG / Test-Fit
        </a>
      </div>
    </div>
  );
}

interface BuildingDossierCardProps {
  key?: string | number;
  building: PresentationBuilding;
  stackingBaselineM2: number;
  isShortlisted: boolean;
  onToggleShortlist: (slug: string) => void;
  onShowOnMap: (slug: string) => void;
  onOpenLightbox: (state: LightboxState) => void;
}

function BuildingDossierCard({
  building,
  stackingBaselineM2,
  isShortlisted,
  onToggleShortlist,
  onShowOnMap,
  onOpenLightbox,
}: BuildingDossierCardProps) {
  const hasRealFloorplans = building.floorplans.length > 0;
  const [activeTab, setActiveTab] = useState<'photos' | 'floorplan'>('photos');
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);
  const [selectedFloorplanIdx, setSelectedFloorplanIdx] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const allLightboxItems = useMemo(() => {
    const photoEntries = building.photos.map((p) => ({ ...p, kind: 'Foto' as const }));
    const floorplanEntries = building.floorplans.map((f) => ({ ...f, kind: 'Planta' as const }));
    return [...photoEntries, ...floorplanEntries];
  }, [building.photos, building.floorplans]);

  const currentMedia: PresentationMediaItem | null =
    activeTab === 'photos'
      ? building.photos[selectedPhotoIdx] ?? building.photos[0] ?? null
      : building.floorplans[selectedFloorplanIdx] ?? building.floorplans[0] ?? null;

  const openCurrentInLightbox = () => {
    if (activeTab === 'floorplan' && !hasRealFloorplans) return;
    const targetIdx =
      activeTab === 'photos'
        ? selectedPhotoIdx
        : building.photos.length + selectedFloorplanIdx;
    onOpenLightbox({
      buildingName: building.name,
      items: allLightboxItems,
      currentIndex: Math.min(targetIdx, Math.max(0, allLightboxItems.length - 1)),
    });
  };

  const targetCalcArea = Math.min(PAULISTA_STUDY_META.targetAreaM2, building.availableAreaM2);
  const estimatedMonthlyTotal =
    building.askingRentM2 !== null ? targetCalcArea * building.totalM2 : null;

  const handleImgError = (src: string) => {
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <article
      id={`imovel-${building.slug}`}
      className="scroll-mt-24 border border-slate-200 bg-white break-inside-avoid print:break-before-page print:break-inside-avoid print:mb-0"
    >
      {/* Card Top Bar */}
      <div className="px-6 py-5 print:px-4 print:py-2.5 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4 print:gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs print:text-[10px] text-slate-500 font-medium">
            <span className="font-mono text-[#0a1d37] font-semibold">
              {padIndex(building.index)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#0a1d37] font-semibold">
              Classe {building.buildingClass}
            </span>
            <span aria-hidden="true">·</span>
            <span>{building.neighborhood}</span>
            {building.certification && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#996515]">{building.certification}</span>
              </>
            )}
            {hasRealFloorplans && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  {building.floorplans.length === 1
                    ? 'Planta baixa incluída'
                    : `${building.floorplans.length} plantas incluídas`}
                </span>
              </>
            )}
            {building.implantationPlan && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#0a1d37] font-semibold">Mapa de implantação</span>
              </>
            )}
          </div>
          <h3 className="text-2xl sm:text-3xl print:text-xl font-semibold text-[#0a1d37] mt-1.5 print:mt-0.5 tracking-tight">
            <Link
              to={`/edificios/${building.octisDetailSlug || building.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-baseline gap-2 text-[#0a1d37] hover:text-[#122b4f] underline decoration-slate-300/80 hover:decoration-[#0a1d37] print:decoration-[#0a1d37]/50 underline-offset-4 transition-colors"
              title={`Abrir página dedicada de ${building.name}`}
            >
              <span>{building.name}</span>
              <ExternalLink className="w-4 h-4 print:w-3 print:h-3 text-slate-400 group-hover:text-[#996515] print:text-[#996515] shrink-0 self-center transition-colors" />
            </Link>
          </h3>
          <a
            href={buildMapsUrl(building)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm print:text-xs text-slate-600 hover:text-[#0a1d37] print:text-[#0a1d37] underline decoration-slate-300 hover:decoration-[#0a1d37] print:decoration-[#0a1d37]/60 underline-offset-2 mt-1 print:mt-0.5 inline-flex items-center gap-1.5 transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-slate-400 print:text-[#0a1d37] shrink-0" />
            <span>
              {building.street}, {building.number} · {building.neighborhood}, São Paulo
            </span>
            <ExternalLink className="w-3 h-3 text-slate-400 print:text-[#996515] shrink-0" />
            <span className="hidden print:inline text-[9.5px] font-medium text-[#996515]">
              Google Maps
            </span>
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 print:hidden">
          <button
            type="button"
            onClick={() => onToggleShortlist(building.slug)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
              isShortlisted
                ? 'bg-[#0a1d37] text-white border-[#0a1d37]'
                : 'bg-white text-[#0a1d37] border-slate-300 hover:border-[#0a1d37]'
            }`}
          >
            {isShortlisted ? (
              <>
                <BookmarkCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                Na Shortlist
              </>
            ) : (
              <>
                <Bookmark className="w-3.5 h-3.5" />
                Incluir na Shortlist
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onShowOnMap(building.slug)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium text-slate-700 border border-slate-200 hover:border-[#0a1d37] hover:text-[#0a1d37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5" />
            Ver no mapa
          </button>

          <a
            href={buildMapsUrl(building)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium text-slate-700 border border-slate-200 hover:border-slate-400 hover:text-[#0a1d37] transition-colors whitespace-nowrap shrink-0"
          >
            Google Maps
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Main Split Content: Left Gallery & Floorplan | Right Financial & Technical Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12">
        {/* Left: Photos + Floorplan Switcher */}
        <div className="lg:col-span-6 print:col-span-5 border-b lg:border-b-0 lg:border-r print:border-b-0 print:border-r border-slate-200 flex flex-col bg-[#f8fafc]">
          {/* Media Mode Switch */}
          <div className="px-5 py-3 border-b border-slate-200 bg-white flex items-center justify-between gap-3 print:hidden">
            <div className="inline-flex items-center bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setActiveTab('photos')}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'photos'
                    ? 'bg-white text-[#0a1d37] shadow-xs'
                    : 'text-slate-600 hover:text-[#0a1d37]'
                }`}
              >
                Fotos ({building.photos.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('floorplan')}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5 ${
                  activeTab === 'floorplan'
                    ? 'bg-white text-[#0a1d37] shadow-xs'
                    : 'text-slate-600 hover:text-[#0a1d37]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                {hasRealFloorplans
                  ? `Planta baixa (${building.floorplans.length})`
                  : 'Laje tipo (esquema)'}
              </button>
            </div>

            {(activeTab === 'photos' || hasRealFloorplans) && (
              <button
                type="button"
                onClick={openCurrentInLightbox}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#0a1d37] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Ampliar
              </button>
            )}
          </div>

          {/* Primary Stage */}
          <div className="relative aspect-[16/10] print:aspect-auto print:h-[168px] w-full bg-slate-100 overflow-hidden">
            {activeTab === 'floorplan' && !hasRealFloorplans ? (
              <SchematicFloorplate building={building} />
            ) : currentMedia && !failedSrcs[currentMedia.src] ? (
              <button
                type="button"
                onClick={openCurrentInLightbox}
                className="w-full h-full block group cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-[#0a1d37]"
                aria-label={`Ampliar ${currentMedia.caption}`}
              >
                <img
                  src={currentMedia.src}
                  alt={`${building.name} - ${currentMedia.caption}`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => handleImgError(currentMedia.src)}
                  className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.015] ${
                    activeTab === 'floorplan'
                      ? 'object-contain bg-white p-3'
                      : 'object-cover'
                  }`}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 py-3 print:px-2.5 print:py-1.5 text-white">
                  <p className="text-xs print:text-[9px] leading-snug line-clamp-1">
                    {currentMedia.caption}
                  </p>
                </div>
              </button>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-500 p-6 text-center">
                <Building2 className="w-8 h-8 mb-2 text-slate-400" />
                <p className="text-sm font-medium text-[#0a1d37]">{building.name}</p>
                <p className="text-xs text-slate-500 mt-1">
                  {building.street}, {building.number}
                </p>
              </div>
            )}
          </div>

          {/* Thumbnail Strip */}
          {activeTab === 'photos' && building.photos.length > 1 && (
            <div className="grid grid-cols-4 gap-2 p-3 bg-white border-t border-slate-200 print:hidden">
              {building.photos.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setSelectedPhotoIdx(idx)}
                  className={`relative aspect-[16/10] overflow-hidden border transition-all cursor-pointer ${
                    selectedPhotoIdx === idx
                      ? 'border-[#0a1d37] ring-1 ring-[#0a1d37]'
                      : 'border-slate-200 opacity-75 hover:opacity-100'
                  }`}
                  aria-label={`Ver foto ${idx + 1} de ${building.name}`}
                >
                  <img
                    src={photo.src}
                    alt={`${building.name} miniatura ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => handleImgError(photo.src)}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {activeTab === 'floorplan' && building.floorplans.length > 1 && (
            <div className="flex items-center gap-2 p-3 bg-white border-t border-slate-200 overflow-x-auto print:hidden">
              {building.floorplans.map((fp, idx) => (
                <button
                  key={fp.src}
                  type="button"
                  onClick={() => setSelectedFloorplanIdx(idx)}
                  className={`px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedFloorplanIdx === idx
                      ? 'border-[#0a1d37] bg-[#0a1d37] text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400'
                  }`}
                >
                  Planta {idx + 1}
                </button>
              ))}
            </div>
          )}

          {/* Print-only compact floorplan (or second photo) so left column fits 1 A4 page */}
          {hasRealFloorplans ? (
            <div className="hidden print:flex print:flex-col print:flex-1 p-2.5 bg-white border-t border-slate-200">
              <p className="text-[9px] font-semibold text-[#0a1d37] mb-1 truncate">
                Planta arquitetônica · {building.floorplans[0].caption}
              </p>
              <img
                src={building.floorplans[0].src}
                alt={`Planta ${building.name}`}
                className="w-full h-[142px] object-contain bg-white border border-slate-200 p-1"
              />
            </div>
          ) : (
            building.photos[1] && (
              <div className="hidden print:block p-2.5 bg-white border-t border-slate-200">
                <img
                  src={building.photos[1].src}
                  alt={`${building.name} - ${building.photos[1].caption}`}
                  className="w-full h-[136px] object-cover border border-slate-200"
                />
              </div>
            )
          )}
        </div>

        {/* Right: Financial Metrics, Availability & Specs */}
        <div className="lg:col-span-6 print:col-span-7 p-6 print:p-3.5 flex flex-col justify-between gap-6 print:gap-2">
          <div className="space-y-5 print:space-y-2.5">
            {/* Commercial Pricing Strip */}
            <div>
              <p className="text-xs print:text-[9.5px] font-medium text-slate-500 mb-2.5 print:mb-1">
                Valores de referência por m² / mês
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 border border-slate-200 divide-y sm:divide-y-0 sm:divide-x print:divide-y-0 print:divide-x divide-slate-200">
                <div className="p-3 print:p-2 bg-white">
                  <p className="text-[11px] print:text-[8.5px] text-slate-500">Aluguel pedido</p>
                  <p className="text-base print:text-xs font-semibold text-[#0a1d37] font-mono tabular-nums mt-1 print:mt-0.5">
                    {building.askingRentM2 !== null
                      ? formatCurrency(building.askingRentM2)
                      : 'Sob consulta'}
                  </p>
                </div>
                <div className="p-3 print:p-2 bg-white">
                  <p className="text-[11px] print:text-[8.5px] text-slate-500">Condomínio</p>
                  <p className="text-base print:text-xs font-semibold text-[#0a1d37] font-mono tabular-nums mt-1 print:mt-0.5">
                    {building.condoM2 !== null
                      ? formatCurrency(building.condoM2)
                      : 'N/D'}
                  </p>
                </div>
                <div className="p-3 print:p-2 bg-white">
                  <p className="text-[11px] print:text-[8.5px] text-slate-500">IPTU</p>
                  <p className="text-base print:text-xs font-semibold text-[#0a1d37] font-mono tabular-nums mt-1 print:mt-0.5">
                    {building.iptuM2 !== null
                      ? formatCurrency(building.iptuM2)
                      : 'N/D'}
                  </p>
                </div>
                <div className="p-3 print:p-2 bg-[#f8fafc]">
                  <p className="text-[11px] print:text-[8.5px] text-slate-600 font-medium">Total / m²</p>
                  <p className="text-base print:text-xs font-bold text-[#0a1d37] font-mono tabular-nums mt-1 print:mt-0.5">
                    {formatCurrency(building.totalM2)}
                    {building.totalNote ? '*' : ''}
                  </p>
                </div>
              </div>

              {building.totalNote && (
                <p className="text-[11px] print:text-[8.5px] text-slate-500 mt-2 print:mt-1 leading-relaxed print:leading-tight">
                  * {building.totalNote}.
                </p>
              )}

              {estimatedMonthlyTotal !== null && (
                <div className="mt-3 pt-3 print:mt-1.5 print:pt-1.5 border-t border-slate-100 flex flex-wrap items-baseline justify-between gap-2 text-xs print:text-[9.5px]">
                  <span className="text-slate-600">
                    Estimativa mensal para {formatInt(targetCalcArea)} m² (base tabela):
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-[#0a1d37] text-sm print:text-xs">
                    {formatCurrencyRounded(estimatedMonthlyTotal)} / mês
                  </span>
                </div>
              )}
            </div>

            {/* Availability Metrics */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-3 print:gap-2 pt-4 print:pt-2 border-t border-slate-200">
              <div>
                <dt className="text-[11px] print:text-[8.5px] text-slate-500">Área disponível</dt>
                <dd className="text-sm print:text-[11px] font-semibold text-[#0a1d37] font-mono tabular-nums mt-0.5">
                  {formatInt(building.availableAreaM2)} m²
                </dd>
              </div>
              <div>
                <dt className="text-[11px] print:text-[8.5px] text-slate-500">Área vaga</dt>
                <dd className="text-sm print:text-[11px] font-semibold text-slate-800 font-mono tabular-nums mt-0.5">
                  {formatInt(building.vacantAreaM2)} m²
                </dd>
              </div>
              <div>
                <dt className="text-[11px] print:text-[8.5px] text-slate-500">Área ofertada</dt>
                <dd className="text-sm print:text-[11px] font-semibold text-slate-800 font-mono tabular-nums mt-0.5">
                  {formatInt(building.offeredAreaM2)} m²
                </dd>
              </div>
              <div>
                <dt className="text-[11px] print:text-[8.5px] text-slate-500">Vacância</dt>
                <dd className="text-sm print:text-[11px] font-semibold text-slate-800 font-mono tabular-nums mt-0.5">
                  {formatDecimal(building.vacancyRatePct)}%
                </dd>
              </div>
            </dl>

            {/* Editorial Summary */}
            <p className="text-sm print:text-[10.5px] text-slate-700 leading-relaxed print:leading-snug max-w-2xl">
              {building.summary}
            </p>

            {/* Technical Specs Definition List */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-x-6 gap-y-2.5 print:gap-x-3 print:gap-y-1.5 pt-4 print:pt-2 border-t border-slate-200 text-xs print:text-[9.5px]">
              <div>
                <dt className="text-slate-500">Laje típica</dt>
                <dd className="font-medium text-[#0a1d37] mt-0.5">{building.typicalFloorplate}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Pavimentos e entrega</dt>
                <dd className="font-medium text-[#0a1d37] mt-0.5">
                  {building.floors} · {building.deliveryOrRetrofit}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Configuração</dt>
                <dd className="font-medium text-[#0a1d37] mt-0.5">{building.divisibility}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Transporte e acesso</dt>
                <dd className="font-medium text-[#0a1d37] mt-0.5">{building.metroAccess}</dd>
              </div>
            </dl>

            {/* Key Takeaways */}
            <ul className="space-y-1.5 print:space-y-0.5 pt-2 print:pt-1 text-xs print:text-[9.5px] text-slate-600">
              {building.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 print:gap-1.5">
                  <span className="text-[#c59b27] font-bold leading-4 print:leading-3" aria-hidden="true">
                    ·
                  </span>
                  <span className="leading-relaxed print:leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 print:hidden">
            <a
              href={buildWhatsAppUrl(
                `Olá Thiago, tenho interesse no edifício ${building.name} (${building.street}, ${building.number}) do estudo Região Paulista > 2.000 m². Podemos agendar visita ou confirmar condições atualizadas?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#0a1d37] text-white hover:bg-[#122b4f] transition-colors whitespace-nowrap shrink-0 btn-navy"
              data-button-navy="true"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Agendar visita e proposta
            </a>

            <div className="flex items-center gap-4 text-xs">
              {hasRealFloorplans && activeTab !== 'floorplan' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('floorplan')}
                  className="font-medium text-[#0a1d37] underline underline-offset-4 hover:text-[#996515] transition-colors cursor-pointer"
                >
                  Ver planta baixa
                </button>
              )}
              {building.octisDetailSlug && (
                <Link
                  to={`/edificios/${building.octisDetailSlug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-slate-600 hover:text-[#0a1d37] underline underline-offset-4 transition-colors inline-flex items-center gap-1"
                >
                  <span>Ficha completa</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Floor-by-Floor Implantation Plan (Stacking Plan) */}
      {building.implantationPlan && (
        <ImplantationStackingPlan
          buildingName={building.name}
          plan={building.implantationPlan}
          baselineFloorplateM2={stackingBaselineM2}
        />
      )}
    </article>
  );
}

export function PaulistaPresentationPage() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [classFilter, setClassFilter] = useState<ClassFilter>('ALL');
  const [onlyWithFloorplan, setOnlyWithFloorplan] = useState(false);
  const [onlyWithImplantation, setOnlyWithImplantation] = useState(false);
  const [onlyShortlist, setOnlyShortlist] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('index');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [shortlist, setShortlist] = useState<string[]>([]);
  const [focusedMapSlug, setFocusedMapSlug] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  // Restore unlocked session on the client without leaking data during SSG prerender
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(PAULISTA_STUDY_SESSION_KEY) === '1') {
        setIsUnlocked(true);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleShortlist = useCallback((slug: string) => {
    setShortlist((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  }, []);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir(
        key === 'availableAreaM2' || key === 'standardFloorplateM2' ? 'desc' : 'asc'
      );
    }
  };

  // Keyboard controls for lightbox
  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev
            ? { ...prev, currentIndex: (prev.currentIndex + 1) % prev.items.length }
            : null
        );
      } else if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                currentIndex: (prev.currentIndex - 1 + prev.items.length) % prev.items.length,
              }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const countsByClass = useMemo(() => {
    const counts: Record<ClassFilter, number> = {
      ALL: PAULISTA_PRESENTATION_BUILDINGS.length,
      AAA: 0,
      A: 0,
      BB: 0,
      B: 0,
    };
    for (const b of PAULISTA_PRESENTATION_BUILDINGS) {
      counts[b.buildingClass] += 1;
    }
    return counts;
  }, []);

  const summaryStats = useMemo(() => {
    const totalAvailable = PAULISTA_PRESENTATION_BUILDINGS.reduce(
      (sum, b) => sum + b.availableAreaM2,
      0
    );
    const totalPhotos = PAULISTA_PRESENTATION_BUILDINGS.reduce(
      (sum, b) => sum + b.photos.length,
      0
    );
    const buildingsWithFloorplans = PAULISTA_PRESENTATION_BUILDINGS.filter(
      (b) => b.floorplans.length > 0
    ).length;
    const buildingsWithImplantation = PAULISTA_PRESENTATION_BUILDINGS.filter(
      (b) => Boolean(b.implantationPlan)
    ).length;
    const maxFloorplateM2 = Math.max(
      ...PAULISTA_PRESENTATION_BUILDINGS.map((b) => b.standardFloorplateM2)
    );
    const maxStackingFloorplateM2 = Math.max(
      ...PAULISTA_PRESENTATION_BUILDINGS.flatMap((b) =>
        (b.implantationPlan?.scenarios ?? []).flatMap((sc) =>
          sc.floors.map((fl) => fl.floorplateM2 ?? fl.areaM2)
        )
      )
    );
    return {
      totalAvailable,
      totalPhotos,
      buildingsWithFloorplans,
      buildingsWithImplantation,
      maxFloorplateM2,
      maxStackingFloorplateM2,
    };
  }, []);

  const filteredBuildings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PAULISTA_PRESENTATION_BUILDINGS.filter((b) => {
      if (classFilter !== 'ALL' && b.buildingClass !== classFilter) return false;
      if (onlyWithFloorplan && b.floorplans.length === 0) return false;
      if (onlyWithImplantation && !b.implantationPlan) return false;
      if (onlyShortlist && !shortlist.includes(b.slug)) return false;
      if (q) {
        const hay = `${b.name} ${b.street} ${b.number} ${b.neighborhood} ${b.buildingClass}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case 'index':
          cmp = a.index - b.index;
          break;
        case 'name':
          cmp = a.name.localeCompare(b.name, 'pt-BR');
          break;
        case 'buildingClass':
          cmp = CLASS_ORDER[a.buildingClass] - CLASS_ORDER[b.buildingClass];
          break;
        case 'standardFloorplateM2':
          cmp = a.standardFloorplateM2 - b.standardFloorplateM2;
          break;
        case 'availableAreaM2':
          cmp = a.availableAreaM2 - b.availableAreaM2;
          break;
        case 'vacancyRatePct':
          cmp = a.vacancyRatePct - b.vacancyRatePct;
          break;
        case 'askingRentM2': {
          const av = a.askingRentM2 ?? Number.POSITIVE_INFINITY;
          const bv = b.askingRentM2 ?? Number.POSITIVE_INFINITY;
          cmp = av - bv;
          break;
        }
        case 'totalM2': {
          const av = a.askingRentM2 === null ? Number.POSITIVE_INFINITY : a.totalM2;
          const bv = b.askingRentM2 === null ? Number.POSITIVE_INFINITY : b.totalM2;
          cmp = av - bv;
          break;
        }
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [
    classFilter,
    onlyWithFloorplan,
    onlyWithImplantation,
    onlyShortlist,
    shortlist,
    searchQuery,
    sortKey,
    sortDir,
  ]);

  const shortlistedBuildings = useMemo(
    () => PAULISTA_PRESENTATION_BUILDINGS.filter((b) => shortlist.includes(b.slug)),
    [shortlist]
  );

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleShowOnMap = useCallback(
    (slug: string) => {
      setFocusedMapSlug(slug);
      scrollToSection('mapa-ativos');
    },
    [scrollToSection]
  );

  if (!isUnlocked) {
    return (
      <>
        <SEOHead
          titlePt="Acesso Restrito · Estudo Região Paulista | Octis Real Estate"
          titleEn="Restricted Study · Paulista District | Octis Real Estate"
          descriptionPt="Apresentação confidencial de imóveis corporativos preparada pela Octis Real Estate."
          descriptionEn="Confidential corporate real estate market study prepared by Octis Real Estate."
          path={PAULISTA_STUDY_META.route}
          noindex={true}
        />
        <StudyPinGate onUnlock={() => setIsUnlocked(true)} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <SEOHead
        titlePt="Apresentação Exclusiva · Região Paulista acima de 2.000 m² | Octis Real Estate"
        titleEn="Client Market Study · Paulista District > 2,000 sqm | Octis Real Estate"
        descriptionPt="Pesquisa dedicada de 14 edifícios corporativos na região da Avenida Paulista acima de 2.000 m², com fotos, plantas baixas, mapas de implantação e quadro comparativo de custos."
        descriptionEn="Dedicated corporate market survey of 14 office buildings in the Paulista district above 2,000 sqm, featuring photography, floorplans, stacking plans, and comparative occupancy metrics."
        path={PAULISTA_STUDY_META.route}
        noindex={true}
      />

      {/* Dedicated 3-Zone Executive Top Bar (Unlisted Client Presentation Mode) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-slate-200 print:static print:border-b-2 print:border-[#0a1d37]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 print:px-0 h-16 print:h-10 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#visao-geral"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg print:text-base font-bold tracking-tight text-[#0a1d37] whitespace-nowrap shrink-0 font-serif"
          >
            OCTIS REAL ESTATE
          </a>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 print:hidden">
            <button
              type="button"
              onClick={() => scrollToSection('visao-geral')}
              className="hover:text-[#0a1d37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Visão geral
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('quadro-comparativo')}
              className="hover:text-[#0a1d37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Quadro comparativo
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('mapa-ativos')}
              className="hover:text-[#0a1d37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Mapa dos ativos
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('fichas-imoveis')}
              className="hover:text-[#0a1d37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Fichas e plantas
            </button>
            <button
              type="button"
              onClick={() => {
                setOnlyShortlist((prev) => !prev);
                scrollToSection('fichas-imoveis');
              }}
              className="hover:text-[#0a1d37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Shortlist ({shortlist.length})
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#0a1d37] text-white hover:bg-[#122b4f] transition-colors whitespace-nowrap shrink-0 cursor-pointer btn-navy"
              data-button-navy="true"
            >
              <Printer className="w-3.5 h-3.5" />
              Salvar PDF
            </button>
          </div>
        </div>
      </header>

      {/* Executive Presentation Cover */}
      <section id="visao-geral" className="border-b border-slate-200 bg-[#f8fafc] print:bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 print:px-0 py-12 sm:py-16 print:py-4">
          <div className="max-w-3xl">
            <p className="text-xs print:text-[10px] font-medium text-slate-500">
              Estudo dedicado de Tenant Representation · {PAULISTA_STUDY_META.regionLabel} ·{' '}
              {PAULISTA_STUDY_META.updatedLabel}
            </p>
            <h1 className="text-3xl sm:text-5xl print:text-2xl font-semibold text-[#0a1d37] mt-3 print:mt-1 leading-tight">
              Região Paulista acima de 2.000 m²
            </h1>
            <p className="text-base sm:text-lg print:text-xs text-slate-600 mt-4 print:mt-1.5 leading-relaxed max-w-2xl">
              Mapeamento executivo de {PAULISTA_PRESENTATION_BUILDINGS.length} edifícios
              corporativos nos eixos Avenida Paulista, Jardins, Consolação e Bela Vista, reunindo
              disponibilidade imediata, valores pedidos, encargos, fotografias reais, plantas
              baixas e mapas de implantação.
            </p>
          </div>

          {/* 4-Column Executive KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 print:grid-cols-4 border border-slate-200 bg-white mt-10 print:mt-4 divide-y lg:divide-y-0 lg:divide-x print:divide-y-0 print:divide-x divide-slate-200">
            <div className="p-5 sm:p-6 print:p-3">
              <p className="text-xs print:text-[9.5px] text-slate-500">Imóveis mapeados</p>
              <p className="text-3xl print:text-xl font-semibold text-[#0a1d37] font-mono tabular-nums mt-1.5 print:mt-0.5">
                {PAULISTA_PRESENTATION_BUILDINGS.length}
              </p>
              <p className="text-xs print:text-[9.5px] text-slate-500 mt-1 print:mt-0.5">
                {countsByClass.AAA} AAA · {countsByClass.A} Classe A · {countsByClass.BB} BB ·{' '}
                {countsByClass.B} Classe B
              </p>
            </div>
            <div className="p-5 sm:p-6 print:p-3">
              <p className="text-xs print:text-[9.5px] text-slate-500">Estoque disponível total</p>
              <p className="text-3xl print:text-xl font-semibold text-[#0a1d37] font-mono tabular-nums mt-1.5 print:mt-0.5">
                {formatInt(summaryStats.totalAvailable)} m²
              </p>
              <p className="text-xs print:text-[9.5px] text-slate-500 mt-1 print:mt-0.5">
                Opções de 1.958 m² a 14.804 m²
              </p>
            </div>
            <div className="p-5 sm:p-6 print:p-3">
              <p className="text-xs print:text-[9.5px] text-slate-500">Faixa Classe A (aluguel pedido)</p>
              <p className="text-3xl print:text-xl font-semibold text-[#0a1d37] font-mono tabular-nums mt-1.5 print:mt-0.5">
                R$ 135 a 190
              </p>
              <p className="text-xs print:text-[9.5px] text-slate-500 mt-1 print:mt-0.5">
                Por m² / mês (sem condomínio e IPTU)
              </p>
            </div>
            <div className="p-5 sm:p-6 print:p-3">
              <p className="text-xs print:text-[9.5px] text-slate-500">Acervo visual da pesquisa</p>
              <p className="text-3xl print:text-xl font-semibold text-[#0a1d37] font-mono tabular-nums mt-1.5 print:mt-0.5">
                {summaryStats.totalPhotos} fotos
              </p>
              <p className="text-xs print:text-[9.5px] text-slate-500 mt-1 print:mt-0.5">
                {summaryStats.buildingsWithFloorplans} plantas ·{' '}
                {summaryStats.buildingsWithImplantation} mapas de implantação
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Comparative Matrix */}
      <section id="quadro-comparativo" className="scroll-mt-20 border-b border-slate-200 bg-white print:border-b-0">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 print:px-0 py-12 sm:py-16 print:py-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 print:mb-3">
            <div>
              <p className="text-xs print:text-[9.5px] font-medium text-slate-500">
                01. Visão tabular consolidada
              </p>
              <h2 className="text-2xl sm:text-3xl print:text-lg font-semibold text-[#0a1d37] mt-1 print:mt-0.5">
                Quadro comparativo dos {PAULISTA_PRESENTATION_BUILDINGS.length} edifícios
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 max-w-2xl print:hidden">
                Clique em qualquer coluna para ordenar ou selecione um imóvel para ir diretamente à
                ficha com fotos, planta baixa e mapa de implantação.
              </p>
            </div>

            {/* Filter Toolbar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 print:hidden">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar prédio ou rua..."
                  className="w-full sm:w-56 pl-9 pr-3 py-2 text-xs border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0a1d37]"
                />
              </div>

              <div className="inline-flex items-center bg-slate-100 p-1 overflow-x-auto">
                {(['ALL', 'AAA', 'A', 'BB', 'B'] as ClassFilter[]).map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => setClassFilter(cls)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      classFilter === cls
                        ? 'bg-[#0a1d37] text-white'
                        : 'text-slate-600 hover:text-[#0a1d37]'
                    }`}
                  >
                    {cls === 'ALL'
                      ? `Todos (${countsByClass.ALL})`
                      : `${cls} (${countsByClass[cls]})`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Secondary Quick Toggles */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4 text-xs print:hidden">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setOnlyWithFloorplan((prev) => !prev)}
                className={`px-3 py-1.5 border font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  onlyWithFloorplan
                    ? 'border-[#0a1d37] bg-[#0a1d37] text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-[#0a1d37]'
                }`}
              >
                Somente com planta baixa ({summaryStats.buildingsWithFloorplans})
              </button>
              <button
                type="button"
                onClick={() => setOnlyWithImplantation((prev) => !prev)}
                className={`px-3 py-1.5 border font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  onlyWithImplantation
                    ? 'border-[#0a1d37] bg-[#0a1d37] text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-[#0a1d37]'
                }`}
              >
                Com mapa de implantação ({summaryStats.buildingsWithImplantation})
              </button>
              <button
                type="button"
                onClick={() => setOnlyShortlist((prev) => !prev)}
                className={`px-3 py-1.5 border font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  onlyShortlist
                    ? 'border-[#0a1d37] bg-[#0a1d37] text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-[#0a1d37]'
                }`}
              >
                Minha Shortlist ({shortlist.length})
              </button>
              {(classFilter !== 'ALL' ||
                onlyWithFloorplan ||
                onlyWithImplantation ||
                onlyShortlist ||
                searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setClassFilter('ALL');
                    setOnlyWithFloorplan(false);
                    setOnlyWithImplantation(false);
                    setOnlyShortlist(false);
                    setSearchQuery('');
                  }}
                  className="px-2.5 py-1.5 text-slate-500 hover:text-[#0a1d37] underline underline-offset-4 cursor-pointer"
                >
                  Limpar filtros
                </button>
              )}
            </div>
            <span className="text-slate-500 font-mono tabular-nums">
              Exibindo {filteredBuildings.length} de {PAULISTA_PRESENTATION_BUILDINGS.length} imóveis
            </span>
          </div>

          {/* Data Table */}
          <div className="border border-slate-200 overflow-x-auto print:overflow-visible">
            <table className="w-full text-left border-collapse min-w-[1060px] print:min-w-0">
              <thead>
                <tr className="bg-[#f8fafc] border-b border-slate-200 text-[11px] print:text-[8.5px] font-semibold text-slate-600">
                  <th className="py-3 pl-4 pr-2 w-10 print:hidden" aria-label="Shortlist" />
                  <th className="py-3 px-3 print:py-1.5 print:px-1.5">
                    <button
                      type="button"
                      onClick={() => handleSort('name')}
                      className="inline-flex items-center gap-1 hover:text-[#0a1d37] cursor-pointer"
                    >
                      Edifício / Endereço
                      <ArrowUpDown className="w-3 h-3 print:hidden" />
                    </button>
                  </th>
                  <th className="py-3 px-3 print:py-1.5 print:px-1.5">
                    <button
                      type="button"
                      onClick={() => handleSort('buildingClass')}
                      className="inline-flex items-center gap-1 hover:text-[#0a1d37] cursor-pointer"
                    >
                      Classe
                      <ArrowUpDown className="w-3 h-3 print:hidden" />
                    </button>
                  </th>
                  <th className="py-3 px-3 print:py-1.5 print:px-1.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('standardFloorplateM2')}
                      className="inline-flex items-center gap-1 hover:text-[#0a1d37] cursor-pointer ml-auto whitespace-nowrap"
                    >
                      Laje padrão (m²)
                      <ArrowUpDown className="w-3 h-3 print:hidden" />
                    </button>
                  </th>
                  <th className="py-3 px-3 print:py-1.5 print:px-1.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('availableAreaM2')}
                      className="inline-flex items-center gap-1 hover:text-[#0a1d37] cursor-pointer ml-auto"
                    >
                      Disponível (m²)
                      <ArrowUpDown className="w-3 h-3 print:hidden" />
                    </button>
                  </th>
                  <th className="py-3 px-3 print:hidden text-right">Vaga / Ofertada</th>
                  <th className="py-3 px-3 print:py-1.5 print:px-1.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('vacancyRatePct')}
                      className="inline-flex items-center gap-1 hover:text-[#0a1d37] cursor-pointer ml-auto"
                    >
                      Vacância
                      <ArrowUpDown className="w-3 h-3 print:hidden" />
                    </button>
                  </th>
                  <th className="py-3 px-3 print:py-1.5 print:px-1.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('askingRentM2')}
                      className="inline-flex items-center gap-1 hover:text-[#0a1d37] cursor-pointer ml-auto"
                    >
                      Aluguel (R$/m²)
                      <ArrowUpDown className="w-3 h-3 print:hidden" />
                    </button>
                  </th>
                  <th className="py-3 px-3 print:py-1.5 print:px-1.5 text-right">Condomínio</th>
                  <th className="py-3 px-3 print:py-1.5 print:px-1.5 text-right">IPTU</th>
                  <th className="py-3 pl-3 pr-4 print:py-1.5 print:px-1.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('totalM2')}
                      className="inline-flex items-center gap-1 hover:text-[#0a1d37] cursor-pointer ml-auto"
                    >
                      Total (R$/m²)
                      <ArrowUpDown className="w-3 h-3 print:hidden" />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs print:text-[9px]">
                {filteredBuildings.length === 0 ? (
                  <tr>
                    <td colSpan={11} className="py-10 text-center text-slate-500">
                      Nenhum imóvel encontrado com os filtros aplicados.
                    </td>
                  </tr>
                ) : (
                  filteredBuildings.map((b) => {
                    const selected = shortlist.includes(b.slug);
                    const floorplateWidthPct = Math.max(
                      6,
                      Math.round((b.standardFloorplateM2 / summaryStats.maxFloorplateM2) * 100)
                    );
                    return (
                      <tr
                        key={b.slug}
                        className={`transition-colors hover:bg-[#f8fafc] ${
                          selected ? 'bg-amber-50/40' : 'bg-white'
                        }`}
                      >
                        <td className="py-3.5 pl-4 pr-2 print:hidden">
                          <button
                            type="button"
                            onClick={() => toggleShortlist(b.slug)}
                            aria-label={
                              selected
                                ? `Remover ${b.name} da shortlist`
                                : `Adicionar ${b.name} à shortlist`
                            }
                            className="p-1.5 text-slate-400 hover:text-[#0a1d37] transition-colors cursor-pointer"
                          >
                            {selected ? (
                              <BookmarkCheck className="w-4 h-4 text-[#c59b27]" />
                            ) : (
                              <Bookmark className="w-4 h-4" />
                            )}
                          </button>
                        </td>
                        <td className="py-3.5 px-3 print:py-1.5 print:px-1.5">
                          <div>
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                              <Link
                                to={`/edificios/${b.octisDetailSlug || b.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-1 font-semibold text-[#0a1d37] hover:underline underline-offset-2 print:underline print:decoration-[#0a1d37]/50"
                                title={`Abrir página dedicada de ${b.name}`}
                              >
                                <span className="font-mono text-slate-400 mr-0.5">
                                  {padIndex(b.index)}
                                </span>
                                <span>{b.name}</span>
                                <ExternalLink className="w-3 h-3 print:w-2.5 print:h-2.5 text-slate-400 group-hover:text-[#996515] print:text-[#996515] shrink-0 transition-colors" />
                              </Link>
                              <button
                                type="button"
                                onClick={() => scrollToSection(`imovel-${b.slug}`)}
                                className="text-[10.5px] font-medium text-slate-400 hover:text-[#0a1d37] transition-colors cursor-pointer print:hidden"
                                title={`Ir para a ficha de ${b.name} abaixo`}
                              >
                                ver ficha ↓
                              </button>
                            </div>
                            <a
                              href={buildMapsUrl(b)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block text-[11px] print:text-[8.5px] text-slate-500 hover:text-[#0a1d37] print:text-[#0a1d37] underline decoration-slate-300/70 underline-offset-2 mt-0.5"
                            >
                              {b.street}, {b.number}
                              {b.floorplans.length > 0 ? ' · Planta disponível' : ''}
                            </a>
                            {b.implantationPlan && (
                              <div className="text-[11px] print:text-[8px] text-[#0a1d37] font-mono mt-0.5">
                                Implantação: {b.implantationPlan.shortLabel}
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="py-3.5 px-3 print:py-1.5 print:px-1.5 font-mono font-semibold text-[#0a1d37]">
                          {b.buildingClass}
                        </td>
                        <td className="py-3.5 px-3 print:py-1.5 print:px-1.5 text-right">
                          <div className="font-mono tabular-nums font-semibold text-[#0a1d37]">
                            {formatInt(b.standardFloorplateM2)}
                          </div>
                          <div className="mt-1 h-1.5 print:h-1 w-20 print:w-12 ml-auto bg-slate-100 overflow-hidden">
                            <div
                              className="h-full bg-[#0a1d37]/75"
                              style={{ width: `${floorplateWidthPct}%` }}
                            />
                          </div>
                        </td>
                        <td className="py-3.5 px-3 print:py-1.5 print:px-1.5 text-right font-mono tabular-nums font-semibold text-[#0a1d37]">
                          {formatInt(b.availableAreaM2)}
                        </td>
                        <td className="py-3.5 px-3 print:hidden text-right font-mono tabular-nums text-slate-600">
                          {formatInt(b.vacantAreaM2)}
                          {b.offeredAreaM2 > 0 ? (
                            <span className="text-slate-400">
                              {' '}
                              / {formatInt(b.offeredAreaM2)}
                            </span>
                          ) : null}
                        </td>
                        <td className="py-3.5 px-3 print:py-1.5 print:px-1.5 text-right font-mono tabular-nums text-slate-700">
                          {formatDecimal(b.vacancyRatePct)}%
                        </td>
                        <td className="py-3.5 px-3 print:py-1.5 print:px-1.5 text-right font-mono tabular-nums font-medium text-[#0a1d37]">
                          {b.askingRentM2 !== null ? formatCurrency(b.askingRentM2) : 'Sob consulta'}
                        </td>
                        <td className="py-3.5 px-3 print:py-1.5 print:px-1.5 text-right font-mono tabular-nums text-slate-600">
                          {b.condoM2 !== null ? formatCurrency(b.condoM2) : 'N/D'}
                        </td>
                        <td className="py-3.5 px-3 print:py-1.5 print:px-1.5 text-right font-mono tabular-nums text-slate-600">
                          {b.iptuM2 !== null ? formatCurrency(b.iptuM2) : 'N/D'}
                        </td>
                        <td className="py-3.5 pl-3 pr-4 print:py-1.5 print:px-1.5 text-right font-mono tabular-nums font-bold text-[#0a1d37]">
                          {formatCurrency(b.totalM2)}
                          {b.totalNote ? (
                            <span className="text-[#c59b27] ml-0.5">*</span>
                          ) : null}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <p className="text-xs print:text-[8.5px] text-slate-500 mt-4 print:mt-2 leading-relaxed max-w-4xl">
            * Nota metodológica: valores zerados na base original (indicados como "Sob consulta" ou
            "N/D") referem-se a imóveis com aluguel em negociação direta ou edifícios 100% vagos sem
            rateio condominial aberto. O total exibido preserva exatamente o somatório da base
            levantada e deve ser confirmado na carta de intenções (LOI). Clique em qualquer endereço
            para abrir a localização no Google Maps.
          </p>
        </div>
      </section>

      {/* Interactive Assets Map (Leaflet + OpenStreetMap · Free, Zero API Key) */}
      <section id="mapa-ativos" className="scroll-mt-20 border-b border-slate-200 bg-white print:hidden">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-slate-500">
                02. Localização estratégica no eixo Paulista
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#0a1d37] mt-1">
                Mapa interativo dos ativos
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
                Visualize a distribuição dos {filteredBuildings.length} edifícios em relação à
                Avenida Paulista, Jardins, Consolação, Bela Vista e estações de metrô.
              </p>
            </div>
            <p className="text-xs text-slate-500">
              Clique em um pino numerado ou na lista ao lado para inspecionar o edifício.
            </p>
          </div>

          <PaulistaAssetsMap
            buildings={filteredBuildings}
            shortlist={shortlist}
            focusedSlug={focusedMapSlug}
            onSelectSlug={setFocusedMapSlug}
            onToggleShortlist={toggleShortlist}
            onJumpToCard={(slug) => scrollToSection(`imovel-${slug}`)}
          />
        </div>
      </section>

      {/* Building Dossiers (Photos + Floorplans + Stacking Plans) */}
      <section id="fichas-imoveis" className="bg-[#f8fafc] py-12 sm:py-16 print:bg-white print:py-0">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 print:px-0">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 print:hidden">
            <div>
              <p className="text-xs font-medium text-slate-500">
                03. Fichas individuais com fotografias, plantas e implantação
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#0a1d37] mt-1">
                Análise detalhada por edifício
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Clique em qualquer foto ou planta para ampliar em tela cheia.
            </p>
          </div>

          {filteredBuildings.length === 0 ? (
            <div className="bg-white border border-slate-200 p-12 text-center">
              <p className="text-sm text-slate-600">
                Nenhum edifício corresponde ao filtro atual.
              </p>
              <button
                type="button"
                onClick={() => {
                  setClassFilter('ALL');
                  setOnlyWithFloorplan(false);
                  setOnlyWithImplantation(false);
                  setOnlyShortlist(false);
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 text-xs font-medium bg-[#0a1d37] text-white cursor-pointer"
              >
                Mostrar todos os {PAULISTA_PRESENTATION_BUILDINGS.length} edifícios
              </button>
            </div>
          ) : (
            <div className="space-y-8 print:space-y-0">
              {filteredBuildings.map((building) => (
                <BuildingDossierCard
                  key={building.slug}
                  building={building}
                  stackingBaselineM2={summaryStats.maxStackingFloorplateM2}
                  isShortlisted={shortlist.includes(building.slug)}
                  onToggleShortlist={toggleShortlist}
                  onShowOnMap={handleShowOnMap}
                  onOpenLightbox={setLightbox}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Next Steps & Direct Advisor Footer */}
      <footer className="bg-[#0a1d37] text-white border-t border-slate-800 print:bg-white print:text-[#0a1d37] print:border-t-2 print:border-[#0a1d37]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#d4af37] print:text-slate-600">
              Próximos passos · Representação Exclusiva de Inquilinos
            </p>
            <h2 className="text-2xl font-semibold mt-2 tracking-tight">
              Definição da shortlist, visitas técnicas e test-fit gratuito
            </h2>
            <p className="text-sm text-slate-300 print:text-slate-600 mt-2.5 leading-relaxed">
              A partir dos 3 a 5 imóveis escolhidos nesta apresentação, a Octis confirma a
              disponibilidade real de andares contíguos, solicita plantas em DWG para estudo de
              layout (test-fit) e abre concorrência simultânea via LOI.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
            <div className="text-sm md:text-right">
              <p className="font-semibold">{PAULISTA_STUDY_META.advisorName}</p>
              <p className="text-slate-300 print:text-slate-600 font-mono text-xs mt-1">
                {PAULISTA_STUDY_META.advisorPhone} · {PAULISTA_STUDY_META.advisorEmail}
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                shortlistedBuildings.length > 0
                  ? `Olá Thiago, revisei o estudo Região Paulista > 2.000 m² e selecionei estes imóveis para visita: ${shortlistedBuildings
                      .map((b) => b.name)
                      .join(', ')}.`
                  : 'Olá Thiago, revisei a apresentação de imóveis na Região Paulista acima de 2.000 m² e gostaria de alinhar os próximos passos.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#c59b27] text-[#0a1d37] hover:bg-[#d4af37] transition-colors whitespace-nowrap print:hidden"
            >
              <MessageCircle className="w-4 h-4" />
              Falar com a Octis no WhatsApp
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Shortlist Bar (Compact, Print-Hidden) */}
      {shortlistedBuildings.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 z-40 bg-[#0a1d37] text-white border-t border-white/15 shadow-lg print:hidden">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-xs font-semibold text-[#d4af37] whitespace-nowrap">
                Shortlist ({shortlistedBuildings.length})
              </span>
              <span className="text-xs text-slate-300 truncate max-w-[220px] sm:max-w-md">
                {shortlistedBuildings.map((b) => b.name).join(' · ')}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setOnlyShortlist((prev) => !prev);
                  scrollToSection('fichas-imoveis');
                }}
                className="px-3 py-1.5 text-xs font-medium border border-white/25 text-white hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
              >
                {onlyShortlist ? 'Ver todos' : 'Filtrar seleção'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShortlist([]);
                  setOnlyShortlist(false);
                }}
                className="px-2.5 py-1.5 text-xs text-slate-300 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                Limpar
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Olá Thiago, selecionei os seguintes imóveis da pesquisa Região Paulista acima de 2.000 m² para avançarmos com visitas e test-fit: ${shortlistedBuildings
                    .map((b) => `${b.name} (${b.street}, ${b.number})`)
                    .join('; ')}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-[#c59b27] text-[#0a1d37] hover:bg-[#d4af37] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Enviar Shortlist
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Media Lightbox */}
      {lightbox && lightbox.items[lightbox.currentIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/92 flex flex-col justify-between p-4 sm:p-6 print:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={`Galeria de imagens de ${lightbox.buildingName}`}
          onClick={() => setLightbox(null)}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 text-white max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-xs text-slate-400">
                {lightbox.items[lightbox.currentIndex].kind} · {lightbox.currentIndex + 1} de{' '}
                {lightbox.items.length}
              </p>
              <p className="text-sm sm:text-base font-semibold truncate">
                {lightbox.buildingName}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="p-2 text-white/80 hover:text-white border border-white/20 hover:border-white/50 transition-colors cursor-pointer"
              aria-label="Fechar visualização"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Image Stage */}
          <div
            className="flex-1 flex items-center justify-center relative my-4 max-w-6xl w-full mx-auto min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {lightbox.items.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightbox((prev) =>
                    prev
                      ? {
                          ...prev,
                          currentIndex:
                            (prev.currentIndex - 1 + prev.items.length) % prev.items.length,
                        }
                      : null
                  )
                }
                className="absolute left-0 sm:left-2 z-10 p-2.5 bg-black/60 text-white hover:bg-black/90 border border-white/20 transition-colors cursor-pointer"
                aria-label="Imagem anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <img
              src={lightbox.items[lightbox.currentIndex].src}
              alt={`${lightbox.buildingName} - ${lightbox.items[lightbox.currentIndex].caption}`}
              referrerPolicy="no-referrer"
              className={`max-h-[75vh] max-w-full object-contain ${
                lightbox.items[lightbox.currentIndex].kind === 'Planta'
                  ? 'bg-white p-3'
                  : ''
              }`}
            />

            {lightbox.items.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightbox((prev) =>
                    prev
                      ? {
                          ...prev,
                          currentIndex: (prev.currentIndex + 1) % prev.items.length,
                        }
                      : null
                  )
                }
                className="absolute right-0 sm:right-2 z-10 p-2.5 bg-black/60 text-white hover:bg-black/90 border border-white/20 transition-colors cursor-pointer"
                aria-label="Próxima imagem"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Caption */}
          <div
            className="max-w-4xl w-full mx-auto text-center text-xs sm:text-sm text-slate-300"
            onClick={(e) => e.stopPropagation()}
          >
            {lightbox.items[lightbox.currentIndex].caption}
          </div>
        </div>
      )}
    </div>
  );
}
