import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  ArrowRight,
  MapPin,
  Building2,
  Warehouse,
  Search,
  Calculator,
  Compass,
  SlidersHorizontal,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { buildingsData } from '../data/buildingsData';
import { corridorsData } from '../data/corridorsData';

export function BuildingsDirectoryPage() {
  const { language } = useLanguage();
  const isPt = language === 'pt';
  const [assetTypeFilter, setAssetTypeFilter] = useState<'ALL' | 'office' | 'logistics'>('ALL');
  const [intentFilter, setIntentFilter] = useState<'ALL' | 'leasing' | 'reference'>('ALL');
  const [selectedLocation, setSelectedLocation] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const officeCorridors = useMemo(
    () => corridorsData.filter((c) => c.category === 'office'),
    []
  );
  const logisticsCorridors = useMemo(
    () => corridorsData.filter((c) => c.category === 'logistics'),
    []
  );

  const officeCount = useMemo(
    () => buildingsData.filter((b) => b.assetType !== 'logistics').length,
    []
  );
  const logisticsCount = useMemo(
    () => buildingsData.filter((b) => b.assetType === 'logistics').length,
    []
  );

  const buildingsByType = useMemo(() => {
    if (assetTypeFilter === 'ALL') return buildingsData;
    if (assetTypeFilter === 'logistics') {
      return buildingsData.filter((b) => b.assetType === 'logistics');
    }
    return buildingsData.filter((b) => b.assetType !== 'logistics');
  }, [assetTypeFilter]);

  const leasingCount = useMemo(
    () =>
      buildingsByType.filter(
        (b) => b.listingMode !== 'profile' && b.commercialRanges.length > 0
      ).length,
    [buildingsByType]
  );

  const referenceCount = useMemo(
    () => buildingsByType.length - leasingCount,
    [buildingsByType.length, leasingCount]
  );

  const locationOptions = useMemo(() => {
    if (assetTypeFilter === 'office') {
      return Array.from(new Set<string>(buildingsByType.map((b) => b.neighborhood)))
        .sort((a, b) => a.localeCompare(b, 'pt-BR'))
        .map((nb) => ({
          key: nb,
          label: `${nb} (${buildingsByType.filter((b) => b.neighborhood === nb).length})`,
        }));
    }
    if (assetTypeFilter === 'logistics') {
      const stateOrder = ['SP', 'MG', 'RJ', 'PE', 'BA', 'PR', 'SC', 'GO'];
      const present = Array.from(new Set<string>(buildingsByType.map((b) => b.state))).sort(
        (a, b) => {
          const ia = stateOrder.indexOf(a);
          const ib = stateOrder.indexOf(b);
          return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
        }
      );
      return present.map((uf) => ({
        key: uf,
        label: `${uf} (${buildingsByType.filter((b) => b.state === uf).length})`,
      }));
    }
    const spCapital = buildingsByType.filter(
      (b) => b.state === 'SP' && b.city === 'São Paulo'
    ).length;
    const spOther = buildingsByType.filter(
      (b) => b.state === 'SP' && b.city !== 'São Paulo'
    ).length;
    const mgCount = buildingsByType.filter((b) => b.state === 'MG').length;
    const rjCount = buildingsByType.filter((b) => b.state === 'RJ').length;
    const otherCount = buildingsByType.filter(
      (b) => !['SP', 'MG', 'RJ'].includes(b.state)
    ).length;

    return [
      {
        key: 'SP_CAPITAL',
        label: isPt ? `São Paulo Capital (${spCapital})` : `São Paulo City (${spCapital})`,
      },
      {
        key: 'SP_METRO_INT',
        label: isPt ? `Grande SP e Interior (${spOther})` : `Greater SP & Interior (${spOther})`,
      },
      { key: 'MG', label: `Minas Gerais (${mgCount})` },
      { key: 'RJ', label: `Rio de Janeiro (${rjCount})` },
      {
        key: 'OUTROS',
        label: isPt ? `Outros Estados (${otherCount})` : `Other States (${otherCount})`,
      },
    ];
  }, [assetTypeFilter, buildingsByType, isPt]);

  const filteredBuildings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return buildingsByType.filter((b) => {
      if (intentFilter === 'leasing') {
        if (b.listingMode === 'profile' || b.commercialRanges.length === 0) return false;
      } else if (intentFilter === 'reference') {
        if (b.listingMode !== 'profile' && b.commercialRanges.length > 0) return false;
      }

      let matchesLocation = selectedLocation === 'ALL';
      if (!matchesLocation) {
        if (assetTypeFilter === 'office') {
          matchesLocation = b.neighborhood === selectedLocation;
        } else if (assetTypeFilter === 'logistics') {
          matchesLocation = b.state === selectedLocation;
        } else {
          if (selectedLocation === 'SP_CAPITAL') {
            matchesLocation = b.state === 'SP' && b.city === 'São Paulo';
          } else if (selectedLocation === 'SP_METRO_INT') {
            matchesLocation = b.state === 'SP' && b.city !== 'São Paulo';
          } else if (selectedLocation === 'MG' || selectedLocation === 'RJ') {
            matchesLocation = b.state === selectedLocation;
          } else if (selectedLocation === 'OUTROS') {
            matchesLocation = !['SP', 'MG', 'RJ'].includes(b.state);
          }
        }
      }
      if (!matchesLocation) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.neighborhood.toLowerCase().includes(q) ||
        b.city.toLowerCase().includes(q) ||
        b.state.toLowerCase().includes(q) ||
        b.address.toLowerCase().includes(q) ||
        b.regionPt.toLowerCase().includes(q) ||
        b.regionEn.toLowerCase().includes(q) ||
        b.classificationPt.toLowerCase().includes(q)
      );
    });
  }, [assetTypeFilter, buildingsByType, intentFilter, selectedLocation, searchQuery]);

  const hasActiveFilters =
    assetTypeFilter !== 'ALL' ||
    intentFilter !== 'ALL' ||
    selectedLocation !== 'ALL' ||
    searchQuery.trim().length > 0;

  const handleAssetTypeChange = (nextType: 'ALL' | 'office' | 'logistics') => {
    setAssetTypeFilter(nextType);
    setSelectedLocation('ALL');
    setIntentFilter('ALL');
  };

  const resetFilters = () => {
    setAssetTypeFilter('ALL');
    setIntentFilter('ALL');
    setSelectedLocation('ALL');
    setSearchQuery('');
  };

  const intentLinks = isPt
    ? [
        {
          label: 'Alugar escritório em São Paulo',
          sub: 'Lajes corporativas e conjuntos por região',
          to: '/alugar-escritorio-sao-paulo',
        },
        {
          label: 'Alugar galpão logístico',
          sub: 'Condomínios AAA em SP, MG, RJ e outros estados',
          to: '/alugar-galpao-logistico',
        },
        {
          label: 'Renegociar aluguel vigente',
          sub: 'Comparar ficar ou mudar na renovação',
          to: '/servicos/renegociacao-de-contratos-de-aluguel',
        },
        {
          label: 'Representação exclusiva (Tenant Rep)',
          sub: 'Busca dedicada, test-fit gratuito e LOI',
          to: '/servicos/tenant-representation',
        },
        {
          label: 'Simular custo de escritório',
          sub: 'Estimativa de aluguel, obra e pacote mensal',
          to: '/simulador-escritorio',
        },
        {
          label: 'Venda com locação de volta (SLB)',
          sub: 'Liquidez a partir de imóvel próprio em uso',
          to: '/servicos/sale-and-leaseback',
        },
      ]
    : [
        {
          label: 'Rent office space in São Paulo',
          sub: 'Corporate floorplates and suites by district',
          to: '/alugar-escritorio-sao-paulo',
        },
        {
          label: 'Rent a logistics warehouse',
          sub: 'Class-A parks across SP, MG, RJ, and Brazil',
          to: '/alugar-galpao-logistico',
        },
        {
          label: 'Renegotiate an active lease',
          sub: 'Stay-vs-relocate comps for lease renewals',
          to: '/servicos/renegociacao-de-contratos-de-aluguel',
        },
        {
          label: 'Exclusive Tenant Representation',
          sub: 'Dedicated search, free test-fit, and LOI',
          to: '/servicos/tenant-representation',
        },
        {
          label: 'Office cost calculator',
          sub: 'Estimate rent, fit-out, and 5-year TCO',
          to: '/simulador-escritorio',
        },
        {
          label: 'Corporate Sale & Leaseback',
          sub: 'Unlock cash from owned operating property',
          to: '/servicos/sale-and-leaseback',
        },
      ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://octis.com.br/edificios#collection',
        name: isPt
          ? 'Índice de Edifícios Corporativos e Galpões no Brasil'
          : 'Corporate Buildings and Warehouses Directory in Brazil',
        description: isPt
          ? 'Consulte o índice de edifícios corporativos em São Paulo e galpões logísticos no Brasil por região, tipo de ativo e intenção de locação.'
          : 'Browse corporate office buildings in São Paulo and logistics warehouses across Brazil by region, asset type, and leasing intent.',
        url: 'https://octis.com.br/edificios',
        inLanguage: isPt ? 'pt-BR' : 'en-US',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isPt ? 'Início' : 'Home',
            item: 'https://octis.com.br/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isPt ? 'Índice de Edifícios' : 'Buildings Directory',
            item: 'https://octis.com.br/edificios',
          },
        ],
      },
    ],
  };

  return (
    <div className="pt-20 min-h-screen bg-white text-gray-900">
      <SEOHead
        titlePt="Edifícios Corporativos e Galpões para Alugar em SP | Octis"
        titleEn="Corporate Buildings & Warehouses for Lease | Octis"
        descriptionPt="Consulte o índice de edifícios corporativos em São Paulo e galpões logísticos no Brasil por região, tipo de ativo e intenção de locação."
        descriptionEn="Browse corporate office buildings in São Paulo and logistics warehouses across Brazil by region, asset type, and leasing intent."
        path="/edificios"
        schemaJson={schemaJson}
      />

      {/* Compact Directory Header */}
      <section className="py-12 md:py-16 bg-[#f8fafc] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-gray-500 mb-5 uppercase tracking-wider"
          >
            <Link to="/" className="hover:text-[#0a1d37] transition-colors">
              {isPt ? 'Início' : 'Home'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[#0a1d37] font-semibold">
              {isPt ? 'Índice de Edifícios' : 'Buildings Directory'}
            </span>
          </nav>

          <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
            <span className="w-1.5 h-1.5 bg-[#c59b27]" />
            {isPt ? 'Índice Técnico de Ativos' : 'Asset Reference Index'}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mb-4 leading-tight max-w-4xl font-normal">
            {isPt
              ? 'Edifícios Corporativos e Galpões para Alugar'
              : 'Corporate Buildings & Warehouses for Lease'}
          </h1>

          <p className="text-sm sm:text-base text-gray-600 font-light max-w-3xl leading-relaxed">
            {isPt
              ? 'Use este índice para consultar fichas técnicas por região e tipo de ativo, ou vá direto para a página específica de locação de escritórios, galpões ou corredores.'
              : 'Use this directory to browse technical profiles by region and asset type, or jump straight to our dedicated office, warehouse, and corridor pages.'}
          </p>
        </div>
      </section>

      {/* Routing Hub: Navigation by Leasing Intent and Specific Region Pages */}
      <section className="py-8 md:py-10 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-8">
          {/* 1. By Leasing Intent (routes users to the primary specific pages) */}
          <div>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest font-semibold text-[#0a1d37] mb-3.5">
              <Compass className="w-3.5 h-3.5 text-[#c59b27]" />
              <span>
                {isPt
                  ? 'Ir direto por intenção de locação ou operação'
                  : 'Go directly by leasing or transaction intent'}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {intentLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="p-4 bg-[#f8fafc] border border-gray-200 hover:border-[#0a1d37] transition-colors flex items-center justify-between gap-3 group"
                >
                  <div>
                    <span className="text-xs sm:text-sm font-medium text-gray-900 group-hover:text-[#0a1d37] block">
                      {item.label}
                    </span>
                    <span className="text-[11px] text-gray-500 font-light block mt-0.5">
                      {item.sub}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#c59b27] shrink-0 transition-colors" />
                </Link>
              ))}
            </div>
          </div>

          {/* 2. Specific Regional Corridor Pages */}
          <div className="pt-6 border-t border-gray-100 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest font-semibold text-gray-700 mb-3">
                <Building2 className="w-3.5 h-3.5 text-[#c59b27]" />
                <span>
                  {isPt
                    ? 'Páginas por região de escritórios (SP)'
                    : 'Dedicated São Paulo office corridor pages'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {officeCorridors.map((corridor) => (
                  <Link
                    key={corridor.slug}
                    to={`/${corridor.slug}`}
                    className="px-3.5 py-2 bg-white border border-gray-200 hover:border-[#0a1d37] hover:text-[#0a1d37] text-xs font-medium text-gray-700 inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>{isPt ? corridor.namePt : corridor.nameEn}</span>
                    <ArrowRight className="w-3 h-3 text-[#c59b27]" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest font-semibold text-gray-700 mb-3">
                <Warehouse className="w-3.5 h-3.5 text-[#c59b27]" />
                <span>
                  {isPt
                    ? 'Páginas por polo logístico'
                    : 'Dedicated logistics hub pages'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {logisticsCorridors.map((corridor) => (
                  <Link
                    key={corridor.slug}
                    to={`/${corridor.slug}`}
                    className="px-3.5 py-2 bg-white border border-gray-200 hover:border-[#0a1d37] hover:text-[#0a1d37] text-xs font-medium text-gray-700 inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>{isPt ? corridor.namePt : corridor.nameEn}</span>
                    <ArrowRight className="w-3 h-3 text-[#c59b27]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section id="catalogo-ativos" className="py-6 bg-[#f8fafc] border-b border-gray-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-4">
          {/* Row 1: Asset Type + Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-gray-200">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold mr-1 flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#0a1d37]" />
                {isPt ? 'Tipo:' : 'Type:'}
              </span>
              <button
                type="button"
                onClick={() => handleAssetTypeChange('ALL')}
                className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                  assetTypeFilter === 'ALL'
                    ? 'bg-[#0a1d37] text-white border-[#0a1d37]'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-[#0a1d37]'
                }`}
              >
                {isPt
                  ? `Todos os Ativos (${buildingsData.length})`
                  : `All Assets (${buildingsData.length})`}
              </button>
              <button
                type="button"
                onClick={() => handleAssetTypeChange('office')}
                className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                  assetTypeFilter === 'office'
                    ? 'bg-[#0a1d37] text-white border-[#0a1d37]'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-[#0a1d37]'
                }`}
              >
                {isPt
                  ? `Escritórios Corporativos (${officeCount})`
                  : `Corporate Offices (${officeCount})`}
              </button>
              <button
                type="button"
                onClick={() => handleAssetTypeChange('logistics')}
                className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                  assetTypeFilter === 'logistics'
                    ? 'bg-[#0a1d37] text-white border-[#0a1d37]'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-[#0a1d37]'
                }`}
              >
                {isPt
                  ? `Galpões Logísticos (${logisticsCount})`
                  : `Logistics Warehouses (${logisticsCount})`}
              </button>
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isPt ? 'Buscar prédio, galpão ou cidade...' : 'Search building, warehouse or city...'
                }
                aria-label={isPt ? 'Buscar empreendimento' : 'Search property'}
                className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0a1d37]"
              />
            </div>
          </div>

          {/* Row 2: Listing Profile / Leasing Intent Filter */}
          {leasingCount > 0 && referenceCount > 0 && (
            <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-gray-200">
              <span className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold mr-1">
                {isPt ? 'Perfil de consulta:' : 'Listing view:'}
              </span>
              <button
                type="button"
                onClick={() => setIntentFilter('ALL')}
                className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                  intentFilter === 'ALL'
                    ? 'bg-[#0a1d37] text-white border-[#0a1d37]'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-[#0a1d37]'
                }`}
              >
                {isPt ? `Todos (${buildingsByType.length})` : `All (${buildingsByType.length})`}
              </button>
              <button
                type="button"
                onClick={() => setIntentFilter('leasing')}
                className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                  intentFilter === 'leasing'
                    ? 'bg-[#0a1d37] text-white border-[#0a1d37]'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-[#0a1d37]'
                }`}
              >
                {isPt
                  ? `Com referência de aluguel (${leasingCount})`
                  : `With indicative rent (${leasingCount})`}
              </button>
              <button
                type="button"
                onClick={() => setIntentFilter('reference')}
                className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                  intentFilter === 'reference'
                    ? 'bg-[#0a1d37] text-white border-[#0a1d37]'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-[#0a1d37]'
                }`}
              >
                {isPt
                  ? `Fichas técnicas de referência (${referenceCount})`
                  : `Technical reference profiles (${referenceCount})`}
              </button>
            </div>
          )}

          {/* Row 3: Neighborhood / State Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold mr-1">
              {isPt ? 'Região:' : 'Region:'}
            </span>
            <button
              type="button"
              onClick={() => setSelectedLocation('ALL')}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                selectedLocation === 'ALL'
                  ? 'bg-[#0a1d37] text-white border-[#0a1d37]'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-[#0a1d37]'
              }`}
            >
              {isPt
                ? `Todas (${buildingsByType.length})`
                : `All (${buildingsByType.length})`}
            </button>
            {locationOptions.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setSelectedLocation(opt.key)}
                className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                  selectedLocation === opt.key
                    ? 'bg-[#0a1d37] text-white border-[#0a1d37]'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-[#0a1d37]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Results Summary + Contextual Route to Specific Commercial Page */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-600">
            <div className="flex items-center gap-3">
              <span className="tabular-nums">
                {isPt
                  ? `Exibindo ${filteredBuildings.length} de ${buildingsData.length} empreendimentos`
                  : `Showing ${filteredBuildings.length} of ${buildingsData.length} properties`}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[#0a1d37] font-semibold underline underline-offset-4 hover:text-[#c59b27] cursor-pointer"
                >
                  {isPt ? 'Limpar filtros' : 'Clear filters'}
                </button>
              )}
            </div>

            {assetTypeFilter === 'office' && (
              <Link
                to="/alugar-escritorio-sao-paulo"
                className="text-[#0a1d37] font-semibold hover:text-[#c59b27] inline-flex items-center gap-1.5 transition-colors"
              >
                {isPt
                  ? 'Ir para a página de aluguel de escritórios em SP'
                  : 'Go to São Paulo office leasing page'}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
            {assetTypeFilter === 'logistics' && (
              <Link
                to="/alugar-galpao-logistico"
                className="text-[#0a1d37] font-semibold hover:text-[#c59b27] inline-flex items-center gap-1.5 transition-colors"
              >
                {isPt
                  ? 'Ir para a página de aluguel de galpões logísticos'
                  : 'Go to logistics warehouse leasing page'}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Buildings Grid */}
      <section className="py-14 md:py-18 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {filteredBuildings.length === 0 ? (
            <div className="p-10 bg-[#f8fafc] border border-gray-200 text-center">
              <p className="text-sm text-gray-600 mb-4">
                {isPt
                  ? 'Nenhum empreendimento encontrado com esse filtro.'
                  : 'No properties matched your filter.'}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 bg-[#0a1d37] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                {isPt ? 'Limpar Filtros' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBuildings.map((b) => {
                const cover = b.images[0];
                const isProfileOnly = b.listingMode === 'profile';
                const isLogistics = b.assetType === 'logistics';
                const formattedLocation =
                  b.neighborhood.toLowerCase() === b.city.toLowerCase()
                    ? `${b.address}, ${b.city}/${b.state}`
                    : `${b.address}, ${b.neighborhood}, ${b.city}`;
                return (
                  <article
                    key={b.slug}
                    className="bg-white border border-gray-200 hover:border-[#0a1d37] transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <Link
                        to={`/edificios/${b.slug}`}
                        className="block aspect-[16/10] bg-slate-100 overflow-hidden"
                      >
                        {cover ? (
                          <img
                            src={cover.src}
                            alt={isPt ? cover.altPt : cover.altEn}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            className="w-full h-full object-cover hover:scale-103 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[#0a1d37]">
                            <Building2 className="w-8 h-8" />
                          </div>
                        )}
                      </Link>

                      <div className="p-6">
                        <div className="text-[11px] uppercase tracking-wider text-gray-500 font-medium mb-2">
                          <span className="text-[#0a1d37] font-semibold">
                            {isLogistics
                              ? isPt
                                ? 'Galpão Logístico'
                                : 'Logistics'
                              : isPt
                              ? 'Escritório'
                              : 'Office'}
                          </span>
                          <span aria-hidden="true" className="mx-1.5 text-[#c59b27]">
                            ·
                          </span>
                          <span>{isPt ? b.regionPt : b.regionEn}</span>
                          <span aria-hidden="true" className="mx-1.5">
                            ·
                          </span>
                          <span className="tabular-nums">
                            {isPt ? b.areaRangeSummaryPt : b.areaRangeSummaryEn}
                          </span>
                        </div>

                        <h2 className="text-2xl font-serif text-gray-900 mb-2 font-normal">
                          <Link
                            to={`/edificios/${b.slug}`}
                            className="hover:text-[#c59b27] transition-colors"
                          >
                            {b.name}
                          </Link>
                        </h2>

                        <p className="text-xs text-gray-600 font-light flex items-start gap-1.5 mb-4">
                          <MapPin className="w-3.5 h-3.5 text-[#c59b27] shrink-0 mt-0.5" />
                          <span>{formattedLocation}</span>
                        </p>

                        <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed mb-4">
                          {isPt ? b.subtitlePt : b.subtitleEn}
                        </p>

                        {!isProfileOnly && b.commercialRanges[0] ? (
                          <div className="pt-3 border-t border-gray-100 text-xs text-gray-700 tabular-nums">
                            <span className="text-gray-500 font-light block mb-0.5">
                              {isPt ? 'Faixa estimada de locação:' : 'Estimated base rent range:'}
                            </span>
                            <span className="font-medium text-[#0a1d37]">
                              {isPt ? b.commercialRanges[0].rangePt : b.commercialRanges[0].rangeEn}
                            </span>
                          </div>
                        ) : (
                          <div className="pt-3 border-t border-gray-100 text-xs text-gray-700 tabular-nums">
                            <span className="text-gray-500 font-light block mb-0.5">
                              {isPt
                                ? b.profileMetricLabelPt || 'Porte do Empreendimento:'
                                : b.profileMetricLabelEn || 'Building Profile:'}
                            </span>
                            <span className="font-medium text-[#0a1d37]">
                              {isPt
                                ? b.profileMetricValuePt || b.classificationPt
                                : b.profileMetricValueEn || b.classificationEn}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="px-6 py-4 bg-[#f8fafc] border-t border-gray-200 flex items-center justify-between">
                      <Link
                        to={`/edificios/${b.slug}`}
                        className="text-xs font-semibold uppercase tracking-wider text-[#0a1d37] hover:text-[#c59b27] transition-colors inline-flex items-center gap-1.5"
                      >
                        {isProfileOnly
                          ? isPt
                            ? 'Ver Ficha Técnica'
                            : 'View Building Profile'
                          : isPt
                            ? 'Ver Conjuntos e Valores'
                            : 'View Suites & Rates'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Bottom Routing CTA to Dedicated Commercial Pages */}
      <section className="py-14 bg-[#0a1d37] text-white">
        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
          <h2 className="text-2xl md:text-3xl font-serif text-white mb-4 font-normal">
            {isPt
              ? 'Precisa comparar imóveis ou negociar uma locação corporativa?'
              : 'Need to compare buildings or negotiate a corporate lease?'}
          </h2>
          <p className="text-gray-200 text-sm md:text-base font-light mb-8 max-w-2xl mx-auto">
            {isPt
              ? 'Acesse a página específica da sua necessidade para ver comparativos de mercado, test-fit gratuito e apoio direto na negociação.'
              : 'Open the dedicated page for your requirement to review market comps, complimentary test-fit, and direct lease negotiation support.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/alugar-escritorio-sao-paulo"
              className="px-6 py-3.5 bg-white text-[#0a1d37] hover:bg-gray-100 font-semibold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
            >
              {isPt ? 'Alugar Escritório em SP' : 'Rent Office in SP'}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/alugar-galpao-logistico"
              className="px-6 py-3.5 bg-white text-[#0a1d37] hover:bg-gray-100 font-semibold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
            >
              {isPt ? 'Alugar Galpão Logístico' : 'Rent Logistics Warehouse'}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/simulador-escritorio"
              className="px-6 py-3.5 bg-transparent border border-white/40 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
            >
              <Calculator className="w-4 h-4 text-[#c59b27]" />
              {isPt ? 'Simulador de Escritório' : 'Office Simulator'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
