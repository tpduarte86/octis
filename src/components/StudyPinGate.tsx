import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Lock, MessageCircle } from 'lucide-react';
import { PAULISTA_STUDY_META } from '../data/paulistaPresentationData';

const EXPECTED_PIN_HASH = '5963696a';
export const PAULISTA_STUDY_SESSION_KEY = 'octis_study_paulista_2000m2_unlocked';

function hashPin(pin: string): string {
  const input = `octis-paulista-2000m2:${pin}`;
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

interface StudyPinGateProps {
  onUnlock: () => void;
}

export function StudyPinGate({ onUnlock }: StudyPinGateProps) {
  const [digits, setDigits] = useState<string[]>(['', '', '', '']);
  const [error, setError] = useState<string | null>(null);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const verifyCode = (code: string) => {
    if (code.length < 4) {
      setError('Informe os 4 dígitos do PIN para acessar o estudo.');
      return;
    }

    if (hashPin(code) === EXPECTED_PIN_HASH) {
      setError(null);
      try {
        window.sessionStorage.setItem(PAULISTA_STUDY_SESSION_KEY, '1');
      } catch {
        // Ignore storage restrictions in private browsing contexts
      }
      onUnlock();
      return;
    }

    setError('PIN incorreto. Verifique o código informado pela Octis e tente novamente.');
    setDigits(['', '', '', '']);
    requestAnimationFrame(() => {
      inputRefs.current[0]?.focus();
    });
  };

  const handleDigitChange = (index: number, rawValue: string) => {
    const cleaned = rawValue.replace(/\D/g, '');
    setError(null);

    if (!cleaned) {
      setDigits((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    // Support paste or fast multi-digit entry
    if (cleaned.length > 1) {
      const next = ['', '', '', ''];
      for (let i = 0; i < Math.min(4, cleaned.length); i += 1) {
        next[i] = cleaned[i];
      }
      setDigits(next);
      if (cleaned.length >= 4) {
        verifyCode(next.join(''));
      } else {
        inputRefs.current[Math.min(3, cleaned.length)]?.focus();
      }
      return;
    }

    const next = [...digits];
    next[index] = cleaned;
    setDigits(next);

    if (index < 3) {
      inputRefs.current[index + 1]?.focus();
    } else {
      const fullCode = next.join('');
      if (fullCode.length === 4) {
        verifyCode(fullCode);
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      e.preventDefault();
      const next = [...digits];
      next[index - 1] = '';
      setDigits(next);
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 3) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4);
    if (!pasted) return;
    const next = ['', '', '', ''];
    for (let i = 0; i < pasted.length; i += 1) {
      next[i] = pasted[i];
    }
    setDigits(next);
    setError(null);
    if (pasted.length === 4) {
      verifyCode(pasted);
    } else {
      inputRefs.current[Math.min(3, pasted.length)]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifyCode(digits.join(''));
  };

  const whatsappHelpUrl = `https://wa.me/${PAULISTA_STUDY_META.whatsappNumber}?text=${encodeURIComponent(
    'Olá Thiago, gostaria de confirmar o PIN de acesso para a apresentação Região Paulista acima de 2.000 m².'
  )}`;

  return (
    <div className="min-h-screen bg-[#f8fafc] bg-cbre-grid text-slate-900 font-sans flex flex-col">
      {/* Clean Minimal Institutional Top Bar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          <span className="text-lg font-bold tracking-tight text-[#0a1d37] whitespace-nowrap shrink-0 font-serif">
            OCTIS REAL ESTATE
          </span>
          <span className="text-xs text-slate-500 hidden sm:inline">
            Apresentação confidencial · Tenant Representation
          </span>
        </div>
      </header>

      {/* Centered PIN Access Card */}
      <main className="flex-1 flex items-center justify-center px-4 py-12 sm:py-16">
        <div className="w-full max-w-md bg-white border border-slate-200 p-7 sm:p-10">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Lock className="w-3.5 h-3.5 text-[#c59b27] shrink-0" />
            <span>Acesso restrito</span>
            <span aria-hidden="true">·</span>
            <span>{PAULISTA_STUDY_META.updatedLabel}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-semibold text-[#0a1d37] mt-3 leading-tight">
            Região Paulista acima de 2.000 m²
          </h1>

          <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
            Digite o PIN de 4 dígitos fornecido pela Octis Real Estate para visualizar o estudo
            comparativo, mapa, plantas e mapas de implantação.
          </p>

          <form onSubmit={handleSubmit} className="mt-7">
            <label
              htmlFor="study-pin-0"
              className="block text-xs font-medium text-slate-600 mb-3"
            >
              PIN de acesso (4 dígitos)
            </label>

            <div className="grid grid-cols-4 gap-3">
              {digits.map((digit, idx) => (
                <input
                  key={idx}
                  id={`study-pin-${idx}`}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="password"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={4}
                  autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                  value={digit}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  onPaste={handlePaste}
                  aria-label={`Dígito ${idx + 1} do PIN`}
                  className={`h-14 w-full text-center text-2xl font-mono font-semibold text-[#0a1d37] bg-[#f8fafc] border transition-colors focus:outline-none focus:bg-white ${
                    error
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-slate-300 focus:border-[#0a1d37]'
                  }`}
                />
              ))}
            </div>

            {error && (
              <p role="alert" className="text-xs text-red-700 mt-3 leading-relaxed">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#0a1d37] text-white hover:bg-[#122b4f] transition-colors cursor-pointer btn-navy"
              data-button-navy="true"
            >
              Acessar apresentação
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-7 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
            <span>{PAULISTA_STUDY_META.advisorName}</span>
            <a
              href={whatsappHelpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#0a1d37] hover:text-[#996515] underline underline-offset-4 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Solicitar PIN
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
