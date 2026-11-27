// Générateur du site Fidel Domotique.
// Utilisation : node build/build.mjs   (aucune dépendance requise)
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { ROOT, SITE, layout, icon, img } from "./lib.mjs";

import accueil from "./pages/accueil.mjs";
import ccm from "./pages/ccm.mjs";
import industriel from "./pages/industriel.mjs";
import alimentaire from "./pages/alimentaire.mjs";
import agricole from "./pages/agricole.mjs";
import residentiel from "./pages/residentiel.mjs";
import projets from "./pages/projets.mjs";
import soumission from "./pages/soumission.mjs";
import contact from "./pages/contact.mjs";
import confidentialite from "./pages/confidentialite.mjs";

const pages = [accueil, ccm, industriel, alimentaire, agricole, residentiel, projets, soumission, contact, confidentialite];

const write = (rel, content) => {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
  console.log("  ✓", rel);
};

console.log("Génération du site…");
for (const p of pages) write(p.out, layout(p));

/* Page 404 */
write(
  "404.html",
  layout({
    path: "/404.html",
    title: "Page introuvable | Fidel Domotique",
    description: "La page demandée est introuvable.",
    noindex: true,
    body: `<section class="page-hero" style="min-height:80vh;display:flex;align-items:center">
  <div class="hero-media">${img("panneau-controle-automate-programmable", "", { sizes: "100vw" })}</div>
  <div class="container hero-anim">
    <p class="eyebrow">Erreur 404</p>
    <h1>Cette page est introuvable</h1>
    <p class="lead">La page que vous cherchez a peut-être été déplacée. Voici quelques liens utiles :</p>
    <div class="btn-row"><a class="btn" href="/">Retour à l’accueil ${icon("arrow")}</a><a class="btn btn--ghost" href="/soumission/">Demander une soumission</a></div>
  </div>
</section>`,
  })
);

/* Plan du site */
const today = new Date().toISOString().slice(0, 10);
const prio = { "/": "1.0", "/soumission/": "0.9", "/politique-de-confidentialite/": "0.2" };
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE.url}${p.path}</loc><lastmod>${today}</lastmod><priority>${prio[p.path] || "0.8"}</priority></url>`).join("\n")}
</urlset>
`
);

write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

write(
  "site.webmanifest",
  JSON.stringify(
    {
      name: SITE.name,
      short_name: "Fidel",
      lang: SITE.lang,
      start_url: "/",
      display: "browser",
      background_color: "#ffffff",
      theme_color: "#0a1828",
      icons: [
        { src: "/assets/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/assets/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
    },
    null,
    2
  ) + "\n"
);

/* Redirections 301 des anciennes adresses WordPress (préserve le référencement) */
const redirects = [
  ["/services-c-c-m/", "/services-ccm/"],
  ["/blog/", "/residentiel/"],
  ["/about/", "/agricole/"],
  ["/contact-2/", "/contact/"],
];
write("_redirects", redirects.map(([a, b]) => `${a}  ${b}  301\n${a.replace(/\/$/, "")}  ${b}  301`).join("\n") + "\n");
write(
  ".htaccess",
  `# Apache : redirections, page 404, cache et compression
ErrorDocument 404 /404.html
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
RewriteCond %{HTTP_HOST} ^www\\.(.*)$ [NC]
RewriteRule ^ https://%1%{REQUEST_URI} [L,R=301]
${redirects.map(([a, b]) => `RedirectMatch 301 ^${a.replace(/\/$/, "")}/?$ ${b}`).join("\n")}

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml application/json
</IfModule>
`
);

console.log(`Terminé : ${pages.length + 1} pages générées.`);
