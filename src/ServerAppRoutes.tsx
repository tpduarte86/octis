/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { ScrollToTop } from './components/ScrollToTop';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

// Eager imports for synchronous SSG prerendering
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { TenantRepresentationPage } from './pages/TenantRepresentationPage';
import { SaleAndLeasebackPage } from './pages/SaleAndLeasebackPage';
import { BuiltToSuitPage } from './pages/BuiltToSuitPage';
import { PropertiesPage } from './pages/PropertiesPage';
import { TrackRecordPage } from './pages/TrackRecordPage';
import { RedditArticlesPage } from './pages/RedditArticlesPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { RedditQuestionsPage } from './pages/RedditQuestionsPage';
import { ContactPage } from './pages/ContactPage';
import { BuildingsDirectoryPage } from './pages/BuildingsDirectoryPage';
import { BuildingDetailPage } from './pages/BuildingDetailPage';
import { OfficeLeasingPage } from './pages/OfficeLeasingPage';
import { WarehouseLeasingPage } from './pages/WarehouseLeasingPage';
import { BondedIndustrialZonePage } from './pages/BondedIndustrialZonePage';
import { SellLandToDeveloperPage } from './pages/SellLandToDeveloperPage';
import { CorridorHubPage } from './pages/CorridorHubPage';
import { OfficeSimulatorPage } from './pages/OfficeSimulatorPage';
import { PaulistaPresentationPage } from './pages/PaulistaPresentationPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsOfUsePage } from './pages/TermsOfUsePage';
import { NotFoundPage } from './pages/NotFoundPage';

export function ServerAppRoutes() {
  const { pathname } = useLocation();
  const isStandalonePresentation = pathname.startsWith('/estudos/');

  return (
    <LanguageProvider>
      <ScrollToTop />
      <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-[#0a1d37] selection:text-white flex flex-col justify-between">
        {!isStandalonePresentation && <Header />}
        <main className="flex-grow">
          <Suspense fallback={<div className="min-h-screen bg-white" />}>
            <Routes>
              {/* Home Page */}
              <Route path="/" element={<HomePage />} />

              {/* Dedicated Institutional Pages */}
              <Route path="/quem-somos" element={<AboutPage />} />
              <Route path="/sobre" element={<Navigate to="/quem-somos" replace />} />

              <Route path="/servicos" element={<ServicesPage />} />

              {/* Dedicated Service Pages with SEO-optimized Slugs */}
              <Route path="/servicos/tenant-representation" element={<TenantRepresentationPage />} />
              <Route path="/servicos/funding-imobiliario-antecipacao-recebiveis-cri" element={<ServiceDetailPage slug="funding-imobiliario-antecipacao-recebiveis-cri" />} />
              <Route path="/servicos/renegociacao-de-contratos-de-aluguel" element={<ServiceDetailPage slug="renegociacao-de-contratos-de-aluguel" />} />
              <Route path="/servicos/compra-e-venda-de-imoveis" element={<ServiceDetailPage slug="compra-e-venda-de-imoveis" />} />
              <Route path="/servicos/sale-and-leaseback" element={<SaleAndLeasebackPage />} />
              <Route path="/servicos/built-to-suit" element={<BuiltToSuitPage />} />
              <Route path="/servicos/socios-investidores-e-parcerias" element={<ServiceDetailPage slug="socios-investidores-e-parcerias" />} />

              {/* SEO Aliases & Short Redirects for Services */}
              <Route path="/tenant-representation" element={<Navigate to="/servicos/tenant-representation" replace />} />
              <Route path="/servicos/representacao-de-inquilinos" element={<Navigate to="/servicos/tenant-representation" replace />} />
              <Route path="/servicos/representacao-de-ocupantes" element={<Navigate to="/servicos/tenant-representation" replace />} />
              <Route path="/servicos/aluguel-comercial-busca-de-imoveis" element={<Navigate to="/servicos/tenant-representation" replace />} />
              <Route path="/servicos/cri" element={<Navigate to="/servicos/funding-imobiliario-antecipacao-recebiveis-cri" replace />} />
              <Route path="/servicos/financiamento-obras-cri" element={<Navigate to="/servicos/funding-imobiliario-antecipacao-recebiveis-cri" replace />} />
              <Route path="/servicos/financiamento-de-obras" element={<Navigate to="/servicos/funding-imobiliario-antecipacao-recebiveis-cri" replace />} />
              <Route path="/servicos/aluguel-comercial" element={<Navigate to="/servicos/tenant-representation" replace />} />
              <Route path="/servicos/locacao-comercial" element={<Navigate to="/servicos/tenant-representation" replace />} />
              <Route path="/servicos/renegociacao-aluguel" element={<Navigate to="/servicos/renegociacao-de-contratos-de-aluguel" replace />} />
              <Route path="/servicos/renegociacao-contratos" element={<Navigate to="/servicos/renegociacao-de-contratos-de-aluguel" replace />} />
              <Route path="/servicos/revisao-aluguel" element={<Navigate to="/servicos/renegociacao-de-contratos-de-aluguel" replace />} />
              <Route path="/servicos/compra-e-venda" element={<Navigate to="/servicos/compra-e-venda-de-imoveis" replace />} />
              <Route path="/servicos/sale-leaseback" element={<Navigate to="/servicos/sale-and-leaseback" replace />} />
              <Route path="/servicos/slb" element={<Navigate to="/servicos/sale-and-leaseback" replace />} />
              <Route path="/servicos/vender-e-alugar" element={<Navigate to="/servicos/sale-and-leaseback" replace />} />
              <Route path="/built-to-suit" element={<Navigate to="/servicos/built-to-suit" replace />} />
              <Route path="/build-to-suit" element={<Navigate to="/servicos/built-to-suit" replace />} />
              <Route path="/servicos/build-to-suit" element={<Navigate to="/servicos/built-to-suit" replace />} />
              <Route path="/servicos/bts" element={<Navigate to="/servicos/built-to-suit" replace />} />
              <Route path="/servicos/parcerias-terrenos" element={<Navigate to="/servicos/socios-investidores-e-parcerias" replace />} />

              {/* Dynamic Fallback for /servicos/:slug */}
              <Route path="/servicos/:slug" element={<ServiceDetailPage />} />

              <Route path="/imoveis" element={<PropertiesPage />} />
              <Route path="/alugar-escritorio-sao-paulo" element={<OfficeLeasingPage />} />
              <Route path="/alugar-escritorio" element={<Navigate to="/alugar-escritorio-sao-paulo" replace />} />
              <Route path="/imovel-corporativo-sao-paulo" element={<Navigate to="/alugar-escritorio-sao-paulo" replace />} />
              <Route path="/alugar-galpao-logistico" element={<WarehouseLeasingPage />} />
              <Route path="/alugar-galpao" element={<Navigate to="/alugar-galpao-logistico" replace />} />
              <Route path="/galpao-logistico" element={<Navigate to="/alugar-galpao-logistico" replace />} />
              <Route path="/zona-alfandegada-industrial" element={<BondedIndustrialZonePage />} />
              <Route path="/area-alfandegada-industrial" element={<Navigate to="/zona-alfandegada-industrial" replace />} />
              <Route path="/free-zone-industrial-brasil" element={<Navigate to="/zona-alfandegada-industrial" replace />} />
              <Route path="/entreposto-industrial" element={<Navigate to="/zona-alfandegada-industrial" replace />} />
              <Route path="/vender-terreno-para-construtora" element={<SellLandToDeveloperPage />} />
              <Route path="/vender-casa-para-construtora" element={<Navigate to="/vender-terreno-para-construtora" replace />} />
              <Route path="/vender-imovel-para-construtora" element={<Navigate to="/vender-terreno-para-construtora" replace />} />
              <Route path="/vender-imovel-para-incorporadora" element={<Navigate to="/vender-terreno-para-construtora" replace />} />
              <Route path="/venda-de-terreno-para-construtora" element={<Navigate to="/vender-terreno-para-construtora" replace />} />
              <Route path="/construtora-que-compra-terreno" element={<Navigate to="/vender-terreno-para-construtora" replace />} />
              <Route path="/construtora-que-compra-casas" element={<Navigate to="/vender-terreno-para-construtora" replace />} />
              <Route path="/alugar-escritorio-faria-lima" element={<CorridorHubPage slug="alugar-escritorio-faria-lima" />} />
              <Route path="/alugar-escritorio-paulista-jardins" element={<CorridorHubPage slug="alugar-escritorio-paulista-jardins" />} />
              <Route path="/alugar-escritorio-itaim-bibi" element={<CorridorHubPage slug="alugar-escritorio-itaim-bibi" />} />
              <Route path="/alugar-escritorio-vila-olimpia" element={<CorridorHubPage slug="alugar-escritorio-vila-olimpia" />} />
              <Route path="/alugar-escritorio-berrini-chucri-zaidan" element={<CorridorHubPage slug="alugar-escritorio-berrini-chucri-zaidan" />} />
              <Route path="/alugar-galpao-cajamar" element={<CorridorHubPage slug="alugar-galpao-cajamar" />} />
              <Route path="/alugar-galpao-guarulhos" element={<CorridorHubPage slug="alugar-galpao-guarulhos" />} />
              <Route path="/alugar-galpao-extrema-mg" element={<CorridorHubPage slug="alugar-galpao-extrema-mg" />} />
              <Route path="/simulador-escritorio" element={<OfficeSimulatorPage />} />
              <Route path="/simulador" element={<Navigate to="/simulador-escritorio" replace />} />
              <Route path="/calculadora-escritorio" element={<Navigate to="/simulador-escritorio" replace />} />
              <Route path="/edificios" element={<BuildingsDirectoryPage />} />
              <Route path="/edificios/auri-plaza-faria-lima" element={<Navigate to="/edificios/auri-faria-lima" replace />} />
              <Route path="/auri-plaza-faria-lima" element={<Navigate to="/edificios/auri-faria-lima" replace />} />
              <Route path="/edificios/:slug" element={<BuildingDetailPage />} />

              <Route path="/experiencia" element={<TrackRecordPage />} />
              <Route path="/lideranca" element={<Navigate to="/experiencia" replace />} />

              {/* Reddit Community & Knowledge Hub */}
              <Route path="/reddit" element={<RedditArticlesPage />} />
              <Route path="/reddit/:id" element={<ArticleDetailPage />} />

              {/* Aliases for Articles and Blog */}
              <Route path="/artigos" element={<Navigate to="/reddit" replace />} />
              <Route path="/artigos/:id" element={<ArticleDetailPage />} />

              <Route path="/blog" element={<Navigate to="/reddit" replace />} />
              <Route path="/blog/:id" element={<ArticleDetailPage />} />

              <Route path="/duvidas-reddit" element={<RedditQuestionsPage />} />
              <Route path="/faq" element={<Navigate to="/duvidas-reddit" replace />} />

              {/* Contact Page */}
              <Route path="/contato" element={<ContactPage />} />

              {/* Legal & LGPD Pages */}
              <Route path="/politica-de-privacidade" element={<PrivacyPolicyPage />} />
              <Route path="/privacidade" element={<Navigate to="/politica-de-privacidade" replace />} />
              <Route path="/privacy-policy" element={<Navigate to="/politica-de-privacidade" replace />} />
              <Route path="/termos-de-uso" element={<TermsOfUsePage />} />
              <Route path="/termos" element={<Navigate to="/termos-de-uso" replace />} />
              <Route path="/terms-of-use" element={<Navigate to="/termos-de-uso" replace />} />

              {/* Unlisted Client Presentations (noindex, standalone chrome) */}
              <Route path="/estudos/paulista-2000m2" element={<PaulistaPresentationPage />} />

              {/* Proper 404 Page to prevent Soft-404 and duplicate indexing errors */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
        {!isStandalonePresentation && <Footer />}
        {!isStandalonePresentation && <FloatingWhatsApp />}
      </div>
    </LanguageProvider>
  );
}
