import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ChevronRight, ArrowRight, Clock, Calendar, Share2, CheckCircle2, BookOpen, PhoneCall } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations/content';
import { trackLeadEvent } from '../lib/analytics';

const articleSeoMeta: Record<
  string,
  { titlePt: string; titleEn: string; descPt: string; descEn: string }
> = {
  'quanto-custa-implantar-escritorio-corporativo-2027': {
    titlePt: 'Reforma de Escritório por m² em SP (Guia 2027) | Octis',
    titleEn: 'Office Renovation & Fit-Out Cost per sqm in SP (2027 Guide)',
    descPt:
      'Quanto custa reformar e implantar escritório corporativo em SP (100 m² a 1.000 m²): tabela de preço por m² de obra, mobiliário, TI e aluguel para 2027.',
    descEn:
      'Per-sqm pricing table for corporate office fit-out and renovation in São Paulo (100–1,000 sqm): civil works, furniture, IT, BOMA efficiency & 2027 benchmarks.',
  },
  'o-que-e-tenant-representation-guia-completo': {
    titlePt: 'O que é Tenant Representation? Como Funciona e Fases | Octis',
    titleEn: 'What Is Tenant Representation? How It Works & Phases | Octis',
    descPt:
      'Guia completo: entenda o que é Tenant Representation, como funciona a representação de ocupantes, quanto custa e as 4 fases até a assinatura da LOI.',
    descEn:
      'Complete guide to Tenant Representation: how exclusive occupier representation works, fee structure, and the 4 phases from brief to competitive LOIs.',
  },
  'aumento-abusivo-aluguel-comercial-escritorios-galpoes': {
    titlePt: 'Aumento Abusivo de Aluguel Comercial | Octis Real Estate',
    titleEn: 'Excessive Commercial Rent Hikes | Octis Real Estate',
    descPt: 'Saiba como identificar aumentos desproporcionais de aluguel em escritórios e galpões, contestar o IGP-M e usar laudos de mercado na negociação.',
    descEn: 'How to spot excessive landlord rent hikes in offices and warehouses, challenge IGP-M spikes, and use certified market appraisals in negotiations.',
  },
  'acao-revisional-de-aluguel-requisitos-e-prazos': {
    titlePt: 'Ação Revisional de Aluguel: Requisitos e Prazos | Octis',
    titleEn: 'Commercial Rent Review Lawsuit in Brazil (Art. 19) | Octis',
    descPt: 'Ação Revisional de Aluguel (Art. 19 da Lei do Inquilinato): requisitos, prazo de 3 anos, aluguel provisório e como negociar escritórios e galpões.',
    descEn: 'Commercial rent review lawsuit in Brazil (Ação Revisional, Art. 19): 3-year rule, requirements, provisional rent, and market comp negotiation.',
  },
  'direitos-do-locatario-renovacao-contrato-aluguel-comercial': {
    titlePt: 'Renovação Comercial: Artigo 51 e Prazos | Octis Real Estate',
    titleEn: 'Commercial Lease Renewal (Art. 51) | Octis Real Estate',
    descPt: 'Entenda o direito à renovação compulsória (Artigo 51 da Lei do Inquilinato), o prazo fatal de 1 ano a 6 meses antes do término e a proteção do ponto.',
    descEn: 'Understand compulsory commercial lease renewal under Article 51 of Brazilian Tenancy Law, the fatal 1-year to 6-month filing window, and rights.',
  },
  'cri-para-incorporadoras-e-loteamentos': {
    titlePt: 'CRI Imobiliário: Obras e Recebíveis | Octis Real Estate',
    titleEn: 'Real Estate CRI: Construction & Cash | Octis Real Estate',
    descPt: 'Veja como emitir CRI via securitizadoras para financiar obras e loteamentos ou gerar caixa antecipando aluguéis futuros de imóveis prontos.',
    descEn: 'Learn how CRIs via securitization firms finance ground-up construction and let owners of leased properties advance future rental cash flows.',
  },
  'como-funciona-sale-and-leaseback': {
    titlePt: 'Sale & Leaseback: Imóvel em Caixa | Octis Real Estate',
    titleEn: 'Sale & Leaseback in Brazil | Octis Real Estate',
    descPt: 'Saiba como vender prédios e galpões próprios e continuar no imóvel com contrato geralmente de 5 a 20 anos e opção de recompra definida.',
    descEn: 'How companies sell owned offices or warehouses and lease them back, typically for 5 to 20 years, with continuity and a buyback option.',
  },
  'desenvolvimento-imobiliario-residencial-comercial': {
    titlePt: 'Desenvolvimento e Incorporação Imobiliária no Brasil | Octis',
    titleEn: 'Real Estate Development & Land Swaps in Brazil | Octis',
    descPt: 'Como funciona a incorporação imobiliária no Brasil: estudo de massa, SPE, permuta física ou financeira, sócios investidores e CRI para obras.',
    descEn: 'How real estate development works in Brazil: zoning, massing studies, SPE ring-fencing, physical or financial land swaps, equity partners, and CRI debt.',
  },
  'venda-de-imoveis-comerciais-e-galpoes': {
    titlePt: 'Venda de Imóveis Comerciais e Galpões: Cap Rate | Octis',
    titleEn: 'Selling Commercial Assets & Warehouses: Cap Rate | Octis',
    descPt: 'Como calcular o Cap Rate na venda de galpões e imóveis comerciais, preparar a documentação para auditoria e negociar com fundos sob sigilo.',
    descEn: 'How to price leased warehouses and offices by Cap Rate, prepare legal due diligence documents, and negotiate directly with institutional buyers.',
  },
  'cri-versus-financiamento-bancario-tradicional': {
    titlePt: 'CRI Imobiliário vs. Financiamento Bancário | Octis',
    titleEn: 'CRI Real Estate Debt vs. Bank Construction Loans | Octis',
    descPt: 'Comparativo prático entre financiamento bancário à produção e emissão de CRI via securitizadora: custo efetivo, garantias, prazo e quando escolher cada um.',
    descEn: 'Direct comparison between bank construction loans and CRI debt issuance for Brazilian developers and subdivisions: all-in cost, collateral, and speed.',
  },
  'classes-de-imoveis-do-simples-ao-aaa': {
    titlePt: 'Classes de Imóveis: Edifício e Galpão Triple A (AAA) | Octis',
    titleEn: 'Commercial Real Estate Classes: Entry to Class AAA | Octis',
    descPt: 'Critérios técnicos que diferenciam edifícios corporativos e galpões Triple A (AAA), Classe A, Classe B e operacionais simples para ocupar ou investir.',
    descEn: 'Technical standards separating Class AAA, Class A, Class B, and standard offices and warehouses in Brazil, and how to pick the right tier.',
  },
};

// Balanced 4-regular topical graph: every article links to 4 related articles
// and receives 4 incoming links from sibling articles (zero orphan articles).
const RELATED_ARTICLES_MAP: Record<string, string[]> = {
  'quanto-custa-implantar-escritorio-corporativo-2027': [
    'o-que-e-tenant-representation-guia-completo',
    'classes-de-imoveis-do-simples-ao-aaa',
    'acao-revisional-de-aluguel-requisitos-e-prazos',
    'aumento-abusivo-aluguel-comercial-escritorios-galpoes',
  ],
  'o-que-e-tenant-representation-guia-completo': [
    'quanto-custa-implantar-escritorio-corporativo-2027',
    'acao-revisional-de-aluguel-requisitos-e-prazos',
    'direitos-do-locatario-renovacao-contrato-aluguel-comercial',
    'aumento-abusivo-aluguel-comercial-escritorios-galpoes',
  ],
  'aumento-abusivo-aluguel-comercial-escritorios-galpoes': [
    'acao-revisional-de-aluguel-requisitos-e-prazos',
    'direitos-do-locatario-renovacao-contrato-aluguel-comercial',
    'o-que-e-tenant-representation-guia-completo',
    'quanto-custa-implantar-escritorio-corporativo-2027',
  ],
  'acao-revisional-de-aluguel-requisitos-e-prazos': [
    'direitos-do-locatario-renovacao-contrato-aluguel-comercial',
    'aumento-abusivo-aluguel-comercial-escritorios-galpoes',
    'o-que-e-tenant-representation-guia-completo',
    'quanto-custa-implantar-escritorio-corporativo-2027',
  ],
  'direitos-do-locatario-renovacao-contrato-aluguel-comercial': [
    'acao-revisional-de-aluguel-requisitos-e-prazos',
    'aumento-abusivo-aluguel-comercial-escritorios-galpoes',
    'o-que-e-tenant-representation-guia-completo',
    'classes-de-imoveis-do-simples-ao-aaa',
  ],
  'cri-para-incorporadoras-e-loteamentos': [
    'cri-versus-financiamento-bancario-tradicional',
    'desenvolvimento-imobiliario-residencial-comercial',
    'como-funciona-sale-and-leaseback',
    'venda-de-imoveis-comerciais-e-galpoes',
  ],
  'cri-versus-financiamento-bancario-tradicional': [
    'cri-para-incorporadoras-e-loteamentos',
    'desenvolvimento-imobiliario-residencial-comercial',
    'como-funciona-sale-and-leaseback',
    'venda-de-imoveis-comerciais-e-galpoes',
  ],
  'como-funciona-sale-and-leaseback': [
    'venda-de-imoveis-comerciais-e-galpoes',
    'cri-para-incorporadoras-e-loteamentos',
    'cri-versus-financiamento-bancario-tradicional',
    'desenvolvimento-imobiliario-residencial-comercial',
  ],
  'desenvolvimento-imobiliario-residencial-comercial': [
    'cri-para-incorporadoras-e-loteamentos',
    'cri-versus-financiamento-bancario-tradicional',
    'classes-de-imoveis-do-simples-ao-aaa',
    'como-funciona-sale-and-leaseback',
  ],
  'venda-de-imoveis-comerciais-e-galpoes': [
    'como-funciona-sale-and-leaseback',
    'classes-de-imoveis-do-simples-ao-aaa',
    'desenvolvimento-imobiliario-residencial-comercial',
    'cri-para-incorporadoras-e-loteamentos',
  ],
  'classes-de-imoveis-do-simples-ao-aaa': [
    'quanto-custa-implantar-escritorio-corporativo-2027',
    'direitos-do-locatario-renovacao-contrato-aluguel-comercial',
    'cri-versus-financiamento-bancario-tradicional',
    'venda-de-imoveis-comerciais-e-galpoes',
  ],
};

const RECENTLY_UPDATED_ARTICLES = new Set([
  'acao-revisional-de-aluguel-requisitos-e-prazos',
  'desenvolvimento-imobiliario-residencial-comercial',
  'venda-de-imoveis-comerciais-e-galpoes',
  'cri-versus-financiamento-bancario-tradicional',
  'classes-de-imoveis-do-simples-ao-aaa',
]);

export function ArticleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { language } = useLanguage();
  const t = translations[language].blog;
  const [copied, setCopied] = React.useState(false);

  const article = t.articles.find((a) => a.id === id);

  if (!article) {
    // If it's an old legacy blog URL like 'bim-aprofundando-o-conceito', redirect to the main Reddit & Articles hub
    return <Navigate to="/reddit" replace />;
  }

  const mappedIds = RELATED_ARTICLES_MAP[article.id] ?? [];
  const mappedArticles = mappedIds
    .map((relId) => t.articles.find((a) => a.id === relId))
    .filter((a): a is (typeof t.articles)[number] => Boolean(a && a.id !== article.id));
  const relatedArticles =
    mappedArticles.length >= 4
      ? mappedArticles.slice(0, 4)
      : [
          ...mappedArticles,
          ...t.articles.filter(
            (a) => a.id !== article.id && !mappedArticles.some((m) => m.id === a.id)
          ),
        ].slice(0, 4);
  const seoMeta = articleSeoMeta[article.id];
  const fallbackTitle = `${article.title.slice(0, 42).trim()} | Octis Real Estate`;
  const fallbackDesc =
    article.summary.length > 155 ? `${article.summary.slice(0, 152).trim()}...` : article.summary;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    }
  };

  const tenantRepWhatsappUrl = `https://wa.me/5511995418189?text=${encodeURIComponent(
    language === 'en'
      ? 'Hello, I read the Tenant Representation guide on Octis and would like to discuss office or warehouse leasing advisory.'
      : 'Olá, li o guia de Tenant Representation no site da Octis e quero conversar sobre assessoria para locação de escritório ou galpão.'
  )}`;

  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: seoMeta ? (language === 'en' ? seoMeta.descEn : seoMeta.descPt) : fallbackDesc,
    url: `https://octis.com.br/reddit/${article.id}`,
    datePublished:
      article.id === 'quanto-custa-implantar-escritorio-corporativo-2027'
        ? '2026-11-27'
        : '2026-03-25',
    dateModified:
      article.id === 'quanto-custa-implantar-escritorio-corporativo-2027'
        ? '2026-11-27'
        : RECENTLY_UPDATED_ARTICLES.has(article.id)
          ? '2026-12-23'
          : '2026-10-07',
    inLanguage: language === 'pt' ? 'pt-BR' : 'en-US',
    author: {
      '@type': 'Organization',
      name: 'Octis Real Estate',
      url: 'https://octis.com.br',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Octis Real Estate',
      url: 'https://octis.com.br',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://octis.com.br/reddit/${article.id}`,
    },
  };

  return (
    <div className="pt-20 min-h-screen bg-white text-gray-900">
      <SEOHead
        titlePt={seoMeta?.titlePt ?? fallbackTitle}
        titleEn={seoMeta?.titleEn ?? fallbackTitle}
        descriptionPt={seoMeta?.descPt ?? fallbackDesc}
        descriptionEn={seoMeta?.descEn ?? fallbackDesc}
        path={`/reddit/${article.id}`}
        schemaJson={schemaJson}
        ogType="article"
      />

      {/* Header & Breadcrumbs */}
      <section className="py-12 md:py-16 bg-[#f8fafc] border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 mb-6 uppercase tracking-wider flex-wrap">
            <Link to="/" className="hover:text-[#0a1d37] transition-colors">
              {language === 'en' ? 'Home' : 'Início'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <Link to="/reddit" className="hover:text-[#0a1d37] transition-colors">
              {language === 'en' ? 'Articles & Reddit' : 'Artigos & Reddit'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[#0a1d37] font-semibold truncate max-w-xs md:max-w-md">
              {article.category}
            </span>
          </nav>

          {/* Meta & Category */}
          <div className="flex items-center gap-3 text-xs text-gray-600 mb-4 flex-wrap">
            <span className="px-2.5 py-1 bg-white border border-gray-200 text-[#0a1d37] font-semibold uppercase tracking-wider text-[11px]">
              {article.category}
            </span>
            <span>·</span>
            <span className="flex items-center gap-1 font-light">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              {article.readTime} {t.readTimeLabel}
            </span>
            <span>·</span>
            <span className="flex items-center gap-1 font-light">
              <Calendar className="w-3.5 h-3.5 text-gray-400" />
              {article.date}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mb-6 leading-tight font-normal">
            {article.title}
          </h1>

          {/* Summary Lead */}
          <p className="text-base sm:text-lg text-gray-700 font-light leading-relaxed mb-6">
            {article.summary}
          </p>

          {article.id === 'o-que-e-tenant-representation-guia-completo' && (
            <div className="bg-white border border-gray-200 border-l-4 border-l-[#0a1d37] p-4 sm:p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-gray-700 font-light leading-relaxed max-w-xl">
                {language === 'en'
                  ? 'Leasing or renegotiating an office or warehouse in Brazil? Speak with our exclusive occupier advisory desk.'
                  : 'Vai alugar ou renegociar escritório ou galpão? Fale com nossa mesa exclusiva de representação ao ocupante.'}
              </p>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Link
                  to="/servicos/tenant-representation"
                  className="px-4 py-2.5 bg-[#0a1d37] text-white hover:bg-[#122b4f] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  {language === 'en' ? 'Hire Tenant Rep' : 'Contratar Tenant Rep'}{' '}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={tenantRepWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackLeadEvent({
                      method: 'whatsapp',
                      pagePath: '/reddit/o-que-e-tenant-representation-guia-completo',
                      mandateType: 'Tenant Representation',
                      linkUrl: tenantRepWhatsappUrl,
                    })
                  }
                  className="px-4 py-2.5 bg-white border border-gray-300 text-[#0a1d37] hover:border-[#0a1d37] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#c59b27]" />
                  {language === 'en' ? 'WhatsApp' : 'WhatsApp'}
                </a>
              </div>
            </div>
          )}

          {/* Share Action */}
          <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
            <button
              onClick={handleShare}
              type="button"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0a1d37] hover:text-[#c59b27] transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              {copied ? t.copiedText : t.shareBtn}
            </button>
            {copied && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
          </div>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          
          {/* Key Takeaways Callout Box */}
          <div className="bg-[#f8fafc] border border-gray-200 p-6 md:p-8 mb-12">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#0a1d37] mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-[#c59b27]" />
              {t.takeawaysTitle}
            </h2>
            <ul className="space-y-2.5">
              {article.takeaways.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700 font-light leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c59b27] shrink-0 mt-2" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Intro Paragraph */}
          <div className="text-base sm:text-lg text-gray-800 font-light leading-relaxed mb-10 pb-8 border-b border-gray-100">
            {article.content.intro}
          </div>

          {/* Structured Content Sections */}
          <div className="space-y-10 mb-12">
            {article.content.sections.map((section, sIdx) => (
              <React.Fragment key={sIdx}>
                <section className="space-y-4">
                  <h2 className="text-2xl font-serif text-gray-900 font-normal">
                    {section.heading}
                  </h2>
                  <div className="space-y-3.5">
                    {section.paragraphs.map((para, pIdx) => (
                      <p key={pIdx} className="text-sm sm:text-base text-gray-700 font-light leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>
                </section>

                {/* Contextual Simulator & Tenant Representation Banner between Point 1 and Point 2 */}
                {article.id === 'quanto-custa-implantar-escritorio-corporativo-2027' && sIdx === 0 && (
                  <div className="bg-[#f8fafc] border border-gray-200 border-l-4 border-l-[#0a1d37] p-6 md:p-7 flex flex-col gap-5">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                      <div className="max-w-2xl">
                        <span className="text-[11px] uppercase tracking-widest font-semibold text-[#c59b27] block mb-1.5">
                          {language === 'en'
                            ? 'Interactive Tool • São Paulo'
                            : 'Ferramenta Gratuita • Simulação em 1 Minuto'}
                        </span>
                        <h3 className="text-lg font-serif text-gray-900 font-normal mb-1.5">
                          {language === 'en'
                            ? 'Run Your 2027 Office Budget in Our Cost Calculator'
                            : 'Simule o Cenário da Sua Empresa na Calculadora de Custo de Escritório'}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                          {language === 'en'
                            ? 'Adjust headcount, hybrid ratio, BOMA efficiency, building class, submarket, fit-out standard, and rent-free months to estimate your 5-year TCO.'
                            : 'Ajuste headcount, fator híbrido, eficiência BOMA, padrão do prédio, bairro de São Paulo, padrão de obra e meses de carência para estimar CapEx, OpEx e TCO em 5 anos.'}
                        </p>
                      </div>
                      <Link
                        to="/simulador-escritorio"
                        className="px-5 py-3 bg-[#0a1d37] text-white hover:bg-[#122b4f] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                      >
                        {language === 'en'
                          ? 'Open Office Cost Simulator'
                          : 'Abrir Simulador de Escritório'}{' '}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                    <div className="pt-4 border-t border-gray-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-600 font-light">
                      <Link
                        to="/servicos/tenant-representation"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en'
                          ? 'Tenant Representation (Exclusive Occupier Advisory)'
                          : 'Consultoria de Tenant Representation'}
                      </Link>
                      <span aria-hidden="true">·</span>
                      <Link
                        to="/alugar-escritorio-sao-paulo"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en'
                          ? 'Rent Corporate Office in São Paulo'
                          : 'Alugar Escritório em São Paulo'}
                      </Link>
                      <span aria-hidden="true">·</span>
                      <Link
                        to="/servicos/renegociacao-de-contratos-de-aluguel"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en'
                          ? 'Commercial Lease Renegotiation'
                          : 'Renegociação de Contrato de Aluguel'}
                      </Link>
                    </div>
                  </div>
                )}
                {/* Contextual Tenant Representation Advisory Banner between Section 1 and Section 2 */}
                {article.id === 'o-que-e-tenant-representation-guia-completo' && sIdx === 0 && (
                  <div className="bg-[#f8fafc] border border-gray-200 border-l-4 border-l-[#0a1d37] p-6 md:p-7 flex flex-col gap-5">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                      <div className="max-w-2xl">
                        <span className="text-[11px] uppercase tracking-widest font-semibold text-[#c59b27] block mb-1.5">
                          {language === 'en'
                            ? 'Exclusive Occupier Advisory • São Paulo & Brazil'
                            : 'Assessoria Exclusiva ao Ocupante • SP e Brasil'}
                        </span>
                        <h3 className="text-lg font-serif text-gray-900 font-normal mb-1.5">
                          {language === 'en'
                            ? 'Looking to Hire a Tenant Representation Desk?'
                            : 'Precisa Contratar uma Consultoria de Tenant Representation?'}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                          {language === 'en'
                            ? 'Explore our conflict-free occupier representation service for corporate offices and logistics warehouses, including complimentary test-fit, TCO modeling, and LOI negotiation.'
                            : 'Conheça nossa consultoria de representação de ocupantes sem conflito de interesses para escritórios e galpões: test-fit gratuito, TCO em 5 anos e negociação via LOI.'}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <Link
                          to="/servicos/tenant-representation"
                          className="px-5 py-3 bg-[#0a1d37] text-white hover:bg-[#122b4f] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                        >
                          {language === 'en'
                            ? 'Tenant Representation Service'
                            : 'Consultoria de Tenant Representation'}{' '}
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        <a
                          href={tenantRepWhatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackLeadEvent({
                              method: 'whatsapp',
                              pagePath: '/reddit/o-que-e-tenant-representation-guia-completo',
                              mandateType: 'Tenant Representation',
                              linkUrl: tenantRepWhatsappUrl,
                            })
                          }
                          className="px-4 py-3 bg-white border border-gray-300 text-[#0a1d37] hover:border-[#0a1d37] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                        >
                          <PhoneCall className="w-3.5 h-3.5 text-[#c59b27]" />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-gray-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-600 font-light">
                      <Link
                        to="/alugar-escritorio-sao-paulo"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en'
                          ? 'Rent Corporate Office in São Paulo'
                          : 'Alugar Escritório em São Paulo'}
                      </Link>
                      <span aria-hidden="true">·</span>
                      <Link
                        to="/alugar-galpao-logistico"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en'
                          ? 'Rent Logistics Warehouse'
                          : 'Alugar Galpão Logístico'}
                      </Link>
                      <span aria-hidden="true">·</span>
                      <Link
                        to="/simulador-escritorio"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en'
                          ? 'São Paulo Office Cost Simulator'
                          : 'Simulador de Custo de Escritório SP'}
                      </Link>
                    </div>
                  </div>
                )}
                {/* Contextual Sale & Leaseback Advisory Banner between Section 1 and Section 2 */}
                {article.id === 'como-funciona-sale-and-leaseback' && sIdx === 0 && (
                  <div className="bg-[#f8fafc] border border-gray-200 border-l-4 border-l-[#0a1d37] p-6 md:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                    <div className="max-w-2xl">
                      <span className="text-[11px] uppercase tracking-widest font-semibold text-[#c59b27] block mb-1.5">
                        {language === 'en'
                          ? 'Preliminary Property Review'
                          : 'Análise Preliminar em Sigilo'}
                      </span>
                      <h3 className="text-lg font-serif text-gray-900 font-normal mb-1.5">
                        {language === 'en'
                          ? 'Evaluating a Sale & Leaseback for Your Company?'
                          : 'Avaliando a venda do imóvel com locação de volta?'}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                        {language === 'en' ? (
                          <>
                            Check eligible assets, bank-loan comparison, risks, and submit your building on our{' '}
                            <Link
                              to="/servicos/sale-and-leaseback"
                              className="text-[#0a1d37] font-medium underline underline-offset-4 hover:text-[#c59b27] transition-colors"
                            >
                              real estate Sale &amp; Leaseback page
                            </Link>
                            .
                          </>
                        ) : (
                          <>
                            Veja ativos aceitos, critérios de avaliação, comparativo com financiamento e peça uma análise inicial na página de{' '}
                            <Link
                              to="/servicos/sale-and-leaseback"
                              className="text-[#0a1d37] font-medium underline underline-offset-4 hover:text-[#c59b27] transition-colors"
                            >
                              venda do imóvel com locação de volta (Sale &amp; Leaseback)
                            </Link>
                            .
                          </>
                        )}
                      </p>
                    </div>
                    <Link
                      to="/servicos/sale-and-leaseback"
                      className="px-5 py-3 bg-[#0a1d37] text-white hover:bg-[#122b4f] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                    >
                      {language === 'en'
                        ? 'Request Preliminary Review'
                        : 'Análise Preliminar de SLB'}{' '}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}
                {/* Contextual Lease Renegotiation Banner between Section 1 and Section 2 */}
                {article.id === 'acao-revisional-de-aluguel-requisitos-e-prazos' && sIdx === 0 && (
                  <div className="bg-[#f8fafc] border border-gray-200 border-l-4 border-l-[#0a1d37] p-6 md:p-7 flex flex-col gap-5">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                      <div className="max-w-2xl">
                        <span className="text-[11px] uppercase tracking-widest font-semibold text-[#c59b27] block mb-1.5">
                          {language === 'en'
                            ? 'Commercial Lease Renegotiation • Offices & Warehouses'
                            : 'Renegociação Comercial • Escritórios e Galpões'}
                        </span>
                        <h3 className="text-lg font-serif text-gray-900 font-normal mb-1.5">
                          {language === 'en'
                            ? 'Facing a Steep Rent Hike or Considering a Rent Review?'
                            : 'Recebeu Pedido de Aumento ou Avalia Revisão do Aluguel?'}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                          {language === 'en'
                            ? 'Before heading into litigation, Octis benchmarks real closed lease comps in your submarket, models stay-vs-move costs, and leads direct commercial negotiations with the landlord.'
                            : 'Antes de judicializar uma revisional, a Octis levanta contratos efetivamente fechados na região, compara o custo de ficar ou mudar e conduz a negociação direta com o proprietário.'}
                        </p>
                      </div>
                      <Link
                        to="/servicos/renegociacao-de-contratos-de-aluguel"
                        className="px-5 py-3 bg-[#0a1d37] text-white hover:bg-[#122b4f] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                      >
                        {language === 'en'
                          ? 'Lease Renegotiation Service'
                          : 'Renegociação de Aluguel'}{' '}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                    <div className="pt-4 border-t border-gray-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-600 font-light">
                      <Link
                        to="/reddit/direitos-do-locatario-renovacao-contrato-aluguel-comercial"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en'
                          ? 'Compulsory Lease Renewal (Art. 51)'
                          : 'Ação Renovatória (Art. 51 e Prazo Decadencial)'}
                      </Link>
                      <span aria-hidden="true">·</span>
                      <Link
                        to="/servicos/tenant-representation"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en'
                          ? 'Tenant Representation (Relocation Options)'
                          : 'Tenant Representation (Alternativas de Mudança)'}
                      </Link>
                      <span aria-hidden="true">·</span>
                      <Link
                        to="/simulador-escritorio"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en'
                          ? 'São Paulo Office Cost Simulator'
                          : 'Simulador de Custo de Escritório SP'}
                      </Link>
                    </div>
                  </div>
                )}
                {/* Contextual Development, Land Swaps & Funding Banner */}
                {article.id === 'desenvolvimento-imobiliario-residencial-comercial' && sIdx === 0 && (
                  <div className="bg-[#f8fafc] border border-gray-200 border-l-4 border-l-[#0a1d37] p-6 md:p-7 flex flex-col gap-5">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                      <div className="max-w-2xl">
                        <span className="text-[11px] uppercase tracking-widest font-semibold text-[#c59b27] block mb-1.5">
                          {language === 'en'
                            ? 'Equity Partners, Swaps & Land Origination'
                            : 'Sócios Investidores, Permutas e Terrenos'}
                        </span>
                        <h3 className="text-lg font-serif text-gray-900 font-normal mb-1.5">
                          {language === 'en'
                            ? 'Structuring a Development Project or Land Swap?'
                            : 'Estruturando uma Incorporação ou Permuta de Terreno?'}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                          {language === 'en'
                            ? 'Octis connects landowners and developers with equity partners, construction CRI funding, and Built to Suit investors.'
                            : 'A Octis conecta donos de terrenos e incorporadoras a sócios investidores, captação via CRI para obra e investidores de Built to Suit.'}
                        </p>
                      </div>
                      <Link
                        to="/servicos/socios-investidores-e-parcerias"
                        className="px-5 py-3 bg-[#0a1d37] text-white hover:bg-[#122b4f] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                      >
                        {language === 'en'
                          ? 'Equity & Land Swaps'
                          : 'Sócios e Permutas'}{' '}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                    <div className="pt-4 border-t border-gray-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-600 font-light">
                      <Link
                        to="/vender-terreno-para-construtora"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en'
                          ? 'Sell Land to Developers'
                          : 'Vender Terreno para Construtora'}
                      </Link>
                      <span aria-hidden="true">·</span>
                      <Link
                        to="/servicos/funding-imobiliario-antecipacao-recebiveis-cri"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en'
                          ? 'CRI Real Estate Funding'
                          : 'Emissão de CRI para Obras'}
                      </Link>
                      <span aria-hidden="true">·</span>
                      <Link
                        to="/servicos/built-to-suit"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        Built to Suit (BTS)
                      </Link>
                    </div>
                  </div>
                )}
                {/* Contextual Commercial Property & Warehouse Sales Banner */}
                {article.id === 'venda-de-imoveis-comerciais-e-galpoes' && sIdx === 0 && (
                  <div className="bg-[#f8fafc] border border-gray-200 border-l-4 border-l-[#0a1d37] p-6 md:p-7 flex flex-col gap-5">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                      <div className="max-w-2xl">
                        <span className="text-[11px] uppercase tracking-widest font-semibold text-[#c59b27] block mb-1.5">
                          {language === 'en'
                            ? 'Confidential Asset Dispositions • Brazil'
                            : 'Compra e Venda Institucional • Sigilo'}
                        </span>
                        <h3 className="text-lg font-serif text-gray-900 font-normal mb-1.5">
                          {language === 'en'
                            ? 'Want to Price and Sell a Commercial Building or Warehouse?'
                            : 'Quer Avaliar e Vender um Galpão ou Imóvel Comercial?'}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                          {language === 'en'
                            ? 'We benchmark Cap Rates from real closed transactions and present your asset under NDA directly to funds and family offices.'
                            : 'Calculamos o preço com base em Cap Rates de transações reais e apresentamos o imóvel sob sigilo direto a fundos e family offices.'}
                        </p>
                      </div>
                      <Link
                        to="/servicos/compra-e-venda-de-imoveis"
                        className="px-5 py-3 bg-[#0a1d37] text-white hover:bg-[#122b4f] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                      >
                        {language === 'en'
                          ? 'Commercial Sales Advisory'
                          : 'Compra e Venda de Imóveis'}{' '}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                    <div className="pt-4 border-t border-gray-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-600 font-light">
                      <Link
                        to="/servicos/sale-and-leaseback"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en'
                          ? 'Corporate Sale & Leaseback'
                          : 'Sale & Leaseback Imobiliário'}
                      </Link>
                      <span aria-hidden="true">·</span>
                      <Link
                        to="/alugar-galpao-logistico"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en'
                          ? 'Logistics Warehouses in Brazil'
                          : 'Galpões Logísticos no Brasil'}
                      </Link>
                      <span aria-hidden="true">·</span>
                      <Link
                        to="/edificios"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en'
                          ? 'Corporate Buildings & Parks Directory'
                          : 'Diretório de Edifícios e Galpões'}
                      </Link>
                      <span aria-hidden="true">·</span>
                      <Link
                        to="/vender-terreno-para-construtora"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en'
                          ? 'Sell Land or House to Developers'
                          : 'Vender Terreno para Construtora'}
                      </Link>
                    </div>
                  </div>
                )}
                {/* Contextual CRI Funding Banner */}
                {(article.id === 'cri-versus-financiamento-bancario-tradicional' ||
                  article.id === 'cri-para-incorporadoras-e-loteamentos') &&
                  sIdx === 0 && (
                    <div className="bg-[#f8fafc] border border-gray-200 border-l-4 border-l-[#0a1d37] p-6 md:p-7 flex flex-col gap-5">
                      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                        <div className="max-w-2xl">
                          <span className="text-[11px] uppercase tracking-widest font-semibold text-[#c59b27] block mb-1.5">
                            {language === 'en'
                              ? 'Real Estate Capital Markets • CRI'
                              : 'Mercado de Capitais Imobiliário • CRI'}
                          </span>
                          <h3 className="text-lg font-serif text-gray-900 font-normal mb-1.5">
                            {language === 'en'
                              ? 'Comparing CRI Issuance Against Bank Debt?'
                              : 'Avaliando Emissão de CRI para Obra ou Recebíveis?'}
                          </h3>
                          <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                            {language === 'en'
                              ? 'Octis quotes multiple securitization firms and real estate credit funds to structure construction funding or rent receivables advances.'
                              : 'A Octis cota diferentes securitizadoras e fundos de crédito para estruturar CRI de obra, loteamento ou antecipação de aluguéis.'}
                          </p>
                        </div>
                        <Link
                          to="/servicos/funding-imobiliario-antecipacao-recebiveis-cri"
                          className="px-5 py-3 bg-[#0a1d37] text-white hover:bg-[#122b4f] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                        >
                          {language === 'en' ? 'CRI Funding Advisory' : 'Funding via CRI'}{' '}
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                      <div className="pt-4 border-t border-gray-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-600 font-light">
                        <Link
                          to={
                            article.id === 'cri-versus-financiamento-bancario-tradicional'
                              ? '/reddit/cri-para-incorporadoras-e-loteamentos'
                              : '/reddit/cri-versus-financiamento-bancario-tradicional'
                          }
                          className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                        >
                          {article.id === 'cri-versus-financiamento-bancario-tradicional'
                            ? language === 'en'
                              ? 'Guide: What Is Real Estate CRI Debt'
                              : 'Guia: O que é CRI Imobiliário'
                            : language === 'en'
                              ? 'CRI Debt vs. Bank Construction Loans'
                              : 'CRI vs. Financiamento Bancário'}
                        </Link>
                        <span aria-hidden="true">·</span>
                        <Link
                          to="/servicos/socios-investidores-e-parcerias"
                          className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                        >
                          {language === 'en'
                            ? 'Equity Partners & Land Swaps'
                            : 'Sócios Investidores e Permutas'}
                        </Link>
                        <span aria-hidden="true">·</span>
                        <Link
                          to="/servicos/sale-and-leaseback"
                          className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                        >
                          {language === 'en'
                            ? 'Corporate Sale & Leaseback'
                            : 'Sale & Leaseback Imobiliário'}
                        </Link>
                      </div>
                    </div>
                  )}
                {/* Contextual Asset Classes & Directory Banner */}
                {article.id === 'classes-de-imoveis-do-simples-ao-aaa' && sIdx === 0 && (
                  <div className="bg-[#f8fafc] border border-gray-200 border-l-4 border-l-[#0a1d37] p-6 md:p-7 flex flex-col gap-5">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                      <div className="max-w-2xl">
                        <span className="text-[11px] uppercase tracking-widest font-semibold text-[#c59b27] block mb-1.5">
                          {language === 'en'
                            ? 'Mapped Offices & Logistics Parks • Brazil'
                            : 'Portfólio Mapeado • Escritórios e Galpões'}
                        </span>
                        <h3 className="text-lg font-serif text-gray-900 font-normal mb-1.5">
                          {language === 'en'
                            ? 'Compare Real Class AAA, A, and B Buildings Side by Side'
                            : 'Compare Fichas Técnicas de Prédios e Galpões AAA, A e B'}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                          {language === 'en'
                            ? 'Browse floorplate areas, ceiling heights, floor loads, LEED ratings, and corridor benchmarks across São Paulo and Brazil.'
                            : 'Consulte metragens de laje, pé-direito, piso industrial, certificação LEED e valores de referência nos principais polos corporativos e logísticos.'}
                        </p>
                      </div>
                      <Link
                        to="/edificios"
                        className="px-5 py-3 bg-[#0a1d37] text-white hover:bg-[#122b4f] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                      >
                        {language === 'en'
                          ? 'Browse Buildings Directory'
                          : 'Ver Diretório de Imóveis'}{' '}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                    <div className="pt-4 border-t border-gray-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-600 font-light">
                      <Link
                        to="/alugar-escritorio-sao-paulo"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en'
                          ? 'Rent Corporate Office in São Paulo'
                          : 'Alugar Escritório em São Paulo'}
                      </Link>
                      <span aria-hidden="true">·</span>
                      <Link
                        to="/alugar-galpao-logistico"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en'
                          ? 'Rent Logistics Warehouse'
                          : 'Alugar Galpão Logístico'}
                      </Link>
                      <span aria-hidden="true">·</span>
                      <Link
                        to="/imoveis"
                        className="text-[#0a1d37] font-medium hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en'
                          ? 'Commercial Properties Overview'
                          : 'Imóveis Comerciais e Corporativos'}
                      </Link>
                    </div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Contextual Service Link Banner */}
          {(article.id === 'como-funciona-sale-and-leaseback' ||
            article.id === 'venda-de-imoveis-comerciais-e-galpoes' ||
            article.id === 'cri-para-incorporadoras-e-loteamentos' ||
            article.id === 'cri-versus-financiamento-bancario-tradicional') && (
            <div className="bg-[#f8fafc] border border-gray-200 border-l-4 border-l-[#0a1d37] p-6 md:p-7 my-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
              <div className="max-w-2xl">
                <span className="text-[11px] uppercase tracking-widest font-semibold text-[#c59b27] block mb-1.5">
                  {article.id === 'como-funciona-sale-and-leaseback'
                    ? language === 'en'
                      ? 'Dedicated Advisory Service'
                      : 'Serviço Especializado Octis'
                    : language === 'en'
                    ? 'Alternative Capital Release Path'
                    : 'Alternativa de Liquidez com Imóvel Próprio'}
                </span>
                <h3 className="text-lg font-serif text-gray-900 font-normal mb-1.5">
                  {article.id === 'como-funciona-sale-and-leaseback'
                    ? language === 'en'
                      ? 'Evaluate a Sale & Leaseback for Your Owned Facility'
                      : 'Avalie o Sale & Leaseback para o imóvel próprio da sua empresa'
                    : language === 'en'
                    ? 'Own an Occupied Office, Plant, or Logistics Warehouse?'
                    : 'Sua empresa ocupa um escritório, fábrica ou galpão próprio?'}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                  {article.id === 'como-funciona-sale-and-leaseback' ? (
                    language === 'en' ? (
                      <>
                        Review eligible asset profiles, financing comparison, risks, and submit details for{' '}
                        <Link
                          to="/servicos/sale-and-leaseback"
                          className="text-[#0a1d37] font-medium underline underline-offset-4 hover:text-[#c59b27] transition-colors"
                        >
                          selling your property and leasing it back
                        </Link>
                        .
                      </>
                    ) : (
                      <>
                        Confira ativos elegíveis, comparativo com financiamento, riscos e os dados usados na análise preliminar da{' '}
                        <Link
                          to="/servicos/sale-and-leaseback"
                          className="text-[#0a1d37] font-medium underline underline-offset-4 hover:text-[#c59b27] transition-colors"
                        >
                          venda do imóvel com locação de volta
                        </Link>
                        .
                      </>
                    )
                  ) : language === 'en' ? (
                    <>
                      Alongside CRI funding or outright divestment,{' '}
                      <Link
                        to="/servicos/sale-and-leaseback"
                        className="text-[#0a1d37] font-medium underline underline-offset-4 hover:text-[#c59b27] transition-colors"
                      >
                        selling the property with a leaseback
                      </Link>{' '}
                      can unlock up to 100% of market value while operations stay in place.
                    </>
                  ) : (
                    <>
                      Além da emissão de CRI ou da venda comum, a{' '}
                      <Link
                        to="/servicos/sale-and-leaseback"
                        className="text-[#0a1d37] font-medium underline underline-offset-4 hover:text-[#c59b27] transition-colors"
                      >
                        venda do imóvel com locação de volta
                      </Link>{' '}
                      pode liberar caixa sem tirar a empresa do endereço atual.
                    </>
                  )}
                </p>
              </div>
              <Link
                to="/servicos/sale-and-leaseback"
                className="px-5 py-3 bg-[#0a1d37] text-white hover:bg-[#122b4f] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                {language === 'en'
                  ? 'Sale & Leaseback Review'
                  : 'Sale & Leaseback Imobiliário'}{' '}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}

          {/* Conclusion & CTA */}
          <div className="bg-[#0a1d37] text-white p-8 md:p-10 text-center my-12">
            <h3 className="text-2xl font-serif font-normal mb-3 text-white">
              {t.ctaBoxTitle}
            </h3>
            <p className="text-sm font-light text-gray-300 max-w-xl mx-auto mb-6 leading-relaxed">
              {article.content.conclusion}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/contato"
                state={
                  article.id === 'como-funciona-sale-and-leaseback'
                    ? { servico: 'sale-and-leaseback' }
                    : article.id === 'o-que-e-tenant-representation-guia-completo'
                    ? { servico: 'tenant-representation' }
                    : article.id === 'acao-revisional-de-aluguel-requisitos-e-prazos'
                    ? { servico: 'renegociacao-de-contratos-de-aluguel' }
                    : article.id === 'desenvolvimento-imobiliario-residencial-comercial'
                    ? { servico: 'socios-investidores-e-parcerias' }
                    : article.id === 'venda-de-imoveis-comerciais-e-galpoes'
                    ? { servico: 'compra-e-venda-de-imoveis' }
                    : article.id === 'cri-versus-financiamento-bancario-tradicional' ||
                      article.id === 'cri-para-incorporadoras-e-loteamentos'
                    ? { servico: 'funding-imobiliario-antecipacao-recebiveis-cri' }
                    : undefined
                }
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#0a1d37] hover:bg-gray-100 font-semibold text-xs uppercase tracking-wider transition-colors"
              >
                {t.ctaBoxBtn} <ArrowRight className="w-4 h-4" />
              </Link>
              {article.id === 'como-funciona-sale-and-leaseback' ? (
                <Link
                  to="/servicos/sale-and-leaseback"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border border-white/40 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-wider transition-colors"
                >
                  {language === 'en'
                    ? 'Sale & Leaseback Checklist & Terms'
                    : 'Ver Requisitos de Sale & Leaseback'}
                </Link>
              ) : article.id === 'venda-de-imoveis-comerciais-e-galpoes' ? (
                <Link
                  to="/servicos/compra-e-venda-de-imoveis"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border border-white/40 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-wider transition-colors"
                >
                  {language === 'en'
                    ? 'Commercial Property Sales Service'
                    : 'Serviço de Compra e Venda'}
                </Link>
              ) : article.id === 'desenvolvimento-imobiliario-residencial-comercial' ? (
                <Link
                  to="/servicos/socios-investidores-e-parcerias"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border border-white/40 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-wider transition-colors"
                >
                  {language === 'en'
                    ? 'Equity Partners & Land Swaps'
                    : 'Sócios Investidores e Permutas'}
                </Link>
              ) : article.id === 'cri-versus-financiamento-bancario-tradicional' ||
                article.id === 'cri-para-incorporadoras-e-loteamentos' ? (
                <Link
                  to="/servicos/funding-imobiliario-antecipacao-recebiveis-cri"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border border-white/40 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-wider transition-colors"
                >
                  {language === 'en'
                    ? 'CRI Funding & Receivables Service'
                    : 'Emissão de CRI e Recebíveis'}
                </Link>
              ) : article.id === 'classes-de-imoveis-do-simples-ao-aaa' ? (
                <Link
                  to="/edificios"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border border-white/40 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-wider transition-colors"
                >
                  {language === 'en'
                    ? 'Browse Corporate & Logistics Directory'
                    : 'Ver Diretório de Edifícios e Galpões'}
                </Link>
              ) : article.id === 'o-que-e-tenant-representation-guia-completo' ? (
                <Link
                  to="/servicos/tenant-representation"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border border-white/40 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-wider transition-colors"
                >
                  {language === 'en'
                    ? 'Hire Tenant Representation Advisory'
                    : 'Consultoria de Tenant Representation'}
                </Link>
              ) : article.id === 'acao-revisional-de-aluguel-requisitos-e-prazos' ? (
                <Link
                  to="/servicos/renegociacao-de-contratos-de-aluguel"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border border-white/40 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-wider transition-colors"
                >
                  {language === 'en'
                    ? 'Commercial Lease Renegotiation Service'
                    : 'Serviço de Renegociação de Aluguel'}
                </Link>
              ) : (
                <Link
                  to="/simulador-escritorio"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border border-white/40 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-wider transition-colors"
                >
                  {language === 'en' ? 'Office Cost Calculator (SP)' : 'Calculadora de Custo de Escritório SP'}
                </Link>
              )}
            </div>
          </div>

          {/* Related Articles Strip */}
          <div className="pt-12 border-t border-gray-200">
            <h3 className="text-lg font-serif text-gray-900 mb-6 font-normal">
              {language === 'en' ? 'More Articles & Insights:' : 'Outros Artigos & Análises:'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/reddit/${rel.id}`}
                  className="p-5 border border-gray-200 hover:border-[#0a1d37] transition-all bg-[#f8fafc] group"
                >
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#0a1d37] block mb-1">
                    {rel.category}
                  </span>
                  <div className="text-sm font-serif text-gray-900 group-hover:text-[#c59b27] font-normal leading-snug line-clamp-2 mb-2">
                    {rel.title}
                  </div>
                  <span className="text-xs text-gray-500 font-light flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {rel.readTime} {t.readTimeLabel}
                  </span>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </article>
    </div>
  );
}
