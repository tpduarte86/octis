import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Mail, MapPin, PhoneCall } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations/content';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Footer() {
  const { language } = useLanguage();
  const t = translations[language].footer;
  const nav = translations[language].header.nav;

  const footerNav = [
    { name: nav.home, path: '/' },
    { name: language === 'en' ? 'About Us' : 'Quem Somos', path: '/quem-somos' },
    { name: nav.services, path: '/servicos' },
    { name: nav.development, path: '/imoveis' },
    { name: language === 'en' ? 'Corporate Buildings' : 'Edifícios Corporativos', path: '/edificios' },
    { name: nav.leadership, path: '/experiencia' },
    { name: nav.redditArticles, path: '/reddit' },
    { name: nav.redditFaq, path: '/duvidas-reddit' },
    { name: nav.contact, path: '/contato' },
  ];

  return (
    <footer className="bg-[#061224] border-t border-slate-800 text-gray-300 py-16 print:hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-14">
          
          {/* Brand & Summary */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5 inline-flex" aria-label="Octis Real Estate - Home">
              <img
                src="/octis-real-estate-logo-mark-branco.png"
                alt={
                  language === 'en'
                    ? 'Octis Real Estate white logo — Corporate Real Estate Advisory'
                    : 'Logo branco Octis Real Estate — Consultoria Imobiliária Corporativa'
                }
                width={32}
                height={32}
                className="w-8 h-8 object-contain shrink-0"
              />
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-tight text-white leading-none">
                  OCTIS
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-slate-400 font-sans font-semibold mt-0.5">
                  Real Estate
                </span>
              </div>
            </Link>
            <p className="font-light text-sm max-w-md text-gray-300 mb-6 leading-relaxed">
              {t.description}
            </p>
            <div className="flex flex-col gap-2.5 text-xs text-gray-300 mb-6">
              <span className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                <span>
                  Av. Brigadeiro Faria Lima, 1811, Sala 1119 - São Paulo, SP{' '}
                  <span className="text-slate-400">({t.location})</span>
                </span>
              </span>
              <span className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#c59b27] shrink-0" />
                <span>CNPJ: 69.877.239/0001-40 | CRECI nº 56115-J</span>
              </span>
              <span className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#c59b27] shrink-0" />
                contato@octis.com.br
              </span>
              <a
                href="https://wa.me/5511995418189"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-300 hover:text-[#c59b27] transition-colors w-fit"
              >
                <PhoneCall className="w-4 h-4 text-[#c59b27] shrink-0" />
                +55 11 99541-8189 (WhatsApp)
              </a>
            </div>
            
            {/* Language Switcher in Footer */}
            <div>
              <span className="text-[11px] uppercase tracking-wider text-gray-400 block mb-2 font-medium">
                {language === 'pt' ? 'Idioma do Site:' : 'Website Language:'}
              </span>
              <LanguageSwitcher />
            </div>
          </div>
          
          {/* Nav Links */}
          <div>
            <p className="text-white font-serif text-base mb-4 border-b border-slate-800 pb-2">
              {t.navTitle}
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {footerNav.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Solutions Links */}
          <div>
            <p className="text-white font-serif text-base mb-4 border-b border-slate-800 pb-2">
              {t.solutionsTitle}
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link to="/alugar-escritorio-sao-paulo" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  {language === 'en' ? 'Rent Office in São Paulo' : 'Alugar Escritório em São Paulo'}
                </Link>
              </li>
              <li>
                <Link to="/simulador-escritorio" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  {language === 'en' ? 'Office Cost Simulator (SP)' : 'Simulador de Custos de Escritório'}
                </Link>
              </li>
              <li>
                <Link to="/alugar-galpao-logistico" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  {language === 'en' ? 'Rent Logistics Warehouse' : 'Alugar Galpão Logístico'}
                </Link>
              </li>
              <li>
                <Link to="/zona-alfandegada-industrial" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  {language === 'en' ? 'Bonded Industrial Zone (Free Zone)' : 'Zona Alfandegada Industrial (Free Zone)'}
                </Link>
              </li>
              <li>
                <Link to="/servicos/tenant-representation" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  Tenant Representation
                </Link>
              </li>
              <li>
                <Link to="/servicos/funding-imobiliario-antecipacao-recebiveis-cri" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  {language === 'en' ? 'CRI Debt & Receivables' : 'Funding & Emissão de CRI'}
                </Link>
              </li>
              <li>
                <Link to="/servicos/renegociacao-de-contratos-de-aluguel" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  {language === 'en' ? 'Lease Contract Renegotiation' : 'Renegociação de Aluguel'}
                </Link>
              </li>
              <li>
                <Link to="/servicos/compra-e-venda-de-imoveis" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  {language === 'en' ? 'Property Brokerage' : 'Compra e Venda de Imóveis'}
                </Link>
              </li>
              <li>
                <Link to="/servicos/sale-and-leaseback" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  {language === 'en' ? 'Sale & Leaseback' : 'Sale & Leaseback'}
                </Link>
              </li>
              <li>
                <Link to="/servicos/built-to-suit" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  Built to Suit (BTS)
                </Link>
              </li>
              <li>
                <Link to="/servicos/socios-investidores-e-parcerias" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  {language === 'en' ? 'Equity Partners & Land Swaps' : 'Sócios Investidores & Permutas'}
                </Link>
              </li>
              <li>
                <Link to="/vender-terreno-para-construtora" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  {language === 'en' ? 'Sell Land or House to Developer' : 'Vender Terreno ou Casa para Construtora'}
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Regional Corridors Strip (Money Hub Internal Linking) */}
        <div className="border-t border-slate-800/80 pt-8 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-white font-serif text-sm mb-3">
                {language === 'en'
                  ? 'Corporate Office Corridors (São Paulo)'
                  : 'Escritórios para Alugar por Região (SP)'}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
                <Link to="/alugar-escritorio-faria-lima" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  {language === 'en' ? 'Offices on Faria Lima' : 'Alugar Escritório na Faria Lima'}
                </Link>
                <Link to="/alugar-escritorio-itaim-bibi" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  {language === 'en' ? 'Offices in Itaim Bibi' : 'Alugar Escritório no Itaim Bibi'}
                </Link>
                <Link to="/alugar-escritorio-vila-olimpia" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  {language === 'en' ? 'Offices in Vila Olímpia' : 'Alugar Escritório na Vila Olímpia'}
                </Link>
                <Link to="/alugar-escritorio-paulista-jardins" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  {language === 'en' ? 'Offices on Paulista Avenue' : 'Alugar Escritório na Av. Paulista'}
                </Link>
                <Link to="/alugar-escritorio-berrini-chucri-zaidan" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  {language === 'en' ? 'Offices in Berrini & Chucri Zaidan' : 'Alugar Escritório na Berrini'}
                </Link>
              </div>
            </div>
            <div>
              <p className="text-white font-serif text-sm mb-3">
                {language === 'en'
                  ? 'Logistics Warehouse Corridors'
                  : 'Galpões Logísticos para Alugar por Polo'}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
                <Link to="/alugar-galpao-guarulhos" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  {language === 'en' ? 'Warehouses for Lease in Guarulhos' : 'Galpão para Alugar em Guarulhos'}
                </Link>
                <Link to="/alugar-galpao-cajamar" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  {language === 'en' ? 'Warehouses for Lease in Cajamar' : 'Galpão Logístico em Cajamar'}
                </Link>
                <Link to="/alugar-galpao-extrema-mg" className="text-gray-300 hover:text-[#c59b27] transition-colors font-light">
                  {language === 'en' ? 'Warehouses for Lease in Extrema (MG)' : 'Galpão Logístico em Extrema (MG)'}
                </Link>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-light">
          <p>
            © {new Date().getFullYear()} {t.copyright} | CNPJ 69.877.239/0001-40 | CRECI 56115-J
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link
              to="/politica-de-privacidade"
              className="text-slate-300 hover:text-[#c59b27] transition-colors"
            >
              {language === 'en' ? 'Privacy Policy (LGPD)' : 'Política de Privacidade'}
            </Link>
            <Link
              to="/termos-de-uso"
              className="text-slate-300 hover:text-[#c59b27] transition-colors"
            >
              {language === 'en' ? 'Terms of Use' : 'Termos de Uso'}
            </Link>
            <span className="text-slate-500 hidden sm:inline">|</span>
            <span>{t.locationDetail}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
