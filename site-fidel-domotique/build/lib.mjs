// Outils partagés du générateur : configuration, icônes, images, gabarit.
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

/* =========================================================
   CONFIGURATION DE L'ENTREPRISE — modifier ici au besoin
   ========================================================= */
export const SITE = {
  name: "Fidel Domotique",
  url: "https://fideldomotique.com",
  email: "info@fideldomotique.com",
  emailAlt: "vpfideldomotique@gmail.com",
  // Laisser vide pour masquer. Format affiché : "450 000-0000"
  phone: "",
  // Numéros de licence / entreprise : s'affichent dans le pied de page s'ils sont remplis
  rbq: "",
  neq: "",
  address: {
    street: "6, rue du Moulin",
    city: "Warden",
    region: "QC",
    regionLong: "Québec",
    postal: "J0E 2M0",
    country: "CA",
  },
  hours: { days: "Lundi au vendredi", open: "08:00", close: "17:00", label: "8 h à 17 h" },
  founded: "2014",
  // Service d'envoi des formulaires (FormSubmit : aucun serveur requis)
  formEndpoint: "https://formsubmit.co/ajax/info@fideldomotique.com",
  lang: "fr-CA",
};

export const fullAddress = () =>
  `${SITE.address.street}, ${SITE.address.city} (${SITE.address.regionLong}) ${SITE.address.postal}`;
export const mapsUrl = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${SITE.address.street} ${SITE.address.city} QC ${SITE.address.postal}`)}`;
export const telHref = () => "tel:+1" + SITE.phone.replace(/\D/g, "");

export const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* =========================================================
   ICÔNES (SVG en ligne, trait)
   ========================================================= */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  close: '<path d="M18 6L6 18M6 6l12 12"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
  sms: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  report: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  panel: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="1.5"/><circle cx="12" cy="8" r="1.5"/><path d="M7 14h10M7 17h6"/>',
  factory: '<path d="M2 20h20M4 20V9l5 3V9l5 3V5h6v15"/><path d="M8 16h2M14 16h2"/>',
  gauge: '<path d="M12 14l4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',
  snow: '<path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1L19.1 4.9"/>',
  wind: '<path d="M9.6 4.6A2 2 0 1 1 11 8H2M12.6 19.4A2 2 0 1 0 14 16H2M17.5 8a2.5 2.5 0 1 1 2 4H2"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
  drop: '<path d="M12 2.7l5.7 5.7a8 8 0 1 1-11.3 0z"/>',
  home: '<path d="M3 10.5L12 3l9 7.5V21H3z"/><path d="M9 21v-6h6v6"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>',
  silo: '<path d="M6 21V8a6 6 0 0 1 12 0v13M3 21h18M6 12h12M6 16h12"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  camera: '<path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  tv: '<rect x="2" y="7" width="20" height="15" rx="2"/><path d="M17 2l-5 5-5-5"/>',
  sofa: '<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0z"/><path d="M4 18v2M20 18v2"/>',
  box: '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>',
  door: '<path d="M3 21h18M5 21V3h14v18"/><path d="M15 12h.01"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/><path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
  layers: '<path d="M12 2L2 7l10 5 10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.4.3 1.6 1.3 2.4 2.5 2.4z"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  mobile: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
  beaker: '<path d="M9 3h6M10 3v6L4 20a1 1 0 0 0 .9 1.5h14.2A1 1 0 0 0 20 20l-6-11V3"/><path d="M6.5 15h11"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  images: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',
  hourglass: '<path d="M5 22h14M5 2h14M17 22v-4.2a2 2 0 0 0-.6-1.4L12 12l-4.4 4.4a2 2 0 0 0-.6 1.4V22M7 2v4.2a2 2 0 0 0 .6 1.4L12 12l4.4-4.4a2 2 0 0 0 .6-1.4V2"/>',
  alert: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
  hammer: '<path d="M15 12l-8.5 8.5a2.1 2.1 0 0 1-3-3L12 9"/><path d="M17.6 15L22 10.6M20.9 11.7l-6.6-6.6-2.4-2.4L9 5.6l2.4 2.4 6.6 6.6"/>',
};
export const icon = (name, cls = "") =>
  `<svg${cls ? ` class="${cls}"` : ""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[name] || P.check}</svg>`;

/* =========================================================
   IMAGES (WebP, dimensions lues dans le fichier)
   ========================================================= */
const dimCache = {};
function webpSize(file) {
  const b = readFileSync(file);
  const fmt = b.toString("ascii", 12, 16);
  if (fmt === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (fmt === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (fmt === "VP8L") { const v = b.readUInt32LE(21); return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]; }
  throw new Error("WebP inconnu : " + file);
}
export function dims(slug) {
  if (!dimCache[slug]) {
    const f = join(ROOT, "assets/img", slug + ".webp");
    if (!existsSync(f)) throw new Error("Image manquante : " + slug);
    dimCache[slug] = webpSize(f);
  }
  return dimCache[slug];
}
export const src = (slug) => `/assets/img/${slug}.webp`;

export function img(slug, alt, o = {}) {
  const [w, h] = dims(slug);
  const smFile = join(ROOT, "assets/img", slug + "-sm.webp");
  let srcset = "";
  if (existsSync(smFile) && w > 720) {
    const [sw] = webpSize(smFile);
    srcset = ` srcset="/assets/img/${slug}-sm.webp ${sw}w, ${src(slug)} ${w}w" sizes="${o.sizes || "(max-width: 760px) 100vw, 50vw"}"`;
  }
  const load = o.eager ? ' fetchpriority="high"' : ' loading="lazy"';
  return `<img src="${src(slug)}"${srcset} width="${w}" height="${h}" alt="${esc(alt)}"${load} decoding="async"${o.cls ? ` class="${o.cls}"` : ""}${o.style ? ` style="${o.style}"` : ""}>`;
}

/* Bouton qui ouvre l'image dans la visionneuse */
export function zoom(slug, alt, { caption = "", group = "", cls = "", inner = "", attrs = "" } = {}) {
  return `<button type="button" class="${cls}" data-full="${src(slug)}" data-alt="${esc(alt)}" data-caption="${esc(caption)}"${group ? ` data-group="${group}"` : ""} aria-label="Agrandir l’image : ${esc(alt)}"${attrs}>${inner || img(slug, alt, { sizes: "(max-width: 760px) 50vw, 25vw" })}</button>`;
}

/* =========================================================
   NAVIGATION
   ========================================================= */
export const SERVICES = [
  { href: "/services-ccm/", label: "Services C.C.M.", sub: "Alertes SMS, rapports et contrôle à distance" },
  { href: "/industriel/", label: "Industriel", sub: "Automatisation, panneaux et maintenance" },
  { href: "/industries-alimentaires/", label: "Industries alimentaires", sub: "Silos, vrilles, dosage et salles blanches" },
  { href: "/agricole/", label: "Agricole", sub: "Ventilation, alarmes et suivi à distance" },
  { href: "/residentiel/", label: "Résidentiel", sub: "Maison intelligente et sécurité" },
];

function header(path) {
  const cur = (h) => (h === path ? ' aria-current="page"' : "");
  const inServices = SERVICES.some((s) => s.href === path);
  return `<header class="site-header" id="haut">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${SITE.name} — accueil">
      <img src="/assets/img/fidel-mark.png" width="44" height="46" alt="">
      <span class="brand-text"><b>FIDEL</b><small>Domotique</small></span>
    </a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="menu-principal" aria-label="Ouvrir le menu"><span></span></button>
    <nav class="main-nav" id="menu-principal" aria-label="Navigation principale">
      <ul>
        <li><a href="/"${cur("/")}>Accueil</a></li>
        <li class="has-dropdown">
          <button class="nav-drop" type="button" aria-expanded="false" aria-haspopup="true"${inServices ? ' data-current="true"' : ""}>Services ${icon("chevron")}</button>
          <ul class="dropdown">
            ${SERVICES.map((s) => `<li><a href="${s.href}"${cur(s.href)}>${s.label}<span>${s.sub}</span></a></li>`).join("\n            ")}
          </ul>
        </li>
        <li><a href="/projets-realises/"${cur("/projets-realises/")}>Projets réalisés</a></li>
        <li><a href="/contact/"${cur("/contact/")}>Contact</a></li>
        <li><a class="btn btn--sm" href="/soumission/">Demander une soumission</a></li>
      </ul>
    </nav>
  </div>
</header>`;
}

function footer() {
  const legal = [SITE.rbq && `Licence RBQ : ${SITE.rbq}`, SITE.neq && `NEQ : ${SITE.neq}`].filter(Boolean).join(" · ");
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="${SITE.name} — accueil">
          <img src="/assets/img/fidel-mark.png" width="44" height="46" alt="" loading="lazy">
          <span class="brand-text"><b>FIDEL</b><small>Domotique</small></span>
        </a>
        <p>Systèmes automatisés sur mesure, électromécanique de bâtiment et communication avec les machines — clés en main, intelligents et connectés.</p>
        <a class="btn btn--sm" href="/soumission/">Demander une soumission ${icon("arrow")}</a>
      </div>
      <div>
        <h2>Services</h2>
        <ul>${SERVICES.map((s) => `<li><a href="${s.href}">${s.label}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h2>Entreprise</h2>
        <ul>
          <li><a href="/#a-propos">Qui sommes-nous</a></li>
          <li><a href="/projets-realises/">Projets réalisés</a></li>
          <li><a href="/soumission/">Soumission en ligne</a></li>
          <li><a href="/contact/">Nous joindre</a></li>
        </ul>
      </div>
      <div>
        <h2>Coordonnées</h2>
        <address>
          <a href="${mapsUrl()}" target="_blank" rel="noopener">${SITE.address.street}<br>${SITE.address.city} (${SITE.address.regionLong}) ${SITE.address.postal}</a><br>
          ${SITE.phone ? `<a href="${telHref()}">${SITE.phone}</a><br>` : ""}
          <a href="mailto:${SITE.email}">${SITE.email}</a><br>
          ${SITE.hours.days}, ${SITE.hours.label}
        </address>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© <span data-year>${new Date().getFullYear()}</span> ${SITE.name}. Tous droits réservés.${legal ? " " + legal : ""}</p>
      <ul>
        <li><a href="/politique-de-confidentialite/">Politique de confidentialité</a></li>
        <li><a href="#haut">Retour en haut ↑</a></li>
      </ul>
    </div>
  </div>
</footer>
<div class="mobile-cta">
  <a class="btn" href="/soumission/">Soumission gratuite</a>
  <a class="btn btn--blue" href="${SITE.phone ? telHref() : "mailto:" + SITE.email}" aria-label="${SITE.phone ? "Appeler" : "Écrire un courriel"}">${icon(SITE.phone ? "phone" : "mail")}</a>
</div>
<div class="lightbox" role="dialog" aria-modal="true" aria-label="Visionneuse d’images">
  <button class="lb-btn lb-close" type="button" aria-label="Fermer">${icon("close")}</button>
  <button class="lb-btn lb-prev" type="button" aria-label="Image précédente">${icon("arrowLeft")}</button>
  <figure><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt=""><figcaption></figcaption></figure>
  <button class="lb-btn lb-next" type="button" aria-label="Image suivante">${icon("arrow")}</button>
</div>`;
}

/* =========================================================
   DONNÉES STRUCTURÉES
   ========================================================= */
export function businessLd() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": SITE.url + "/#entreprise",
    name: SITE.name,
    description:
      "Depuis 2014, Fidel Domotique conçoit et réalise des systèmes automatisés sur mesure pour les secteurs industriel, agricole, alimentaire et résidentiel : alertes SMS, panneaux de contrôle, électromécanique de bâtiment et maintenance préventive.",
    url: SITE.url + "/",
    logo: SITE.url + "/assets/img/logo-fidel-domotique.png",
    image: SITE.url + "/assets/og-image.jpg",
    email: SITE.email,
    foundingDate: SITE.founded,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postal,
      addressCountry: SITE.address.country,
    },
    openingHoursSpecification: [{
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: SITE.hours.open,
      closes: SITE.hours.close,
    }],
    areaServed: { "@type": "AdministrativeArea", name: "Québec" },
    knowsAbout: [
      "Automatisation industrielle", "Domotique", "Électromécanique de bâtiment", "Alertes SMS",
      "Panneaux de contrôle", "Automates programmables Schneider Electric", "Chambres froides",
      "Ventilation et CVC", "Maintenance préventive", "Acquisition de données",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services de Fidel Domotique",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.label, url: SITE.url + s.href },
      })),
    },
  };
  if (SITE.phone) ld.telephone = "+1-" + SITE.phone.replace(/\D/g, "").replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
  return ld;
}

export function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: SITE.url + it.href })),
  };
}

export function serviceLd(name, description, path) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: SITE.url + path,
    serviceType: name,
    provider: { "@id": SITE.url + "/#entreprise" },
    areaServed: { "@type": "AdministrativeArea", name: "Québec" },
  };
}

/* =========================================================
   GABARIT DE PAGE
   ========================================================= */
export function layout({ path, title, description, body, ld = [], ogImage = "/assets/og-image.jpg", noindex = false, solidHeader = false }) {
  const canonical = SITE.url + path;
  const lds = [businessLd(), ...ld].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join("\n");
  let h = header(path);
  if (solidHeader) h = h.replace('class="site-header"', 'class="site-header site-header--solid"');
  return `<!doctype html>
<html lang="${SITE.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="fr-CA" href="${canonical}">
<meta name="theme-color" content="#0a1828">
<meta name="geo.region" content="CA-QC">
<meta name="geo.placename" content="${SITE.address.city}">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_CA">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" href="/assets/favicon-64.png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/manrope-var-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/inter-var-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/style.css">
<script>document.documentElement.classList.add("js")</script>
${lds}
</head>
<body>
<a class="skip-link" href="#contenu">Aller au contenu principal</a>
<div class="scroll-progress" aria-hidden="true"><span></span></div>
${h}
<main id="contenu">
${body}
</main>
${footer()}
<script src="/assets/js/main.js" defer></script>
</body>
</html>
`;
}

/* =========================================================
   BLOCS RÉUTILISABLES
   ========================================================= */
export function pageHero({ eyebrow, title, lead, image, imageAlt, crumbs, ctas = true, secondary = true }) {
  return `<section class="page-hero">
  <div class="hero-media" data-parallax="0.15">${img(image, imageAlt, { eager: true, sizes: "100vw" })}</div>
  <div class="container hero-anim">
    <nav aria-label="Fil d’Ariane"><ol class="breadcrumb">${crumbs.map((c, i) => (i < crumbs.length - 1 ? `<li><a href="${c.href}">${c.name}</a></li>` : `<li aria-current="page">${c.name}</li>`)).join("")}</ol></nav>
    <div>${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ""}<h1>${title}</h1></div>
    ${lead ? `<p class="lead">${lead}</p>` : "<span></span>"}
    ${ctas ? `<div class="btn-row"><a class="btn" href="/soumission/${typeof ctas === "string" ? "?secteur=" + ctas : ""}">Demander une soumission ${icon("arrow")}</a>${secondary ? `<a class="btn btn--ghost" href="/projets-realises/">Voir nos réalisations</a>` : ""}</div>` : ""}
  </div>
</section>`;
}

export function featureList(items, { dark = false } = {}) {
  return `<ul class="feature-grid" data-stagger="0.06">${items
    .map(([ic, text]) => `<li class="feature" data-reveal="up"><span class="feature-icon">${icon(ic)}</span><span>${text}</span></li>`)
    .join("")}</ul>`;
}

export function ctaBand({ title, lead, image = "ligne-production-industrielle-convoyeur", button = "Demander une soumission", href = "/soumission/" }) {
  return `<section class="cta-band">
  <div class="hero-media" data-parallax="0.12">${img(image, "", { sizes: "100vw" })}</div>
  <div class="container cta-inner">
    <div data-reveal="up">
      <p class="eyebrow">Parlons de votre projet</p>
      <h2 class="split-words">${title}</h2>
      ${lead ? `<p class="lead">${lead}</p>` : ""}
    </div>
    <div class="btn-row" data-reveal="up" style="--d:.15s">
      <a class="btn" href="${href}">${button} ${icon("arrow")}</a>
      <a class="btn btn--ghost" href="${SITE.phone ? telHref() : "mailto:" + SITE.email}">${SITE.phone ? SITE.phone : "Nous écrire"}</a>
    </div>
  </div>
</section>`;
}

export function trustSection() {
  return `<section class="section section--soft" aria-labelledby="partenaires-titre">
  <div class="container">
    <div class="section-head section-head--center" data-reveal="up">
      <p class="eyebrow">Ils nous font confiance</p>
      <h2 id="partenaires-titre">Clients et partenaires</h2>
      <p class="lead">Nous pouvons vous offrir les meilleurs équipements sur le marché grâce à nos partenaires.</p>
    </div>
    <div class="trust">
      <div class="trust-box" data-reveal="left">
        <h3>Nos principaux clients dans le secteur industriel</h3>
        ${img("clients-katrina-gfl-environmental", "Logos de Katrina et de GFL Environmental, clients de Fidel Domotique", { style: "max-height:150px" })}
        <p>Des entreprises de production alimentaire et environnementale qui comptent sur nos systèmes au quotidien.</p>
      </div>
      <div class="trust-box" data-reveal="right">
        <h3>Équipements de marques reconnues</h3>
        ${img("partenaires-equipements-fidel-domotique", "Logos des partenaires : SMC, Deschênes, Schneider Electric, Tradelco, Wilden, John Brooks Company et FM Lapointe", { style: "max-height:240px" })}
        <ul class="brand-chips">
          <li>Schneider Electric</li><li>SMC</li><li>Deschênes</li><li>Tradelco</li><li>Wilden</li><li>John Brooks Company</li><li>FM Lapointe</li>
        </ul>
      </div>
    </div>
  </div>
</section>`;
}
