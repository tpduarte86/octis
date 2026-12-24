/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, type ComponentType, type ComponentProps } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { ScrollToTop } from './components/ScrollToTop';
import { PostHogPageView } from './components/PostHogPageView';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

// Keep HomePage eager so initial landing on "/" needs zero extra route chunks
import { HomePage } from './pages/HomePage';

function lazyWithPreload<T extends ComponentType<any>>(
  factory: () => Promise<{ default: T }>
) {
  let Loaded: T | null = null;
  let promise: Promise<{ default: T }> | null = null;

  const load = () => {
    if (!promise) {
      promise = factory().then((mod) => {
        Loaded = mod.default;
        return mod;
      });
    }
    return promise;
  };

  const LazyComponent = lazy(load);

  const PreloadableComponent = (props: ComponentProps<T>) => {
    if (Loaded) {
      const Resolved = Loaded;
      return <Resolved {...props} />;
    }
    return <LazyComponent {...props} />;
  };

  return Object.assign(PreloadableComponent, { preload: load });
}

// Secondary routes split into dedicated lazy chunks
const AboutPage = lazyWithPreload(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ServicesPage = lazyWithPreload(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const ServiceDetailPage = lazyWithPreload(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const TenantRepresentationPage = lazyWithPreload(() =>
  import('./pages/TenantRepresentationPage').then((m) => ({ default: m.TenantRepresentationPage }))
);
const SaleAndLeasebackPage = lazyWithPreload(() =>
  import('./pages/SaleAndLeasebackPage').then((m) => ({ default: m.SaleAndLeasebackPage }))
);
const BuiltToSuitPage = lazyWithPreload(() =>
  import('./pages/BuiltToSuitPage').then((m) => ({ default: m.BuiltToSuitPage }))
);
const PropertiesPage = lazyWithPreload(() =>
  import('./pages/PropertiesPage').then((m) => ({ default: m.PropertiesPage }))
);
const TrackRecordPage = lazyWithPreload(() =>
  import('./pages/TrackRecordPage').then((m) => ({ default: m.TrackRecordPage }))
);
const RedditArticlesPage = lazyWithPreload(() =>
  import('./pages/RedditArticlesPage').then((m) => ({ default: m.RedditArticlesPage }))
);
const ArticleDetailPage = lazyWithPreload(() =>
  import('./pages/ArticleDetailPage').then((m) => ({ default: m.ArticleDetailPage }))
);
const RedditQuestionsPage = lazyWithPreload(() =>
  import('./pages/RedditQuestionsPage').then((m) => ({ default: m.RedditQuestionsPage }))
);
const ContactPage = lazyWithPreload(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const BuildingsDirectoryPage = lazyWithPreload(() =>
  import('./pages/BuildingsDirectoryPage').then((m) => ({ default: m.BuildingsDirectoryPage }))
);
const BuildingDetailPage = lazyWithPreload(() =>
  import('./pages/BuildingDetailPage').then((m) => ({ default: m.BuildingDetailPage }))
);
const OfficeLeasingPage = lazyWithPreload(() =>
  import('./pages/OfficeLeasingPage').then((m) => ({ default: m.OfficeLeasingPage }))
);
const WarehouseLeasingPage = lazyWithPreload(() =>
  import('./pages/WarehouseLeasingPage').then((m) => ({ default: m.WarehouseLeasingPage }))
);
const BondedIndustrialZonePage = lazyWithPreload(() =>
  import('./pages/BondedIndustrialZonePage').then((m) => ({ default: m.BondedIndustrialZonePage }))
);
const SellLandToDeveloperPage = lazyWithPreload(() =>
  import('./pages/SellLandToDeveloperPage').then((m) => ({ default: m.SellLandToDeveloperPage }))
);
const CorridorHubPage = lazyWithPreload(() =>
  import('./pages/CorridorHubPage').then((m) => ({ default: m.CorridorHubPage }))
);
const OfficeSimulatorPage = lazyWithPreload(() =>
  import('./pages/OfficeSimulatorPage').then((m) => ({ default: m.OfficeSimulatorPage }))
);
const PaulistaPresentationPage = lazyWithPreload(() =>
  import('./pages/PaulistaPresentationPage').then((m) => ({ default: m.PaulistaPresentationPage }))
);
const PrivacyPolicyPage = lazyWithPreload(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsOfUsePage = lazyWithPreload(() =>
  import('./pages/TermsOfUsePage').then((m) => ({ default: m.TermsOfUsePage }))
);
const NotFoundPage = lazyWithPreload(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const CORRIDOR_SLUGS = [
  'alugar-escritorio-faria-lima',
  'alugar-escritorio-paulista-jardins',
  'alugar-escritorio-itaim-bibi',
  'alugar-escritorio-vila-olimpia',
  'alugar-escritorio-berrini-chucri-zaidan',
  'alugar-galpao-cajamar',
  'alugar-galpao-guarulhos',
  'alugar-galpao-extrema-mg',
] as const;

const CORRIDOR_PATHS = new Set<string>(CORRIDOR_SLUGS.map((s) => `/${s}`));

const TENANT_REP_PATHS = new Set([
  '/servicos/tenant-representation',
  '/tenant-representation',
  '/servicos/representacao-de-inquilinos',
  '/servicos/representacao-de-ocupantes',
  '/servicos/aluguel-comercial-busca-de-imoveis',
  '/servicos/aluguel-comercial',
  '/servicos/locacao-comercial',
]);

const SALE_LEASEBACK_PATHS = new Set([
  '/servicos/sale-and-leaseback',
  '/servicos/sale-leaseback',
  '/servicos/slb',
  '/servicos/vender-e-alugar',
]);

const BUILT_TO_SUIT_PATHS = new Set([
  '/servicos/built-to-suit',
  '/built-to-suit',
  '/build-to-suit',
  '/servicos/build-to-suit',
  '/servicos/bts',
]);

/**
 * Preloads the matching lazy route chunk prior to React hydration so direct
 * landings on prerendered subpages hydrate synchronously without a Suspense flash.
 */
export async function preloadRoute(pathname: string): Promise<void> {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (normalized === '/') return;

  if (normalized === '/quem-somos' || normalized === '/sobre') {
    await AboutPage.preload();
  } else if (normalized === '/servicos') {
    await ServicesPage.preload();
  } else if (TENANT_REP_PATHS.has(normalized)) {
    await TenantRepresentationPage.preload();
  } else if (SALE_LEASEBACK_PATHS.has(normalized)) {
    await SaleAndLeasebackPage.preload();
  } else if (BUILT_TO_SUIT_PATHS.has(normalized)) {
    await BuiltToSuitPage.preload();
  } else if (normalized.startsWith('/servicos/')) {
    await ServiceDetailPage.preload();
  } else if (normalized === '/imoveis') {
    await PropertiesPage.preload();
  } else if (
    normalized === '/alugar-escritorio-sao-paulo' ||
    normalized === '/alugar-escritorio' ||
    normalized === '/imovel-corporativo-sao-paulo'
  ) {
    await OfficeLeasingPage.preload();
  } else if (
    normalized === '/alugar-galpao-logistico' ||
    normalized === '/alugar-galpao' ||
    normalized === '/galpao-logistico'
  ) {
    await WarehouseLeasingPage.preload();
  } else if (
    normalized === '/zona-alfandegada-industrial' ||
    normalized === '/area-alfandegada-industrial' ||
    normalized === '/free-zone-industrial-brasil' ||
    normalized === '/entreposto-industrial'
  ) {
    await BondedIndustrialZonePage.preload();
  } else if (
    normalized === '/vender-terreno-para-construtora' ||
    normalized === '/vender-casa-para-construtora' ||
    normalized === '/vender-imovel-para-construtora' ||
    normalized === '/vender-imovel-para-incorporadora' ||
    normalized === '/venda-de-terreno-para-construtora' ||
    normalized === '/construtora-que-compra-terreno' ||
    normalized === '/construtora-que-compra-casas'
  ) {
    await SellLandToDeveloperPage.preload();
  } else if (CORRIDOR_PATHS.has(normalized)) {
    await CorridorHubPage.preload();
  } else if (
    normalized === '/simulador-escritorio' ||
    normalized === '/simulador' ||
    normalized === '/calculadora-escritorio'
  ) {
    await OfficeSimulatorPage.preload();
  } else if (normalized === '/edificios') {
    await BuildingsDirectoryPage.preload();
  } else if (normalized.startsWith('/edificios/')) {
    await BuildingDetailPage.preload();
  } else if (normalized === '/experiencia' || normalized === '/lideranca') {
    await TrackRecordPage.preload();
  } else if (normalized === '/reddit' || normalized === '/artigos' || normalized === '/blog') {
    await RedditArticlesPage.preload();
  } else if (
    normalized.startsWith('/reddit/') ||
    normalized.startsWith('/artigos/') ||
    normalized.startsWith('/blog/')
  ) {
    await ArticleDetailPage.preload();
  } else if (normalized === '/duvidas-reddit' || normalized === '/faq') {
    await RedditQuestionsPage.preload();
  } else if (normalized === '/contato') {
    await ContactPage.preload();
  } else if (normalized === '/estudos/paulista-2000m2') {
    await PaulistaPresentationPage.preload();
  } else if (
    normalized === '/politica-de-privacidade' ||
    normalized === '/privacidade' ||
    normalized === '/privacy-policy'
  ) {
    await PrivacyPolicyPage.preload();
  } else if (
    normalized === '/termos-de-uso' ||
    normalized === '/termos' ||
    normalized === '/terms-of-use'
  ) {
    await TermsOfUsePage.preload();
  } else {
    await NotFoundPage.preload();
  }
}

export function AppRoutes() {
  const { pathname } = useLocation();
  const isStandalonePresentation = pathname.startsWith('/estudos/');

  return (
    <LanguageProvider>
      <ScrollToTop />
      <PostHogPageView />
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

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
