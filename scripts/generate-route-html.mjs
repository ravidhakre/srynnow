import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_ORIGIN, ROUTE_SEO, buildRouteStructuredData } from '../src/data/seoMetadata.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');
const baseHtmlPath = path.join(distDir, 'index.html');

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function applyRouteMeta(templateHtml, routeConfig) {
  const canonicalUrl = `${SITE_ORIGIN}${routeConfig.path === '/' ? '/' : routeConfig.path}`;
  const absoluteImage = `${SITE_ORIGIN}${routeConfig.image}`;
  const routeSchema = buildRouteStructuredData(routeConfig);
  const routeSchemaTag = `    <script id="route-structured-data" type="application/ld+json">${JSON.stringify(routeSchema)}</script>`;

  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlText(routeConfig.title)}</title>`);

  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta\n      name="description"\n      content="${escapeHtmlAttr(routeConfig.description)}"\n    />`
  );

  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`
  );

  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${escapeHtmlAttr(routeConfig.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeHtmlAttr(routeConfig.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${escapeHtmlAttr(absoluteImage)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${escapeHtmlAttr(routeConfig.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeHtmlAttr(routeConfig.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${escapeHtmlAttr(absoluteImage)}" />`
  );

  // Inject or replace route-level structured data block in <head>
  if (html.includes('id="route-structured-data"')) {
    html = html.replace(
      /\s*<script id="route-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/,
      `\n${routeSchemaTag}`
    );
  } else {
    html = html.replace('</head>', `${routeSchemaTag}\n  </head>`);
  }

  return html;
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

for (const routeConfig of Object.values(ROUTE_SEO)) {
  const renderedHtml = applyRouteMeta(baseHtml, routeConfig);

  if (routeConfig.path === '/') {
    fs.writeFileSync(baseHtmlPath, renderedHtml, 'utf8');
  } else {
    const relativePath = routeConfig.path.replace(/^\/+/, '');
    const targetDir = path.join(distDir, relativePath);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), renderedHtml, 'utf8');
  }
}

console.log(`Generated static route SEO HTML for ${Object.keys(ROUTE_SEO).length} routes.`);
