import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck, Mail, MapPin, Building2 } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';

export function PrivacyPolicyPage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: isEn
      ? 'Privacy Policy | Octis Real Estate'
      : 'Política de Privacidade | Octis Real Estate',
    url: 'https://octis.com.br/politica-de-privacidade',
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
        titlePt="Política de Privacidade e LGPD | Octis Real Estate"
        titleEn="Privacy Policy & Data Protection (LGPD) | Octis Real Estate"
        descriptionPt="Saiba como a Octis Real Estate (CNPJ 69.877.239/0001-40, CRECI 56115-J) coleta, utiliza, armazena e protege seus dados pessoais conforme a LGPD."
        descriptionEn="Learn how Octis Real Estate (CNPJ 69.877.239/0001-40, CRECI 56115-J) collects, uses, stores, and protects personal data under Brazilian LGPD."
        path="/politica-de-privacidade"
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
              {isEn ? 'Privacy Policy' : 'Política de Privacidade'}
            </span>
          </nav>

          <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
            <ShieldCheck className="w-4 h-4 text-[#c59b27]" />
            {isEn ? 'LGPD Compliance (Law No. 13.709/2018)' : 'Conformidade LGPD (Lei nº 13.709/2018)'}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mb-4 font-normal leading-tight">
            {isEn ? 'Privacy Policy' : 'Política de Privacidade'}
          </h1>

          <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed">
            {isEn
              ? 'Last updated: December 2026. This policy explains how Octis Real Estate collects, processes, stores, and protects personal data when you browse octis.com.br or contact our advisory team.'
              : 'Última atualização: dezembro de 2026. Esta política descreve como a Octis Real Estate coleta, utiliza, armazena e protege seus dados pessoais ao navegar em octis.com.br ou entrar em contato com nossa equipe.'}
          </p>
        </div>
      </section>

      {/* Main Legal Content */}
      <section className="py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-10 text-gray-700 font-light leading-relaxed text-sm sm:text-base">
          {/* Controller Identification */}
          <div className="p-6 bg-[#f8fafc] border border-gray-200 space-y-2 text-sm">
            <h2 className="text-base font-serif text-[#0a1d37] font-semibold mb-2 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#c59b27]" />
              {isEn ? '1. Data Controller Identification' : '1. Identificação do Controlador de Dados'}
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
              {isEn ? 'Privacy & DPO contact: ' : 'Canal de privacidade e Encarregado (DPO): '}
              <a href="mailto:contato@octis.com.br" className="text-[#0a1d37] underline font-medium">
                contato@octis.com.br
              </a>
            </p>
          </div>

          {/* Section 2 */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif text-[#0a1d37] font-normal">
              {isEn ? '2. Personal Data We Collect' : '2. Dados Pessoais Coletados'}
            </h2>
            <p>
              {isEn
                ? 'We collect only the information strictly necessary to respond to business inquiries, prepare real estate studies, and improve website usability:'
                : 'Coletamos apenas os dados estritamente necessários para responder solicitações comerciais, elaborar estudos imobiliários e melhorar a navegação do site:'}
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="font-medium text-gray-900">
                  {isEn ? 'Contact and business inquiry data:' : 'Dados fornecidos em formulários e contato direto:'}
                </strong>{' '}
                {isEn
                  ? 'full name, corporate email, phone/WhatsApp number, company name, mandate type, and project or property details voluntarily submitted through our contact forms, simulators, email, or WhatsApp.'
                  : 'nome completo, e-mail corporativo, telefone/WhatsApp, empresa, tipo de demanda imobiliária e informações do projeto ou imóvel enviadas voluntariamente por formulários, simuladores, e-mail ou WhatsApp.'}
              </li>
              <li>
                <strong className="font-medium text-gray-900">
                  {isEn ? 'Technical and browsing data:' : 'Dados técnicos e de navegação:'}
                </strong>{' '}
                {isEn
                  ? 'pages visited, referral source, device and browser type, approximate region, and interaction events collected in aggregated form to measure site performance.'
                  : 'páginas acessadas, origem de tráfego, tipo de dispositivo e navegador, localização aproximada e eventos de interação coletados de forma agregada para análise de desempenho do site.'}
              </li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif text-[#0a1d37] font-normal">
              {isEn ? '3. Purposes and Legal Bases (LGPD)' : '3. Finalidades e Bases Legais (LGPD)'}
            </h2>
            <p>
              {isEn
                ? 'Personal data is processed in accordance with Articles 7 and 11 of Law No. 13.709/2018 (LGPD) for the following purposes:'
                : 'O tratamento de dados pessoais ocorre em conformidade com a Lei nº 13.709/2018 (LGPD) para as seguintes finalidades:'}
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                {isEn
                  ? 'Responding to requests for proposals, Tenant Representation mandates, lease renegotiation analyses, Sale & Leaseback, CRI funding, or property brokerage (preliminary procedures related to a contract and legitimate interest).'
                  : 'Atender solicitações de atendimento, consultoria em Tenant Representation, renegociação de aluguel, Sale & Leaseback, emissão de CRI ou intermediação de imóveis (procedimentos preliminares relacionados a contrato e legítimo interesse).'}
              </li>
              <li>
                {isEn
                  ? 'Complying with legal, regulatory, and real estate brokerage obligations, including CRECI and anti-money laundering (COAF) standards when applicable.'
                  : 'Cumprir obrigações legais e regulatórias aplicáveis à atividade de intermediação e consultoria imobiliária, incluindo normas do CRECI e prevenção à lavagem de dinheiro quando cabível.'}
              </li>
              <li>
                {isEn
                  ? 'Measuring audience, improving content, and preventing fraud, abuse, or unauthorized access to private client studies (legitimate interest and security).'
                  : 'Mensurar audiência, aprimorar conteúdos e ferramentas do site e proteger o ambiente contra spam, fraudes ou acessos indevidos (legítimo interesse e segurança).'}
              </li>
            </ul>
          </div>

          {/* Section 4 */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif text-[#0a1d37] font-normal">
              {isEn ? '4. Cookies and Analytics Technologies' : '4. Cookies e Tecnologias de Análise'}
            </h2>
            <p>
              {isEn
                ? 'This website uses essential storage mechanisms (such as language preference and study access session tokens) and third-party analytics tools, including Google Analytics 4, Google Tag Manager, and PostHog, to understand how visitors interact with our pages and services.'
                : 'Este site utiliza mecanismos essenciais de armazenamento (como preferência de idioma e sessão de acesso a estudos) e ferramentas de análise de terceiros, incluindo Google Analytics 4, Google Tag Manager e PostHog, para compreender como os visitantes utilizam nossas páginas e serviços.'}
            </p>
            <p>
              {isEn
                ? 'You may manage, restrict, or delete cookies at any time through your browser settings. Blocking non-essential cookies does not prevent access to institutional content on octis.com.br.'
                : 'Você pode gerenciar, restringir ou excluir cookies a qualquer momento nas configurações do seu navegador. O bloqueio de cookies não essenciais não impede a navegação pelos conteúdos institucionais de octis.com.br.'}
            </p>
          </div>

          {/* Section 5 */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif text-[#0a1d37] font-normal">
              {isEn ? '5. Data Sharing and International Transfers' : '5. Compartilhamento de Dados e Operadores'}
            </h2>
            <p>
              {isEn
                ? 'Octis Real Estate never sells personal data. Information may be shared strictly with trusted technology and infrastructure providers (such as cloud hosting, email delivery, CRM, and analytics platforms) or with counterparties expressly authorized by the client during a real estate transaction under confidentiality.'
                : 'A Octis Real Estate não comercializa dados pessoais. As informações podem ser compartilhadas estritamente com provedores essenciais de infraestrutura e tecnologia (hospedagem em nuvem, envio de e-mails, CRM e ferramentas de análise) ou com contrapartes expressamente autorizadas pelo cliente durante uma operação imobiliária sob confidencialidade.'}
            </p>
            <p>
              {isEn
                ? 'Some technology providers may store or process data on servers located outside Brazil, always observing security safeguards compatible with the LGPD.'
                : 'Alguns provedores de tecnologia podem armazenar ou processar dados em servidores fora do Brasil, sempre com medidas técnicas de segurança compatíveis com a LGPD.'}
            </p>
          </div>

          {/* Section 6 */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif text-[#0a1d37] font-normal">
              {isEn ? '6. Retention and Information Security' : '6. Retenção e Segurança da Informação'}
            </h2>
            <p>
              {isEn
                ? 'We keep personal data only for the period necessary to fulfill the purposes for which it was collected, maintain commercial records, or comply with legal and regulatory deadlines. We adopt HTTPS encryption, access controls, and technical safeguards to protect data against unauthorized access, loss, or improper alteration.'
                : 'Mantemos os dados pessoais apenas pelo período necessário para cumprir as finalidades para as quais foram coletados, manter registros comerciais pertinentes ou atender prazos legais e regulatórios. Adotamos criptografia HTTPS, controles de acesso e boas práticas técnicas para proteger as informações contra acesso não autorizado, perda ou alteração indevida.'}
            </p>
          </div>

          {/* Section 7 */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif text-[#0a1d37] font-normal">
              {isEn ? '7. Your Rights as a Data Subject' : '7. Direitos do Titular de Dados'}
            </h2>
            <p>
              {isEn
                ? 'Under Article 18 of the LGPD, you may request at any time:'
                : 'Nos termos do artigo 18 da LGPD, você pode solicitar a qualquer momento:'}
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>{isEn ? 'Confirmation of the existence of processing and access to your personal data;' : 'Confirmação da existência de tratamento e acesso aos seus dados pessoais;'}</li>
              <li>{isEn ? 'Correction of incomplete, inaccurate, or outdated data;' : 'Correção de dados incompletos, inexatos ou desatualizados;'}</li>
              <li>{isEn ? 'Anonymization, blocking, or deletion of unnecessary or excessive data;' : 'Anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos;'}</li>
              <li>{isEn ? 'Information regarding public or private entities with which data was shared;' : 'Informação sobre entidades públicas ou privadas com as quais houve compartilhamento;'}</li>
              <li>{isEn ? 'Revocation of consent, when processing is based on consent.' : 'Revogação do consentimento, quando aplicável.'}</li>
            </ul>
            <p className="pt-2">
              {isEn ? (
                <>
                  To exercise any of these rights, send a request to{' '}
                  <a href="mailto:contato@octis.com.br" className="text-[#0a1d37] underline font-medium">
                    contato@octis.com.br
                  </a>{' '}
                  with the subject "LGPD Request". We respond within the legal deadline.
                </>
              ) : (
                <>
                  Para exercer qualquer um desses direitos, envie sua solicitação para{' '}
                  <a href="mailto:contato@octis.com.br" className="text-[#0a1d37] underline font-medium">
                    contato@octis.com.br
                  </a>{' '}
                  com o assunto "Solicitação LGPD". Responderemos dentro do prazo legal.
                </>
              )}
            </p>
          </div>

          {/* Section 8 */}
          <div className="space-y-3 border-t border-gray-200 pt-8">
            <h2 className="text-xl sm:text-2xl font-serif text-[#0a1d37] font-normal">
              {isEn ? '8. Updates to This Policy' : '8. Atualizações desta Política'}
            </h2>
            <p>
              {isEn
                ? 'Octis Real Estate may update this Privacy Policy periodically to reflect legal, regulatory, or operational changes. The revised version takes effect upon publication on this page.'
                : 'A Octis Real Estate poderá atualizar esta Política de Privacidade periodicamente para refletir mudanças legais, regulatórias ou operacionais. A versão atualizada entra em vigor a partir de sua publicação nesta página.'}
            </p>
            <div className="pt-4 flex flex-wrap gap-4 text-sm">
              <Link
                to="/termos-de-uso"
                className="text-[#0a1d37] font-medium underline hover:text-[#c59b27] transition-colors"
              >
                {isEn ? 'Read Terms of Use' : 'Ler Termos de Uso'}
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
