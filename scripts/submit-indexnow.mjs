import { SITE_ORIGIN, ROUTE_SEO } from '../src/data/seoMetadata.js';

const INDEXNOW_KEY = '76211064bc3d43b799dcbf2d8ea95fdf';
const HOST = 'www.sryn.online';
const KEY_LOCATION = `${SITE_ORIGIN}/${INDEXNOW_KEY}.txt`;

const urlList = Object.values(ROUTE_SEO).map(
  (route) => `${SITE_ORIGIN}${route.path === '/' ? '/' : route.path}`
);

const payload = {
  host: HOST,
  key: INDEXNOW_KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

console.log(`Submitting ${urlList.length} URLs to IndexNow (Bing / Yandex / participating engines)...`);

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
  },
  body: JSON.stringify(payload),
});

const text = await response.text();
console.log(`HTTP Status: ${response.status} ${response.statusText}`);
if (text) {
  console.log(`Response: ${text}`);
}

if (response.status === 200 || response.status === 202) {
  console.log('Success: URLs submitted to IndexNow.');
} else {
  console.error(
    'Submission was not accepted. Verify that ' + KEY_LOCATION + ' is publicly accessible first.'
  );
  process.exit(1);
}
