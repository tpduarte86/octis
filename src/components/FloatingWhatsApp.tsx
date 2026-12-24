import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const WHATSAPP_NUMBER = '5511995418189';

export function FloatingWhatsApp() {
  const { language } = useLanguage();
  const { pathname } = useLocation();
  const isPt = language === 'pt';

  const contextSuffix = pathname && pathname !== '/' ? ` (${pathname})` : '';
  const message = isPt
    ? `Olá! Vim pelo site da Octis${contextSuffix} e gostaria de falar com um consultor.`
    : `Hello! I am reaching out from the Octis website${contextSuffix} and would like to speak with an advisor.`;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        isPt
          ? 'Estamos online: falar com a Octis no WhatsApp'
          : 'We are online: chat with Octis on WhatsApp'
      }
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 print:hidden group inline-flex items-center gap-3 rounded-full bg-[#0a1d37] text-white pl-2 pr-4 py-2 sm:pl-2.5 sm:pr-5 sm:py-2.5 border border-white/15 shadow-[0_14px_34px_rgba(10,29,55,0.32)] hover:bg-[#102a4d] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(10,29,55,0.38)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2"
    >
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm group-hover:scale-105 transition-transform duration-200">
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
          className="h-5 w-5"
        >
          <path d="M16.002 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.2 28.8l6.58-1.724a12.74 12.74 0 0 0 6.222 1.616h.006c7.056 0 12.794-5.742 12.794-12.8 0-3.42-1.332-6.634-3.75-9.052A12.716 12.716 0 0 0 16.002 3.2zm0 23.332h-.004a10.6 10.6 0 0 1-5.402-1.48l-.388-.23-3.904 1.024 1.042-3.806-.252-.4a10.556 10.556 0 0 1-1.622-5.64c0-5.844 4.756-10.6 10.606-10.6 2.832 0 5.492 1.104 7.494 3.108a10.532 10.532 0 0 1 3.104 7.496c-.002 5.846-4.758 10.528-10.674 10.528zm5.814-7.938c-.318-.16-1.884-.93-2.176-1.036-.292-.106-.504-.16-.716.16-.212.318-.822 1.036-1.008 1.248-.186.212-.372.24-.69.08-.318-.16-1.344-.496-2.56-1.58-.946-.844-1.586-1.886-1.772-2.204-.186-.318-.02-.49.14-.65.144-.142.318-.372.478-.558.16-.186.212-.318.318-.53.106-.212.054-.398-.026-.558-.08-.16-.716-1.726-.982-2.364-.258-.62-.522-.536-.716-.546l-.61-.01c-.212 0-.558.08-.85.398-.292.318-1.114 1.09-1.114 2.656s1.14 3.08 1.3 3.292c.16.212 2.244 3.428 5.438 4.806.76.328 1.352.524 1.814.67.762.242 1.456.208 2.004.126.612-.092 1.884-.77 2.15-1.514.266-.744.266-1.382.186-1.514-.08-.132-.292-.212-.61-.372z" />
        </svg>
        <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400 ring-2 ring-[#0a1d37]" />
        </span>
      </span>

      <span className="flex flex-col text-left">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-emerald-300 leading-none">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          {isPt ? 'Estamos online' : "We're online"}
        </span>
        <span className="mt-1 text-[13px] font-semibold text-white leading-none">
          {isPt ? 'Falar no WhatsApp' : 'Chat on WhatsApp'}
        </span>
      </span>
    </a>
  );
}
