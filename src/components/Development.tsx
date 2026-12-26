import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Home, Briefcase, Warehouse, Map, Check, ArrowUpRight, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations/content';

const assetIcons = [Home, Warehouse, Briefcase, Map];

export function Development({
  showHeader = true,
  showResidentialPortalLink = false,
}: {
  showHeader?: boolean;
  showResidentialPortalLink?: boolean;
}) {
  const { language } = useLanguage();
  const t = translations[language].development;

  return (
    <section id="development" className="py-20 md:py-28 bg-[#f8fafc] text-gray-900 border-t border-gray-200 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {showHeader ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14 md:mb-18 max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {t.badge}
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mb-4 leading-tight font-normal">
              {t.title}
            </h2>
            <p className="text-gray-600 text-base md:text-lg font-light leading-relaxed">
              {t.subtitle}
            </p>
          </motion.div>
        ) : (
          <h2 className="sr-only">{t.title}</h2>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.items.map((item, idx) => {
            const Icon = assetIcons[idx % assetIcons.length];
            const isResidential = idx === 0;
            return (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="bg-white border border-gray-200 p-7 flex flex-col justify-between hover:border-[#0a1d37] hover:shadow-md transition-all duration-200"
              >
                <div>
                  <div className="w-12 h-12 bg-gray-50 border border-gray-100 flex items-center justify-center mb-5 text-[#0a1d37]">
                    <Icon className="w-6 h-6 stroke-[1.8]" />
                  </div>
                  
                  <span className="text-[11px] text-[#c59b27] uppercase tracking-wider block font-semibold mb-1">
                    {item.scope}
                  </span>

                  <h3 className="text-xl font-serif mb-3 text-gray-900 font-normal">
                    {item.title}
                  </h3>
                  
                  <p className="text-gray-600 font-light leading-relaxed mb-6 text-xs sm:text-sm">
                    {item.description}
                  </p>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <span className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold block mb-2">
                    {t.examplesLabel}
                  </span>
                  <ul className="space-y-1.5 text-xs text-gray-600 font-light">
                    {item.types.map((type) => (
                      <li key={type} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#c59b27] shrink-0 mt-0.5" />
                        <span>{type}</span>
                      </li>
                    ))}
                  </ul>

                  {showResidentialPortalLink && isResidential && (
                    <div className="mt-4 pt-3 border-t border-gray-100">
                      <a
                        href="https://prontoapto.com.br"
                        target="_blank"
                        rel="noopener"
                        className="group inline-flex items-center gap-1 text-[11px] text-gray-500 hover:text-[#0a1d37] font-light transition-colors duration-150"
                      >
                        <span>
                          {t.residentialPortalPrefix}
                          <span className="font-medium text-gray-700 group-hover:text-[#0a1d37] underline decoration-gray-300 group-hover:decoration-[#c59b27] underline-offset-2 transition-colors">
                            {t.residentialPortalDomain}
                          </span>
                        </span>
                        <ArrowUpRight className="w-3 h-3 text-gray-400 group-hover:text-[#c59b27] shrink-0 transition-colors" />
                      </a>
                    </div>
                  )}

                  {idx === 1 && (
                    <div className="mt-4 pt-3 border-t border-gray-100 flex flex-col gap-2">
                      <Link
                        to="/alugar-galpao-logistico"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0a1d37] hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en' ? 'Rent Logistics Warehouse' : 'Alugar Galpão Logístico'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <div className="flex flex-wrap gap-x-2.5 gap-y-1 text-[11px] text-gray-500">
                        <Link to="/alugar-galpao-guarulhos" className="hover:text-[#0a1d37] underline decoration-gray-300 underline-offset-2 transition-colors">
                          {language === 'en' ? 'Guarulhos' : 'Galpão em Guarulhos'}
                        </Link>
                        <Link to="/alugar-galpao-cajamar" className="hover:text-[#0a1d37] underline decoration-gray-300 underline-offset-2 transition-colors">
                          Cajamar
                        </Link>
                        <Link to="/alugar-galpao-extrema-mg" className="hover:text-[#0a1d37] underline decoration-gray-300 underline-offset-2 transition-colors">
                          Extrema (MG)
                        </Link>
                      </div>
                    </div>
                  )}

                  {idx === 2 && (
                    <div className="mt-4 pt-3 border-t border-gray-100 flex flex-col gap-2">
                      <Link
                        to="/alugar-escritorio-sao-paulo"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0a1d37] hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en' ? 'Rent Office in SP' : 'Alugar Escritório em São Paulo'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <div className="flex flex-wrap gap-x-2.5 gap-y-1 text-[11px] text-gray-500">
                        <Link to="/alugar-escritorio-faria-lima" className="hover:text-[#0a1d37] underline decoration-gray-300 underline-offset-2 transition-colors">
                          Faria Lima
                        </Link>
                        <Link to="/alugar-escritorio-itaim-bibi" className="hover:text-[#0a1d37] underline decoration-gray-300 underline-offset-2 transition-colors">
                          Itaim Bibi
                        </Link>
                        <Link to="/alugar-escritorio-vila-olimpia" className="hover:text-[#0a1d37] underline decoration-gray-300 underline-offset-2 transition-colors">
                          Vila Olímpia
                        </Link>
                        <Link to="/alugar-escritorio-paulista-jardins" className="hover:text-[#0a1d37] underline decoration-gray-300 underline-offset-2 transition-colors">
                          Av. Paulista
                        </Link>
                        <Link to="/alugar-escritorio-berrini-chucri-zaidan" className="hover:text-[#0a1d37] underline decoration-gray-300 underline-offset-2 transition-colors">
                          Berrini
                        </Link>
                      </div>
                      <Link
                        to="/edificios"
                        className="inline-flex items-center gap-1 text-[11px] text-gray-500 hover:text-[#0a1d37] transition-colors"
                      >
                        {language === 'en' ? 'Browse SP corporate buildings' : 'Ver edifícios corporativos em SP'}
                      </Link>
                    </div>
                  )}

                  {idx === 3 && (
                    <div className="mt-4 pt-3 border-t border-gray-100 flex flex-col gap-2">
                      <Link
                        to="/servicos/socios-investidores-e-parcerias"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0a1d37] hover:text-[#c59b27] transition-colors"
                      >
                        {language === 'en' ? 'Land Swaps & Partners' : 'Sócios e Permutas'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        to="/vender-terreno-para-construtora"
                        className="inline-flex items-center gap-1 text-[11px] text-gray-600 hover:text-[#0a1d37] underline decoration-gray-300 underline-offset-2 transition-colors"
                      >
                        {language === 'en'
                          ? 'Sell land or house to a developer'
                          : 'Vender terreno ou casa para construtora'}
                      </Link>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
