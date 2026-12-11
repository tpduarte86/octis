import { useState, type FormEvent } from 'react';
import { Building2, Lock, Mail, ArrowRight } from 'lucide-react';
import { supabase } from '../lib/supabase';

export function AuthGate() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (mode === 'login') {
        const { error: signInErr } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (signInErr) setError(signInErr.message);
      } else {
        const { error: signUpErr } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        });
        if (signUpErr) setError(signUpErr.message);
        else setMessage('Conta criada! Verifique seu e-mail para confirmar ou faça login.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#061224] flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
        <div className="bg-[#0a1d37] px-8 py-7 text-white border-b border-[#c59b27]/30">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#c59b27]/15 border border-[#c59b27]/50 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-[#c59b27]" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#c59b27] font-semibold">
                Octis Real Estate
              </div>
              <h1 className="text-xl font-bold tracking-tight">Octis CRM</h1>
            </div>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Originação Imobiliária, Triagem Outlook com IA e Matching de Investidores.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              E-mail corporativo
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="contato@octis.com.br"
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a1d37]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Senha</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a1d37]"
              />
            </div>
          </div>

          {error && (
            <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-3">
              {error}
            </div>
          )}
          {message && (
            <div className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0a1d37] hover:bg-[#132c4f] text-white text-sm font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-60"
          >
            {loading ? 'Autenticando...' : mode === 'login' ? 'Entrar no Octis CRM' : 'Criar acesso'}
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'login' ? 'signup' : 'login');
                setError(null);
                setMessage(null);
              }}
              className="text-xs text-slate-500 hover:text-[#0a1d37] underline cursor-pointer"
            >
              {mode === 'login' ? 'Primeiro acesso? Criar conta' : 'Já tenho conta — voltar ao login'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
