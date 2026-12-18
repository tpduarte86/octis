import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, FileText, Mail, MapPin, Building2 } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';

export function TermsOfUsePage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: isEn
      ? 'Terms of Use | Octis Real Estate'
      : 'Termos de Uso | Octis Real Estate',
    url: 'https://octis.com.br/termos-de-uso',
    inLanguage: isEn ? 'en' : 'pt-BR',
    publisher: {
      '@type': 'Organization',
      name: 'Octis Real Estate',
      url: 'https://octis.com.br/',
      taxID: '69.877.239/0001-40',
    },
  };

  return (
    <div className="pt-20 min-h-screen bg-white text-gray-900">
      <SEOHead
        titlePt="Termos de Uso | Octis Real Estate"
        titleEn="Terms of Use | Octis Real Estate"
        descriptionPt="Consulte os Termos de Uso do site octis.com.br, operado pela Octis Real Estate (CNPJ 69.877.239/0001-40, CRECI nº 56115-J)."
        descriptionEn="Read the Terms of Use for octis.com.br, operated by Octis Real Estate (CNPJ 69.877.239/0001-40, CRECI 56115-J)."
        path="/termos-de-uso"
        schemaJson={schemaJson}
      />

      {/* Hero Header */}
      <section className="py-14 md:py-20 bg-[#f8fafc] border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6 uppercase tracking-wider">
            <Link to="/" className="hover:text-[#0a1d37] transition-colors">
              {isEn ? 'Home' : 'Início'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[#0a1d37] font-semibold">
              {isEn ? 'Terms of Use' : 'Termos de Uso'}
            </span>
          </nav>

          <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
            <FileText className="w-4 h-4 text-[#c59b27]" />
            {isEn ? 'Legal Notice & Conditions' : 'Aviso Legal e Condições de Uso'}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mb-4 font-normal leading-tight">
            {isEn ? 'Terms of Use' : 'Termos de Uso'}
          </h1>

          <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed">
            {isEn
              ? 'Last updated: December 2026. By accessing or using octis.com.br, you agree to the conditions set forth below.'
              : 'Última atualização: dezembro de 2026. Ao acessar ou utilizar o site octis.com.br, você concorda com as condições descritas abaixo.'}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-10 text-gray-700 font-light leading-relaxed text-sm sm:text-base">
          {/* Corporate Identification */}
          <div className="p-6 bg-[#f8fafc] border border-gray-200 space-y-2 text-sm">
            <h2 className="text-base font-serif text-[#0a1d37] font-semibold mb-2 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#c59b27]" />
              {isEn ? '1. Website Operator' : '1. Identificação da Empresa'}
            </h2>
            <p className="text-gray-800">
              <strong className="font-semibold">Octis Real Estate</strong>
            </p>
            <p>
              <strong className="font-medium text-gray-900">CNPJ:</strong> 69.877.239/0001-40 |{' '}
              <strong className="font-medium text-gray-900">CRECI:</strong> nº 56115-J
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#c59b27] shrink-0" />
              Av. Brigadeiro Faria Lima, 1811, Sala 1119 - São Paulo, SP, Brasil
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#c59b27] shrink-0" />
              <a href="mailto:contato@octis.com.br" className="text-[#0a1d37] underline font-medium">
                contato@octis.com.br
              </a>
            </p>
          </div>

          {/* Section 2 */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif text-[#0a1d37] font-normal">
              {isEn ? '2. Purpose and Scope of Content' : '2. Objeto e Caráter Informativo do Conteúdo'}
            </h2>
            <p>
              {isEn
                ? 'The octis.com.br portal presents institutional information about Octis Real Estate advisory and brokerage services, including Tenant Representation, commercial lease renegotiation, Sale & Leaseback, real estate acquisitions and dispositions, CRI funding origination, corporate building directories, market articles, and cost simulators.'
                : 'O portal octis.com.br disponibiliza informações institucionais sobre os serviços de consultoria e intermediação imobiliária da Octis Real Estate, incluindo Tenant Representation, renegociação de contratos de aluguel comercial, Sale & Leaseback, compra e venda de imóveis, estruturação de funding via CRI, diretórios de edifícios corporativos, artigos técnicos e simuladores de custos.'}
            </p>
            <p>
              {isEn
                ? 'All articles, market benchmarks, simulators, and building data are provided for informational and preliminary reference purposes only. They do not constitute legal advice, formal real estate appraisals, financial advice, or binding commercial offers.'
                : 'Todos os artigos, referências de preços, simuladores e fichas técnicas de edifícios possuem caráter exclusivamente informativo e preliminar. O conteúdo publicado não constitui parecer jurídico, laudo formal de avaliação, recomendação financeira ou proposta comercial vinculante.'}
            </p>
          </div>

          {/* Section 3 */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif text-[#0a1d37] font-normal">
              {isEn ? '3. Availability, Pricing, and Real Estate Information' : '3. Disponibilidade, Valores e Dados de Imóveis'}
            </h2>
            <p>
              {isEn
                ? 'Areas, rental rates, condominium fees, property taxes (IPTU), technical specifications, and unit availabilities displayed on the site or in bespoke client studies are subject to prior lease, sale, or price revision by property owners and administrators without prior notice. All terms must be formally verified during commercial negotiation and due diligence.'
                : 'Metragens, valores pedidos de locação, condomínio, IPTU, especificações técnicas e disponibilidades exibidas no site ou em estudos técnicos estão sujeitos a alteração, locação ou venda prévia pelos respectivos proprietários e administradoras sem aviso prévio. Todas as condições devem ser confirmadas formalmente durante a negociação e auditoria (due diligence).'}
            </p>
          </div>

          {/* Section 4 */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif text-[#0a1d37] font-normal">
              {isEn ? '4. Intellectual Property' : '4. Propriedade Intelectual'}
            </h2>
            <p>
              {isEn
                ? 'The Octis Real Estate brand, logo, visual design, texts, market studies, spreadsheets, code, and proprietary analyses published on octis.com.br are protected by Brazilian copyright and industrial property laws. Unauthorized reproduction, scraping for commercial redistribution, or improper use of confidential client studies protected by PIN is strictly prohibited.'
                : 'A marca Octis Real Estate, logotipo, identidade visual, textos, estudos de mercado, simuladores, código-fonte e análises publicadas em octis.com.br são protegidos pela legislação brasileira de direitos autorais e propriedade industrial. É vedada a reprodução comercial não autorizada ou o compartilhamento indevido de estudos restritos protegidos por PIN.'}
            </p>
          </div>

          {/* Section 5 */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif text-[#0a1d37] font-normal">
              {isEn ? '5. User Responsibilities' : '5. Responsabilidades do Usuário'}
            </h2>
            <p>
              {isEn
                ? 'When submitting contact forms or using interactive tools, the user agrees to provide accurate and truthful information and not to attempt unauthorized access, automated abuse, or disruption of the website infrastructure.'
                : 'Ao preencher formulários de contato ou utilizar ferramentas interativas, o usuário compromete-se a fornecer informações verídicas e a não praticar tentativas de acesso não autorizado, automação abusiva ou interferência na infraestrutura do site.'}
            </p>
          </div>

          {/* Section 6 */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif text-[#0a1d37] font-normal">
              {isEn ? '6. Privacy and Personal Data Protection' : '6. Privacidade e Proteção de Dados'}
            </h2>
            <p>
              {isEn ? (
                <>
                  The collection and processing of personal data are governed by our{' '}
                  <Link to="/politica-de-privacidade" className="text-[#0a1d37] underline font-medium">
                    Privacy Policy
                  </Link>
                  , drafted in accordance with Brazilian Law No. 13.709/2018 (LGPD).
                </>
              ) : (
                <>
                  A coleta e o tratamento de dados pessoais são regidos pela nossa{' '}
                  <Link to="/politica-de-privacidade" className="text-[#0a1d37] underline font-medium">
                    Política de Privacidade
                  </Link>
                  , elaborada em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
                </>
              )}
            </p>
          </div>

          {/* Section 7 */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif text-[#0a1d37] font-normal">
              {isEn ? '7. Limitation of Liability and External Links' : '7. Limitação de Responsabilidade e Links Externos'}
            </h2>
            <p>
              {isEn
                ? 'Octis Real Estate strives to keep the portal available and updated, but cannot guarantee uninterrupted operation or assume liability for decisions made solely on the basis of indicative website estimates without formal advisory engagement. Links to external sites (such as Google Maps, WhatsApp, or public portals) are governed by their own terms and privacy policies.'
                : 'A Octis Real Estate empenha-se em manter o portal acessível e atualizado, mas não garante disponibilidade ininterrupta nem se responsabiliza por decisões comerciais tomadas exclusivamente com base em estimativas indicativas do site sem contratação formal de assessoria. Links para terceiros (como Google Maps ou WhatsApp) possuem termos e políticas próprios.'}
            </p>
          </div>

          {/* Section 8 */}
          <div className="space-y-3 border-t border-gray-200 pt-8">
            <h2 className="text-xl sm:text-2xl font-serif text-[#0a1d37] font-normal">
              {isEn ? '8. Governing Law and Jurisdiction' : '8. Legislação Aplicável e Foro'}
            </h2>
            <p>
              {isEn
                ? 'These Terms of Use are governed by the laws of the Federative Republic of Brazil. Any dispute arising from the use of this website shall be submitted to the Courts of the District of São Paulo, State of São Paulo, waiving any other jurisdiction.'
                : 'Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da Comarca de São Paulo, Estado de São Paulo, para dirimir eventuais controvérsias decorrentes do uso deste site, com renúncia a qualquer outro.'}
            </p>
            <div className="pt-4 flex flex-wrap gap-4 text-sm">
              <Link
                to="/politica-de-privacidade"
                className="text-[#0a1d37] font-medium underline hover:text-[#c59b27] transition-colors"
              >
                {isEn ? 'Read Privacy Policy' : 'Ler Política de Privacidade'}
              </Link>
              <Link
                to="/contato"
                className="text-[#0a1d37] font-medium underline hover:text-[#c59b27] transition-colors"
              >
                {isEn ? 'Contact Octis Real Estate' : 'Falar com a Octis Real Estate'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
