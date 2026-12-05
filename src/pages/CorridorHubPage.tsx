import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  ChevronRight,
  ArrowRight,
  MapPin,
  Building2,
  Warehouse,
  Check,
  Calculator,
  ChevronDown,
  ShieldCheck,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { buildingsData, type BuildingDetail } from '../data/buildingsData';
import { corridorsData, getCorridorBySlug } from '../data/corridorsData';

interface CorridorHubPageProps {
  slug: string;
}

export function CorridorHubPage({ slug }: CorridorHubPageProps) {
  const { language } = useLanguage();
  const isPt = language === 'pt';
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const hub = getCorridorBySlug(slug);
  if (!hub) {
    return <Navigate to="/edificios" replace />;
  }

  const isLogistics = hub.category === 'logistics';

  // Build ordered list of real buildings in this corridor: featuredSlugs first, then matching neighborhood/city
  const featuredSet = new Set(hub.featuredSlugs);
  const featuredBuildings: BuildingDetail[] = hub.featuredSlugs
    .map((s) => buildingsData.find((b) => b.slug === s))
    .filter((b): b is BuildingDetail => Boolean(b));

  const matchedExtras: BuildingDetail[] = buildingsData.filter((b) => {
    if (featuredSet.has(b.slug)) return false;
    const bIsLog = b.assetType === 'logistics';
    if (bIsLog !== isLogistics) return false;
    if (hub.matchNeighborhoods?.some((n) => b.neighborhood.toLowerCase() === n.toLowerCase())) {
      return true;
    }
    if (hub.matchCities?.some((c) => b.city.toLowerCase() === c.toLowerCase())) {
      return true;
    }
    return false;
  });

  const corridorBuildings = [...featuredBuildings, ...matchedExtras];
  const siblingCorridors = corridorsData.filter(
    (c) => c.category === hub.category && c.slug !== hub.slug
  );

  const parentPath = isLogistics ? '/alugar-galpao-logistico' : '/alugar-escritorio-sao-paulo';
  const parentLabel = isLogistics
    ? isPt
      ? 'Alugar Galpão Logístico'
      : 'Rent Logistics Warehouse'
    : isPt
      ? 'Alugar Escritório em SP'
      : 'Rent Office in SP';

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `https://octis.com.br/${hub.slug}#webpage`,
        url: `https://octis.com.br/${hub.slug}`,
        name: isPt ? hub.seoTitlePt : hub.seoTitleEn,
        description: isPt ? hub.seoDescriptionPt : hub.seoDescriptionEn,
        inLanguage: isPt ? 'pt-BR' : 'en-US',
        about: {
          '@type': 'Place',
          name: isPt ? hub.namePt : hub.nameEn,
        },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: corridorBuildings.length,
          itemListElement: corridorBuildings.slice(0, 12).map((b, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: b.name,
            url: `https://octis.com.br/edificios/${b.slug}`,
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `https://octis.com.br/${hub.slug}#faq`,
        mainEntity: hub.faqs.map((f) => ({
          '@type': 'Question',
          name: isPt ? f.questionPt : f.questionEn,
          acceptedAnswer: {
            '@type': 'Answer',
            text: isPt ? f.answerPt : f.answerEn,
          },
        })),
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
            name: parentLabel,
            item: `https://octis.com.br${parentPath}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: isPt ? hub.namePt : hub.nameEn,
            item: `https://octis.com.br/${hub.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="pt-20 min-h-screen bg-white text-gray-900">
      <SEOHead
        titlePt={hub.seoTitlePt}
        titleEn={hub.seoTitleEn}
        descriptionPt={hub.seoDescriptionPt}
        descriptionEn={hub.seoDescriptionEn}
        path={`/${hub.slug}`}
        schemaJson={schemaJson}
      />

      {/* Hero */}
      <section className="py-14 md:py-20 bg-[#f8fafc] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-gray-500 mb-6 uppercase tracking-wider flex-wrap"
          >
            <Link to="/" className="hover:text-[#0a1d37] transition-colors">
              {isPt ? 'Início' : 'Home'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <Link to={parentPath} className="hover:text-[#0a1d37] transition-colors">
              {parentLabel}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[#0a1d37] font-semibold">
              {isPt ? hub.namePt : hub.nameEn}
            </span>
          </nav>

          <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
            <span className="w-1.5 h-1.5 bg-[#c59b27]" />
            {isPt ? hub.badgePt : hub.badgeEn}
          </div>

          <h1 className="text-4xl sm:text-5xl font-serif text-gray-900 mb-5 leading-tight max-w-4xl font-normal">
            {isPt ? hub.h1MainPt : hub.h1MainEn}{' '}
            <span className="text-[#0a1d37] italic">
              {isPt ? hub.h1HighlightPt : hub.h1HighlightEn}
            </span>
          </h1>

          <p className="text-base md:text-lg text-gray-600 font-light max-w-3xl leading-relaxed mb-8">
            {isPt ? hub.introPt : hub.introEn}
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/contato"
              state={{ servico: 'tenant-representation' }}
              className="px-6 py-3 bg-[#0a1d37] text-white hover:bg-[#122b4f] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
            >
              {isLogistics
                ? isPt
                  ? 'Consultar Módulos Disponíveis'
                  : 'Request Available Modules'
                : isPt
                  ? 'Receber Shortlist de Lajes'
                  : 'Request Floorplate Shortlist'}
              <ArrowRight className="w-4 h-4" />
            </Link>
            {!isLogistics ? (
              <Link
                to="/simulador-escritorio"
                className="px-6 py-3 bg-white border border-gray-300 text-gray-800 hover:border-[#0a1d37] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
              >
                <Calculator className="w-4 h-4 text-[#c59b27]" />
                {isPt ? 'Simular Custo do Escritório' : 'Simulate Office Costs'}
              </Link>
            ) : (
              <Link
                to="/alugar-galpao-logistico"
                className="px-6 py-3 bg-white border border-gray-300 text-gray-800 hover:border-[#0a1d37] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
              >
                <Warehouse className="w-4 h-4 text-[#c59b27]" />
                {isPt ? 'Ver Todos os Galpões' : 'Browse All Warehouses'}
              </Link>
            )}
            <Link
              to="/servicos/tenant-representation"
              className="px-6 py-3 bg-white border border-gray-300 text-gray-800 hover:border-[#0a1d37] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-[#c59b27]" />
              {isPt ? 'Como Funciona o Tenant Rep' : 'How Tenant Rep Works'}
            </Link>
          </div>
        </div>
      </section>

      {/* Corridor Metrics Strip */}
      <section className="py-10 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {hub.metrics.map((m, idx) => (
              <div key={idx} className="p-5 bg-[#f8fafc] border border-gray-200">
                <span className="text-[11px] uppercase tracking-wider text-gray-500 font-medium block mb-1.5">
                  {isPt ? m.labelPt : m.labelEn}
                </span>
                <span className="text-sm sm:text-base font-semibold text-[#0a1d37] tabular-nums">
                  {isPt ? m.valuePt : m.valueEn}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corridor Buildings Grid */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#c59b27] font-semibold block mb-2">
                {isLogistics
                  ? isPt
                    ? `Portfólio Mapeado • ${corridorBuildings.length} Condomínios Logísticos`
                    : `Mapped Inventory • ${corridorBuildings.length} Logistics Parks`
                  : isPt
                    ? `Portfólio Mapeado • ${corridorBuildings.length} Edifícios Corporativos`
                    : `Mapped Inventory • ${corridorBuildings.length} Office Towers`}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-gray-900 font-normal">
                {isLogistics
                  ? isPt
                    ? `Galpões e Condomínios em ${hub.namePt}`
                    : `Logistics Parks in ${hub.nameEn}`
                  : isPt
                    ? `Edifícios Corporativos em ${hub.namePt}`
                    : `Corporate Buildings in ${hub.nameEn}`}
              </h2>
            </div>
            <Link
              to={isLogistics ? '/alugar-galpao-logistico' : '/edificios'}
              className="text-xs font-semibold uppercase tracking-wider text-[#0a1d37] hover:text-[#c59b27] inline-flex items-center gap-1.5 transition-colors"
            >
              {isLogistics
                ? isPt
                  ? 'Ver catálogo completo de galpões'
                  : 'View full warehouse directory'
                : isPt
                  ? 'Ver todos os edifícios de SP'
                  : 'View all São Paulo buildings'}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {corridorBuildings.map((b) => {
              const cover = b.images[0];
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
                      {cover && (
                        <img
                          src={cover.src}
                          alt={isPt ? cover.altPt : cover.altEn}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover hover:scale-103 transition-transform duration-300"
                        />
                      )}
                    </Link>

                    <div className="p-6">
                      <div className="text-[11px] uppercase tracking-wider text-gray-500 font-medium mb-2">
                        {isPt ? b.regionPt : b.regionEn}
                      </div>

                      <h3 className="text-xl font-serif text-gray-900 mb-2 font-normal">
                        <Link
                          to={`/edificios/${b.slug}`}
                          className="hover:text-[#c59b27] transition-colors"
                        >
                          {b.name}
                        </Link>
                      </h3>

                      <p className="text-xs text-gray-600 font-light flex items-start gap-1.5 mb-3">
                        <MapPin className="w-3.5 h-3.5 text-[#c59b27] shrink-0 mt-0.5" />
                        <span>
                          {b.address} — {b.neighborhood}, {b.city}/{b.state}
                        </span>
                      </p>

                      <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed mb-4">
                        {isPt ? b.subtitlePt : b.subtitleEn}
                      </p>

                      <div className="pt-3 border-t border-gray-100 grid grid-cols-2 gap-3 text-xs tabular-nums">
                        <div>
                          <span className="text-gray-500 font-light block mb-0.5">
                            {isPt ? 'Área / Lajes:' : 'Area / Plates:'}
                          </span>
                          <span className="font-medium text-[#0a1d37]">
                            {isPt ? b.areaRangeSummaryPt : b.areaRangeSummaryEn}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-500 font-light block mb-0.5">
                            {isPt ? 'Padrão:' : 'Class:'}
                          </span>
                          <span className="font-medium text-[#0a1d37]">
                            {isPt
                              ? b.profileMetricValuePt || b.classificationPt
                              : b.profileMetricValueEn || b.classificationEn}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <Link
                      to={`/edificios/${b.slug}`}
                      className="w-full py-2.5 px-4 bg-[#f8fafc] border border-gray-200 hover:bg-[#0a1d37] hover:text-white hover:border-[#0a1d37] text-[#0a1d37] text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      {isPt ? 'Ver Ficha Técnica' : 'View Technical Profile'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Highlights & Tenant Rep Strategy */}
      <section className="py-16 md:py-20 bg-[#f8fafc] border-t border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-serif text-gray-900 mb-6 font-normal">
              {isPt ? hub.highlightsTitlePt : hub.highlightsTitleEn}
            </h2>
            <ul className="space-y-4">
              {(isPt ? hub.highlightsPt : hub.highlightsEn).map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-gray-700 font-light leading-relaxed">
                  <Check className="w-5 h-5 text-[#c59b27] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#0a1d37] text-white p-8">
            <span className="text-[11px] uppercase tracking-widest text-[#c59b27] font-semibold block mb-2">
              {isPt ? 'Estratégia Octis • Tenant Representation' : 'Octis Strategy • Tenant Representation'}
            </span>
            <h3 className="text-xl font-serif font-normal text-white mb-4">
              {isPt
                ? `Como negociar melhor em ${hub.namePt}`
                : `How to negotiate stronger terms in ${hub.nameEn}`}
            </h3>
            <p className="text-sm text-gray-300 font-light leading-relaxed mb-6">
              {isPt ? hub.negotiationNotePt : hub.negotiationNoteEn}
            </p>
            <div className="flex flex-col gap-3">
              <Link
                to="/contato"
                state={{ servico: 'tenant-representation' }}
                className="w-full py-3 px-5 bg-white text-[#0a1d37] hover:bg-gray-100 text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
              >
                {isPt ? 'Solicitar Pesquisa de Mercado Gratuita' : 'Request Market Benchmark'}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/servicos/renegociacao-de-contratos-de-aluguel"
                className="w-full py-3 px-5 border border-white/30 text-white hover:bg-white/10 text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
              >
                {isPt ? 'Já ocupa imóvel aqui? Renegocie o Aluguel' : 'Already an occupier here? Renegotiate Lease'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <h2 className="text-2xl sm:text-3xl font-serif text-gray-900 mb-8 font-normal">
            {isPt
              ? `Perguntas Frequentes — ${hub.namePt}`
              : `Frequently Asked Questions — ${hub.nameEn}`}
          </h2>
          <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
            {hub.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-base font-medium text-gray-900">
                      {isPt ? faq.questionPt : faq.questionEn}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#c59b27] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-gray-600 font-light leading-relaxed">
                      {isPt ? faq.answerPt : faq.answerEn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other Corridors Internal Linking */}
      <section className="py-14 bg-[#f8fafc] border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#0a1d37] font-semibold mb-5">
            {isLogistics ? (
              <Warehouse className="w-4 h-4 text-[#c59b27]" />
            ) : (
              <Building2 className="w-4 h-4 text-[#c59b27]" />
            )}
            {isLogistics
              ? isPt
                ? 'Explore outros polos logísticos'
                : 'Explore other logistics corridors'
              : isPt
                ? 'Compare outros corredores corporativos de São Paulo'
                : 'Compare other São Paulo office corridors'}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {siblingCorridors.map((c) => (
              <Link
                key={c.slug}
                to={`/${c.slug}`}
                className="p-5 bg-white border border-gray-200 hover:border-[#0a1d37] transition-colors flex items-center justify-between gap-3 group"
              >
                <span className="text-sm font-medium text-gray-900 group-hover:text-[#0a1d37]">
                  {isPt ? c.namePt : c.nameEn}
                </span>
                <ArrowRight className="w-4 h-4 text-[#c59b27] shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
