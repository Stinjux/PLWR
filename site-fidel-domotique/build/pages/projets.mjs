import { img, icon, zoom, pageHero, ctaBand, trustSection, breadcrumbLd, SITE } from "../lib.mjs";

const path = "/projets-realises/";
const crumbs = [{ name: "Accueil", href: "/" }, { name: "Projets réalisés", href: path }];

const SECTORS = { alimentaire: "Secteur alimentaire", environnemental: "Secteur environnemental", multi: "Multi-secteurs" };

const projects = [
  { s: "alimentaire", t: "Système de pompage d’huiles végétales automatisé", d: "Système de pompage de différentes huiles végétales automatisé produisant des rapports de pompage journaliers.", imgs: [
    ["pompes-diaphragme-huiles-vegetales-automatisees", "Rangée de pompes à diaphragme pour huiles végétales"],
    ["pompe-huile-vegetale-installation-industrielle", "Pompe et panneau de contrôle du système de pompage"],
    ["systeme-pompage-huiles-panneaux-controle", "Panneaux de contrôle du système de pompage d’huiles"],
    ["collecteur-pompage-huiles-vegetales", "Collecteur du système de pompage d’huiles végétales"],
    ["ecran-operateur-schneider-pompage-huile", "Écran opérateur Schneider Electric du système de pompage"],
    ["ligne-pompage-automatisee-agroalimentaire", "Ligne de pompage automatisée"],
  ] },
  { s: "alimentaire", t: "Remplissage de moules de pâte à gâteau entièrement automatisé", d: "Fabrication complète sur mesure d’un système de remplissage de moules de pâte à gâteau comportant plusieurs recettes, une calibration automatisée et une gestion de l’historique des alarmes. Un projet réalisé de A à Z par l’équipe de Fidel Domotique.", contain: true, imgs: [
    ["ecran-remplissage-moules-gateau", "Écran de production du système de remplissage de moules"],
  ] },
  { s: "alimentaire", t: "Installation de 2 fours à gâteaux", d: "Installation et mise en service de 2 fours à gâteaux avec cheminées extractrices de chaleur.", imgs: [
    ["fours-industriels-gateaux-installation", "Fours à gâteaux industriels installés"],
    ["cheminees-extraction-fours-industriels", "Cheminées extractrices de chaleur des fours"],
    ["cheminees-toit-ventilateurs-extraction", "Sortie des cheminées sur la toiture"],
  ] },
  { s: "alimentaire", t: "Cuisine industrielle sur mesure", d: "Fabrication sur mesure d’une cuisine industrielle.", imgs: [
    ["cuisine-industrielle-sur-mesure", "Cuisine industrielle fabriquée sur mesure"],
  ] },
  { s: "alimentaire", t: "Vrille d’acheminement de sucre avec dosage automatisé", d: "Installation complète d’une vrille avec dosage automatisé servant à acheminer du sucre du silo jusqu’à la salle de production.", imgs: [
    ["vrille-acheminement-sucre-dosage", "Vrille d’acheminement de sucre et balance"],
    ["panneau-controle-vrille-sucre", "Panneau de contrôle de la vrille à sucre"],
    ["panneau-controle-vrille-dosage", "Panneau de contrôle du dosage"],
    ["silo-inox-vrille-acheminement", "Silo en acier inoxydable raccordé à la vrille"],
  ] },
  { s: "alimentaire", t: "Deux vrilles automatisées pour ingrédients secs", d: "Installation complète de deux vrilles automatisées servant à acheminer des ingrédients secs du silo jusqu’au mélangeur dans la salle de production.", imgs: [
    ["moteurs-vrilles-acheminement-melangeur", "Moteurs des vrilles au-dessus du mélangeur"],
    ["moteurs-vrilles-ingredients-secs", "Moteurs des vrilles d’ingrédients secs"],
    ["vrilles-ingredients-secs-melangeur", "Vrilles d’ingrédients secs et mélangeur"],
    ["silo-inox-entrepot-production", "Silo d’ingrédients secs en entrepôt"],
    ["panneau-controle-automate-programmable", "Panneau électrique avec automate programmable"],
    ["panneau-electrique-vrilles-automatisees", "Panneau électrique des vrilles automatisées"],
    ["ecran-operateur-vrilles-ingredients", "Écran opérateur du système de vrilles"],
  ] },
  { s: "alimentaire", t: "Système pneumatique de bumpers et marteaux", d: "Système pneumatique de bumpers et marteaux pour aider à l’écoulement des ingrédients secs dans la vis d’acheminement.", imgs: [
    ["controle-pneumatique-bumpers-marteaux", "Contrôle pneumatique des bumpers et marteaux"],
    ["silo-sucre-structure-acier", "Silo et structure d’acier"],
  ] },
  { s: "alimentaire", t: "Structure de silo avec plateforme et escalier", d: "Fabrication sur mesure d’une structure servant de silo avec plateforme et escalier pour un accès sécuritaire pour les employés.", imgs: [
    ["structure-silo-plateforme-sur-mesure", "Structure de silo fabriquée sur mesure"],
    ["escalier-acces-securitaire-silo", "Escalier d’accès sécuritaire au silo"],
    ["plateforme-escalier-silo-employes", "Plateforme et escalier pour les employés"],
    ["structure-silo-escalier-acces", "Structure du silo et escalier d’accès"],
  ] },
  { s: "alimentaire", t: "Silo de sucre supplémentaire", d: "Installation d’un silo de sucre supplémentaire faisant partie de notre système de vrille d’acheminement automatisé.", imgs: [
    ["silo-sucre-supplementaire-installation", "Silo de sucre supplémentaire installé"],
    ["silo-sucre-sortie-vrille", "Sortie du silo vers la vrille"],
    ["silo-sucre-base-acheminement", "Base du silo et système d’acheminement"],
    ["silo-sucre-vrille-automatisee", "Silo raccordé à la vrille automatisée"],
  ] },
  { s: "alimentaire", t: "Réparation de porte de congélateur", d: "Remplacement de coupe-froid et de câble chauffant sur une porte coulissante de congélateur.", imgs: [
    ["porte-coulissante-congelateur-reparation", "Porte coulissante de congélateur industriel"],
    ["porte-congelateur-industriel-coupe-froid", "Coupe-froid de la porte de congélateur"],
  ] },
  { s: "environnemental", t: "Ventilation et chauffage automatisés pour hottes", d: "Système de ventilation et chauffage automatisé pour hottes de stations de traitement de produits chimiques.", imgs: [
    ["panneau-ventilation-chauffage-hottes", "Panneau de contrôle de la ventilation et du chauffage"],
    ["ventilation-hotte-traitement-chimique", "Entrée d’air de la station de traitement"],
    ["ventilation-controlee-batiment", "Grille de ventilation contrôlée"],
    ["panneau-controle-ventilation-automatise", "Intérieur du panneau de ventilation automatisé"],
    ["porte-ventilation-batiment-industriel", "Porte et ventilation du bâtiment"],
    ["fournaises-gaz-conduits-ventilation", "Fournaises au gaz et conduits de ventilation"],
    ["ventilation-exterieure-batiment", "Sorties de ventilation extérieures"],
    ["ventilation-facade-batiment-industriel", "Façade du bâtiment et ventilation"],
  ] },
  { s: "environnemental", t: "Surveillance de la mise à la terre", d: "Système de surveillance du circuit de mise à la terre du bâtiment avant et pendant le pompage de produits inflammables.", imgs: [
    ["panneau-surveillance-mise-a-la-terre", "Panneau de surveillance de la mise à la terre"],
    ["interieur-panneau-surveillance-mise-a-la-terre", "Intérieur du panneau de surveillance"],
    ["electrovalve-frl-air-comprime", "Électrovalve et FRL d’air comprimé"],
  ] },
  { s: "multi", t: "Contrôle pneumatique sur mesure", d: "Conception et fabrication de contrôle pneumatique sur mesure.", imgs: [
    ["controle-pneumatique-sur-mesure", "Contrôle pneumatique fabriqué sur mesure"],
    ["controle-pneumatique-bumpers-marteaux", "Panneau de contrôle pneumatique"],
  ] },
  { s: "multi", t: "Fournaises au gaz et conduits de ventilation", d: "Installation de fournaises au gaz et fabrication sur mesure de circuits de conduits pour la ventilation.", imgs: [
    ["fournaises-gaz-conduits-ventilation", "Fournaises au gaz et conduits de ventilation"],
  ] },
  { s: "multi", t: "Pompe à diaphragme et plomberie", d: "Installation de pompe à diaphragme et de circuit de plomberie.", imgs: [
    ["pompe-diaphragme-plomberie-inox", "Pompe à diaphragme et plomberie en acier inoxydable"],
    ["pompes-diaphragme-huiles-vegetales-automatisees", "Pompes à diaphragme installées"],
  ] },
  { s: "multi", t: "Panneau de contrôle avec automate programmable", d: "Fabrication de panneau de contrôle avec automate programmable et interface opérateur.", imgs: [
    ["panneau-controle-automate-interface-operateur", "Panneau de contrôle avec automate et interface opérateur"],
  ] },
  { s: "multi", t: "Circuits d’air comprimé", d: "Installation de circuits d’air comprimé.", imgs: [
    ["circuit-air-comprime-industriel", "Circuit d’air comprimé industriel"],
  ] },
  { s: "multi alimentaire", t: "Éviers et plomberie clé en main", d: "Installation d’éviers et plomberie clé en main.", imgs: [
    ["plan-eau-reception-expedition", "Plan d’eau dans l’espace de réception et d’expédition"],
    ["plan-eau-lavage-salle-production", "Plan d’eau de lavage en salle de production"],
    ["evier-plomberie-salle-production", "Évier et plomberie en salle de production"],
  ] },
  { s: "multi", t: "Maintenance de silos", d: "Maintenance de silos divers et fabrication de systèmes d’approvisionnement sur mesure.", imgs: [
    ["maintenance-silo-systeme-approvisionnement", "Maintenance de silo et système d’approvisionnement"],
    ["silo-sucre-supplementaire-installation", "Silo et système d’approvisionnement"],
  ] },
];

const card = (p, i) => {
  const g = "p" + i;
  const [first, ...rest] = p.imgs;
  const sectorLabel = SECTORS[p.s.split(" ")[0]];
  return `<article class="project" data-reveal="up" data-sector="${p.s}">
        ${zoom(first[0], first[1], {
          cls: "project-main",
          group: g,
          caption: p.d,
          inner:
            img(first[0], first[1], { sizes: "(max-width: 760px) 100vw, 33vw", style: p.contain ? "object-fit:contain;background:#fff;padding:12px" : "" }) +
            `<span class="project-sector">${sectorLabel}</span>` +
            (p.imgs.length > 1 ? `<span class="project-count">${icon("images")}${p.imgs.length} photos</span>` : ""),
        })}
        <div class="project-body"><h3>${p.t}</h3><p>${p.d}</p></div>
        ${rest.length ? `<div class="thumbs">${rest.slice(0, 5).map(([s, a]) => zoom(s, a, { group: g, caption: p.d, inner: img(s, a, { sizes: "60px" }) })).join("")}${rest.slice(5).map(([s, a]) => zoom(s, a, { group: g, caption: p.d, inner: "", attrs: " hidden" })).join("")}</div>` : ""}
      </article>`;
};

const body = `
${pageHero({
  eyebrow: "Portfolio",
  title: "Projets réalisés",
  lead: "Des systèmes conçus, fabriqués, installés et mis en service par l’équipe de Fidel Domotique dans les secteurs alimentaire, environnemental et industriel.",
  image: "silo-inox-vrille-acheminement",
  imageAlt: "Silo en acier inoxydable avec vrille d’acheminement",
  crumbs,
  secondary: false,
})}

<section class="section" aria-labelledby="proj-title">
  <div class="container">
    <h2 id="proj-title" class="sr-only">Liste des projets</h2>
    <div class="banner" data-reveal="wipe">${img("projets-industrie-4-0", "Nos projets rejoignent l’industrie 4.0", { sizes: "(max-width: 1200px) 100vw, 1200px" })}</div>
    <div class="filters" role="group" aria-label="Filtrer les projets par secteur" data-reveal="up">
      <button class="filter-btn" type="button" data-filter="tous" aria-pressed="true">Tous les projets (${projects.length})</button>
      <button class="filter-btn" type="button" data-filter="alimentaire" aria-pressed="false">Secteur alimentaire</button>
      <button class="filter-btn" type="button" data-filter="environnemental" aria-pressed="false">Secteur environnemental</button>
      <button class="filter-btn" type="button" data-filter="multi" aria-pressed="false">Applicables à plusieurs secteurs</button>
    </div>
    <div class="projects" data-stagger="0.06">
      ${projects.map(card).join("\n      ")}
    </div>
  </div>
</section>

${trustSection()}

${ctaBand({
  title: "Votre projet pourrait être le prochain.",
  lead: "Décrivez-nous votre besoin : nous vous reviendrons avec une solution sur mesure et une soumission détaillée.",
  image: "pompes-diaphragme-huiles-vegetales-automatisees",
})}
`;

export default {
  path,
  out: "projets-realises/index.html",
  title: "Projets réalisés | Fidel Domotique",
  description:
    "Pompage d’huiles automatisé, vrilles d’acheminement de sucre, silos sur mesure, fours industriels, ventilation automatisée et panneaux de contrôle.",
  body,
  ld: [
    breadcrumbLd(crumbs),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Projets réalisés par Fidel Domotique",
      url: SITE.url + path,
      about: { "@id": SITE.url + "/#entreprise" },
    },
  ],
};
