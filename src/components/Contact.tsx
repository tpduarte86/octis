import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Mail,
  ArrowUpRight,
  MapPin,
  Clock,
  CheckCircle,
  PhoneCall,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations/content';
import { trackLeadEvent } from '../lib/analytics';
import { submitLead } from '../lib/leadSubmission';

export function Contact() {
  const { language } = useLanguage();
  const isPt = language === 'pt';
  const location = useLocation();
  const t = translations[language].contact;

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string>('https://wa.me/5511995418189');
  const [selectedMandate, setSelectedMandate] = useState(t.mandates[0]?.value);

  // Sync pre-selected service from router state (clean canonical URL) or legacy query param
  useEffect(() => {
    const stateServico = (location.state as { servico?: string } | null)?.servico;
    const servico = stateServico || new URLSearchParams(location.search).get('servico');
    if (!servico) return;

    if (servico.includes('cri')) {
      setSelectedMandate('Emissão de CRI');
    } else if (servico.includes('tenant-representation') || servico.includes('aluguel-comercial')) {
      setSelectedMandate('Locação Corporativa & Tenant Rep');
    } else if (servico.includes('renegociacao')) {
      setSelectedMandate('Renegociação de Contrato de Locação');
    } else if (servico.includes('sale-and-leaseback') || servico.includes('sale-leaseback')) {
      setSelectedMandate('Sale & Leaseback');
    } else if (servico.includes('compra-e-venda')) {
      setSelectedMandate('Venda de Imóvel');
    } else if (servico.includes('zona-alfandegada') || servico.includes('free-zone')) {
      setSelectedMandate(
        language === 'en'
          ? 'Bonded Industrial Zone (Free Zone Model)'
          : 'Área Industrial Alfandegada (Modelo Free Zone)'
      );
    } else if (servico.includes('socios-investidores') || servico.includes('parcerias')) {
      setSelectedMandate('Desenvolvimento Imobiliário & Terrenos');
    }
  }, [language, location.state, location.search]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = ((formData.get('name') as string) || '').trim();
    const company = ((formData.get('company') as string) || '').trim();
    const email = ((formData.get('email') as string) || '').trim().toLowerCase();
    const phone = ((formData.get('phone') as string) || '').trim();
    const mandateType = ((formData.get('mandateType') as string) || '').trim();
    const message = ((formData.get('message') as string) || '').trim();
    const botcheck = ((formData.get('botcheck') as string) || '').trim();

    if (!name || !email || !message) return;

    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitted(false);

    const subject =
      language === 'en'
        ? `[Website Inquiry] Interest: ${mandateType || 'General'} - ${company || name}`
        : `[Contato Site] Interesse: ${mandateType || 'Geral'} - ${company || name}`;

    const whatsappSummary =
      language === 'en'
        ? `Hello Octis Real Estate! My name is ${name}${company ? ` (${company})` : ''}. Interest: ${mandateType || 'General'}.\n\n${message}`
        : `Olá, equipe Octis Real Estate! Meu nome é ${name}${company ? ` (${company})` : ''}. Interesse: ${mandateType || 'Geral'}.\n\n${message}`;
    setLastWhatsappUrl(`https://wa.me/5511995418189?text=${encodeURIComponent(whatsappSummary)}`);

    const result = await submitLead({
      source: 'contact_form',
      subject,
      replyTo: email,
      botcheck,
      lead: {
        name,
        company,
        email,
        phone,
      },
      fields: {
        Nome: name,
        Empresa: company || '-',
        'E-mail': email,
        'Telefone / WhatsApp': phone || '-',
        'Interesse Principal': mandateType || 'Geral',
        Mensagem: message,
      },
      metadata: {
        mandateType: mandateType || 'General',
        language,
      },
    });

    setIsSubmitting(false);

    if (result.ok) {
      setSubmitted(true);
      form.reset();
      trackLeadEvent({
        method: 'contact_form',
        mandateType: mandateType || 'General',
        deliveryChannel: result.deliveryChannel,
      });
    } else {
      setSubmitError(
        isPt
          ? 'Não foi possível enviar sua mensagem agora. Tente novamente ou fale diretamente pelo WhatsApp abaixo.'
          : 'We could not send your message right now. Please try again or reach us directly on WhatsApp below.'
      );
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white border-t border-gray-200 text-gray-900 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 md:gap-16 items-start">
        
        {/* Left Column: Direct Info & Location */}
        <div>
          <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
            <span className="w-1.5 h-1.5 bg-[#c59b27]" />
            {t.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mb-4 font-normal leading-tight">
            {t.title}
          </h2>
          <p className="text-gray-600 font-light text-base md:text-lg mb-8 leading-relaxed">
            {t.subtitle}
          </p>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-6 bg-[#f8fafc] border border-gray-200">
              <div className="w-10 h-10 bg-white border border-gray-200 flex items-center justify-center shrink-0 mt-0.5 text-[#0a1d37]">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-1">{t.emailLabel}</h3>
                <a 
                  href="mailto:contato@octis.com.br" 
                  className="text-gray-900 font-medium hover:text-[#0a1d37] transition-colors flex items-center gap-1.5 text-base"
                >
                  contato@octis.com.br <ArrowUpRight className="w-4 h-4 text-[#c59b27]" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-[#f8fafc] border border-gray-200">
              <div className="w-10 h-10 bg-white border border-gray-200 flex items-center justify-center shrink-0 mt-0.5 text-[#0a1d37]">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-1">
                  {language === 'en' ? 'Direct WhatsApp' : 'WhatsApp Direto'}
                </h3>
                <a
                  href="https://wa.me/5511995418189"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-900 font-medium hover:text-[#0a1d37] transition-colors flex items-center gap-1.5 text-base"
                >
                  +55 (11) 99541-8189 <ArrowUpRight className="w-4 h-4 text-[#c59b27]" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-[#f8fafc] border border-gray-200">
              <div className="w-10 h-10 bg-white border border-gray-200 flex items-center justify-center shrink-0 mt-0.5 text-[#0a1d37]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-1">{t.locationLabel}</h3>
                <p className="text-gray-900 font-medium text-sm">Av. Brigadeiro Faria Lima, 1811, Sala 1119 - São Paulo, SP</p>
                <p className="text-gray-600 font-light text-xs mt-1">
                  {t.locationVal} | CNPJ 69.877.239/0001-40 | CRECI nº 56115-J
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-[#f8fafc] border border-gray-200">
              <div className="w-10 h-10 bg-white border border-gray-200 flex items-center justify-center shrink-0 mt-0.5 text-[#0a1d37]">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-1">{t.hoursLabel}</h3>
                <p className="text-gray-800 font-light text-sm">{t.hoursVal}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Form (Clean CBRE Style) */}
        <div className="bg-[#f8fafc] border border-gray-200 p-8 md:p-10 shadow-sm relative">
          <h3 className="text-2xl font-serif text-gray-900 mb-2 font-normal">{t.formTitle}</h3>
          <p className="text-sm text-gray-600 font-light mb-6">
            {t.formSubtitle}
          </p>

          {submitted && (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-950 text-sm space-y-2.5" role="status">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <span>{t.successNotice}</span>
              </div>
              <a
                href={lastWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0a1d37] hover:text-[#c59b27] transition-colors pl-8"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#c59b27]" />
                {isPt ? 'Prefere agilizar pelo WhatsApp?' : 'Prefer to fast-track on WhatsApp?'}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {submitError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-900 text-sm space-y-2.5" role="alert">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
              <div className="pl-8 flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-wider">
                <a
                  href={lastWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#0a1d37] hover:text-[#c59b27]"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#c59b27]" />
                  {isPt ? 'Enviar por WhatsApp' : 'Send via WhatsApp'}
                </a>
                <a
                  href="mailto:contato@octis.com.br"
                  className="text-gray-700 hover:text-[#0a1d37] underline underline-offset-2"
                >
                  contato@octis.com.br
                </a>
              </div>
            </div>
          )}
          
          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Honeypot anti-spam field */}
            <input
              type="text"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-700 mb-1 font-semibold" htmlFor="name">
                  {t.nameLabel}
                </label>
                <input 
                  type="text" 
                  id="name"
                  name="name"
                  required
                  className="w-full bg-white border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0a1d37] focus:ring-1 focus:ring-[#0a1d37] text-sm"
                  placeholder={t.namePlaceholder}
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-700 mb-1 font-semibold" htmlFor="company">
                  {t.companyLabel}
                </label>
                <input 
                  type="text" 
                  id="company"
                  name="company"
                  className="w-full bg-white border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0a1d37] focus:ring-1 focus:ring-[#0a1d37] text-sm"
                  placeholder={t.companyPlaceholder}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-700 mb-1 font-semibold" htmlFor="email">
                  {t.emailInputLabel}
                </label>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  required
                  className="w-full bg-white border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0a1d37] focus:ring-1 focus:ring-[#0a1d37] text-sm"
                  placeholder={t.emailPlaceholder}
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-700 mb-1 font-semibold" htmlFor="phone">
                  {t.phoneLabel}
                </label>
                <input 
                  type="tel" 
                  id="phone"
                  name="phone"
                  className="w-full bg-white border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0a1d37] focus:ring-1 focus:ring-[#0a1d37] text-sm"
                  placeholder={t.phonePlaceholder}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-700 mb-1 font-semibold" htmlFor="mandateType">
                {t.mandateLabel}
              </label>
              <select
                id="mandateType"
                name="mandateType"
                value={selectedMandate}
                onChange={(e) => setSelectedMandate(e.target.value)}
                className="w-full bg-white border border-gray-300 px-4 py-2.5 text-gray-900 focus:outline-none focus:border-[#0a1d37] focus:ring-1 focus:ring-[#0a1d37] text-sm cursor-pointer"
              >
                {t.mandates.map((m) => (
                  <option key={m.value} value={m.value} className="bg-white text-gray-900 py-1">
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-700 mb-1 font-semibold" htmlFor="message">
                {t.messageLabel}
              </label>
              <textarea 
                id="message"
                name="message"
                rows={4}
                required
                className="w-full bg-white border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0a1d37] focus:ring-1 focus:ring-[#0a1d37] text-sm resize-none"
                placeholder={t.messagePlaceholder}
              />
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              data-button-navy="true"
              style={{ color: '#ffffff', WebkitTextFillColor: '#ffffff' }}
              className="w-full bg-[#0a1d37] hover:bg-[#122b4f] disabled:opacity-70 disabled:cursor-not-allowed !text-white text-white py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {isSubmitting ? (isPt ? 'Enviando...' : 'Sending...') : t.submitBtn}
            </button>

            <p className="text-[11px] text-gray-500 font-light leading-relaxed text-center pt-1">
              {isPt ? (
                <>
                  Ao enviar seus dados, você concorda com nossa{' '}
                  <Link to="/politica-de-privacidade" className="text-[#0a1d37] underline hover:text-[#c59b27]">
                    Política de Privacidade
                  </Link>{' '}
                  e{' '}
                  <Link to="/termos-de-uso" className="text-[#0a1d37] underline hover:text-[#c59b27]">
                    Termos de Uso
                  </Link>
                  .
                </>
              ) : (
                <>
                  By submitting your details, you agree to our{' '}
                  <Link to="/politica-de-privacidade" className="text-[#0a1d37] underline hover:text-[#c59b27]">
                    Privacy Policy
                  </Link>{' '}
                  and{' '}
                  <Link to="/termos-de-uso" className="text-[#0a1d37] underline hover:text-[#c59b27]">
                    Terms of Use
                  </Link>
                  .
                </>
              )}
            </p>
          </form>
        </div>

      </div>
    </section>
  );
}
