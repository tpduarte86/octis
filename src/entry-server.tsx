import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { ServerAppRoutes } from './ServerAppRoutes';
import { HeadProvider, HeadCollector, CollectedHead } from './context/HeadContext';
import { servicesData } from './data/servicesData';
import { buildingsData } from './data/buildingsData';
import { corridorsData } from './data/corridorsData';
import { translations } from './translations/content';

export interface PrerenderResult {
  html: string;
  head: CollectedHead | null;
}

export function render(url: string): PrerenderResult {
  const collector: HeadCollector = { current: null };

  const html = renderToString(
    <HeadProvider collector={collector}>
      <StaticRouter location={url}>
        <ServerAppRoutes />
      </StaticRouter>
    </HeadProvider>
  );

  return {
    html,
    head: collector.current,
  };
}

export function getStaticRoutes(): string[] {
  const baseRoutes = [
    '/',
    '/quem-somos',
    '/servicos',
    '/servicos/built-to-suit',
    '/imoveis',
    '/alugar-escritorio-sao-paulo',
    '/alugar-galpao-logistico',
    '/zona-alfandegada-industrial',
    '/vender-terreno-para-construtora',
    '/simulador-escritorio',
    '/edificios',
    '/experiencia',
    '/reddit',
    '/duvidas-reddit',
    '/contato',
    '/politica-de-privacidade',
    '/termos-de-uso',
    '/estudos/paulista-2000m2',
  ];

  const corridorRoutes = corridorsData.map((c) => `/${c.slug}`);
  const serviceRoutes = servicesData.map((s) => `/servicos/${s.slug}`);
  const buildingRoutes = buildingsData.map((b) => `/edificios/${b.slug}`);
  const articleRoutes = translations.pt.blog.articles.map((a) => `/reddit/${a.id}`);

  // Deduplicate and preserve order
  return Array.from(
    new Set([...baseRoutes, ...corridorRoutes, ...serviceRoutes, ...buildingRoutes, ...articleRoutes])
  );
}
