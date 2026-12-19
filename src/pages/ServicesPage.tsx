import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Services } from '../components/Services';
import { useLanguage } from '../context/LanguageContext';

export function ServicesPage() {
  const { language } = useLanguage();

  return (
    <div className="pt-20 min-h-screen bg-white text-gray-900">
      <SEOHead
        titlePt="Serviços Imobiliários e CRI | Octis Real Estate"
        titleEn="Real Estate Advisory & CRI | Octis Real Estate"
        descriptionPt="Tenant Representation com test-fit gratuito, renegociação de aluguel, funding via CRI, Sale & Leaseback e compra e venda de imóveis no Brasil."
        descriptionEn="Exclusive Tenant Representation with free test-fit, lease renegotiation, CRI funding, Sale & Leaseback, and commercial property brokerage."
        path="/servicos"
      />

      {/* Page Hero Header (Clean CBRE Style) */}
      <section className="py-16 md:py-24 bg-white border-b border-gray-200 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6 uppercase tracking-wider">
            <Link to="/" className="hover:text-[#0a1d37] transition-colors">
              {language === 'en' ? 'Home' : 'Início'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[#0a1d37] font-semibold">{language === 'en' ? 'Services' : 'Serviços'}</span>
          </nav>

          <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
            <span className="w-1.5 h-1.5 bg-[#c59b27]" />
            {language === 'en' ? 'Advisory & Solutions' : 'Atuação & Soluções'}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-gray-900 mb-6 leading-tight max-w-4xl font-normal">
            {language === 'en' ? (
              <>
                Real Estate Advisory &amp; <span className="text-[#0a1d37] italic">Structured Capital Solutions</span>
              </>
            ) : (
              <>
                Serviços Imobiliários &amp; <span className="text-[#0a1d37] italic">Funding Estruturado</span>
              </>
            )}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-600 font-light max-w-3xl leading-relaxed">
            {language === 'en'
              ? 'Connecting property owners, corporations, and developers directly to exclusive Tenant Representation, commercial leasing with free test-fit analysis, and debt funding via leading securitizers across Brazil.'
              : 'Conectamos empresas ocupantes, proprietários e incorporadoras a serviços especializados de Tenant Representation, locação comercial com test-fit gratuito, antecipação de recebíveis via securitizadoras e transações diretas em todo o Brasil.'}
          </p>
        </div>
      </section>

      {/* Tenant Representation Spotlight */}
      <section className="py-12 md:py-16 bg-[#f8fafc] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="bg-white border border-gray-200 p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
                <span className="w-1.5 h-1.5 bg-[#c59b27]" />
                {language === 'en' ? 'Exclusive Occupier Practice' : 'Representação de Ocupantes'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif text-gray-900 mb-3 font-normal">
                {language === 'en'
                  ? 'Tenant Representation: Zero Conflict of Interest for Corporate Tenants'
                  : 'Tenant Representation: Representação de Inquilinos e Ocupantes'}
              </h2>
              <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed mb-5">
                {language === 'en'
                  ? 'Structured across 4 execution phases — Strategy, Technical Inspections & TCO, Letter of Intent (LOI), and Lease Execution — with free architectural test-fit across São Paulo, Rio de Janeiro, Minas Gerais, Southern Brazil, and major logistics hubs.'
                  : 'Atuação independente ao lado da empresa ocupante em 4 fases estruturadas — Estratégia, Vistorias e Custo Total de Ocupação (TCO), Carta de Intenção (LOI) e Fechamento do Contrato — com test-fit gratuito em São Paulo, RJ, MG, Sul e eixos logísticos.'}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-700 font-medium">
                <span>01. {language === 'en' ? 'Site Search & Data' : 'Busca e Dados Comparativos'}</span>
                <span>02. {language === 'en' ? 'Free Architectural Test-Fit' : 'Test-Fit Arquitetônico Gratuito'}</span>
                <span>03. {language === 'en' ? 'Competitive LOI Bidding' : 'Disputa Lado a Lado via LOI'}</span>
                <span>04. {language === 'en' ? 'Contract & Legal Coordination' : 'Apoio Técnico e Jurídico'}</span>
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
              <Link
                to="/servicos/tenant-representation"
                data-button-navy="true"
                style={{ color: '#ffffff', WebkitTextFillColor: '#ffffff' }}
                className="w-full lg:w-auto px-6 py-3.5 bg-[#0a1d37] hover:bg-[#122b4f] !text-white text-white font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
              >
                {language === 'en' ? 'Explore Tenant Representation' : 'Acessar Tenant Representation'} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/reddit/o-que-e-tenant-representation-guia-completo"
                className="w-full lg:w-auto px-6 py-3 bg-white border border-gray-300 text-gray-800 hover:border-[#0a1d37] font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
              >
                {language === 'en' ? 'Read Complete Guide' : 'Ler Guia Completo (AEO)'}
              </Link>
            </div>
          </div>

          <div className="mt-5 bg-white border border-gray-200 px-8 py-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <div className="max-w-3xl">
              <span className="text-[11px] uppercase tracking-widest text-[#c59b27] font-semibold block mb-1">
                {language === 'en'
                  ? 'Corporate Real Estate Monetization'
                  : 'Liquidez com Imóvel Próprio'}
              </span>
              <p className="text-sm text-gray-700 font-light leading-relaxed">
                {language === 'en' ? (
                  <>
                    Own an occupied corporate office, manufacturing plant, or logistics warehouse? Review our{' '}
                    <Link
                      to="/servicos/sale-and-leaseback"
                      className="text-[#0a1d37] font-medium underline underline-offset-4 hover:text-[#c59b27] transition-colors"
                    >
                      property sale and leaseback advisory
                    </Link>{' '}
                    to unlock cash with an atypical lease, typically for 5 to 20 years.
                  </>
                ) : (
                  <>
                    Sua empresa ocupa sede própria, fábrica ou galpão logístico? Avalie a{' '}
                    <Link
                      to="/servicos/sale-and-leaseback"
                      className="text-[#0a1d37] font-medium underline underline-offset-4 hover:text-[#c59b27] transition-colors"
                    >
                      venda do imóvel com locação de volta
                    </Link>{' '}
                    para liberar caixa e seguir operando no mesmo endereço, geralmente por 5 a 20 anos.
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
                : 'Análise de Sale & Leaseback'}{' '}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-5 bg-white border border-gray-200 px-8 py-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <div className="max-w-3xl">
              <span className="text-[11px] uppercase tracking-widest text-[#c59b27] font-semibold block mb-1">
                {language === 'en'
                  ? 'Custom-Built Corporate Facilities (BTS)'
                  : 'Imóvel Sob Medida sem Imobilizar CapEx'}
              </span>
              <p className="text-sm text-gray-700 font-light leading-relaxed">
                {language === 'en' ? (
                  <>
                    Need a factory, logistics warehouse, retail unit, or headquarters built to your exact specs without tying up capital? Explore our{' '}
                    <Link
                      to="/servicos/built-to-suit"
                      className="text-[#0a1d37] font-medium underline underline-offset-4 hover:text-[#c59b27] transition-colors"
                    >
                      Built to Suit (BTS) structuring
                    </Link>{' '}
                    under a 10 to 20-year atypical lease with 100% deductible rent under Lucro Real.
                  </>
                ) : (
                  <>
                    Precisa de fábrica, galpão, loja ou sede construída sob medida sem imobilizar CapEx? Conheça nossa estruturação de{' '}
                    <Link
                      to="/servicos/built-to-suit"
                      className="text-[#0a1d37] font-medium underline underline-offset-4 hover:text-[#c59b27] transition-colors"
                    >
                      Built to Suit (BTS)
                    </Link>{' '}
                    com contrato atípico de 10 a 20 anos e aluguel 100% dedutível no Lucro Real.
                  </>
                )}
              </p>
            </div>
            <Link
              to="/servicos/built-to-suit"
              className="px-5 py-3 bg-[#0a1d37] text-white hover:bg-[#122b4f] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              {language === 'en' ? 'Built to Suit (BTS)' : 'Estruturar Built to Suit'}{' '}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-5 bg-white border border-gray-200 px-8 py-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <div className="max-w-3xl">
              <span className="text-[11px] uppercase tracking-widest text-[#c59b27] font-semibold block mb-1">
                {language === 'en'
                  ? 'Industrial Expansion · Free Zone Model'
                  : 'Expansão Fabril · Modelo Free Zone no Brasil'}
              </span>
              <p className="text-sm text-gray-700 font-light leading-relaxed">
                {language === 'en'
                  ? 'Looking to install a factory or assembly line in Brazil with import duty suspension and fractional nationalization near São Paulo, ports, and airports?'
                  : 'Busca instalar sua fábrica ou linha de montagem em área industrial alfandegada com suspensão tributária na importação de insumos e nacionalização fracionada?'}
              </p>
            </div>
            <Link
              to="/zona-alfandegada-industrial"
              className="px-5 py-3 bg-[#0a1d37] text-white hover:bg-[#122b4f] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              {language === 'en'
                ? 'Bonded Industrial Zone'
                : 'Zona Alfandegada Industrial'}{' '}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-5 bg-white border border-gray-200 px-8 py-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <div className="max-w-3xl">
              <span className="text-[11px] uppercase tracking-widest text-[#c59b27] font-semibold block mb-1">
                {language === 'en'
                  ? 'Landowners & Houses for Development'
                  : 'Terrenos, Casas e Áreas para Incorporação'}
              </span>
              <p className="text-sm text-gray-700 font-light leading-relaxed">
                {language === 'en'
                  ? 'Want to sell your land lot, house, or adjacent family properties to a real estate developer? We review zoning and compare cash and swap offers confidentially.'
                  : 'Quer vender terreno, casa ou conjunto de lotes para uma construtora ou incorporadora? Conferimos o zoneamento e comparamos propostas em dinheiro ou permuta em sigilo.'}
              </p>
            </div>
            <Link
              to="/vender-terreno-para-construtora"
              className="px-5 py-3 bg-[#0a1d37] text-white hover:bg-[#122b4f] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              {language === 'en'
                ? 'Sell Land or House'
                : 'Vender para Construtora'}{' '}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Services Cards */}
      <Services />

      {/* Direct CTA */}
      <section className="py-16 bg-[#0a1d37] text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-serif text-white mb-4 font-normal">
            {language === 'en'
              ? 'Have an asset or development to evaluate?'
              : 'Deseja analisar uma operação para o seu imóvel ou projeto?'}
          </h2>
          <p className="text-gray-200 text-sm md:text-base font-light mb-8 max-w-xl mx-auto">
            {language === 'en'
              ? 'Speak directly with the Octis Real Estate team for a consultation.'
              : 'Fale diretamente com a equipe da Octis Real Estate para uma consulta especializada.'}
          </p>
          <Link
            to="/contato"
            className="px-8 py-3.5 bg-white text-[#0a1d37] hover:bg-gray-100 font-semibold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
          >
            {language === 'en' ? 'Inquire About a Service' : 'Consultar Nossa Equipe'} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
