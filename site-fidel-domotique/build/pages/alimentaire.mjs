import { img, icon, zoom, pageHero, featureList, ctaBand, breadcrumbLd, serviceLd } from "../lib.mjs";

const path = "/industries-alimentaires/";
const crumbs = [{ name: "Accueil", href: "/" }, { name: "Industries alimentaires", href: path }];

const items = [
  ["silo", "Gestion des silos et réservoirs"],
  ["shield", "Construction de salles blanches"],
  ["factory", "Système d’acheminement d’ingrédients secs ou liquides"],
  ["beaker", "Gestion du dosage"],
  ["box", "Solutions pour l’emballage de produits alimentaires"],
  ["db", "Acquisition de données"],
  ["report", "Construction et envoi de bilans de production"],
  ["wrench", "Entretien et réparation de convoyeurs"],
  ["snow", "Réparation de portes de congélateur industriel"],
  ["layers", "Fabrication d’espaces de rangement sur mesure (racking ou mezzanine)"],
  ["lock", "Installation de gardes de sécurité diverses"],
  ["flame", "Remplacement et entretien de fours industriels"],
  ["bolt", "Électromécanique de bâtiment"],
  ["wind", "Installation de systèmes CVC sur mesure"],
  ["refresh", "Rétrofit d’équipement industriel"],
];

const projects = [
  { t: "Démantèlement de 2 fours industriels pour déménagement, ainsi que la reconstruction et l’installation de ceux-ci avec cheminées et 2 ventilateurs d’extraction", imgs: [["fours-industriels-gateaux-installation", "Fours industriels réinstallés"], ["cheminees-extraction-fours-industriels", "Cheminées d’extraction des fours industriels"], ["cheminees-fours-industriels-toiture", "Cheminées et ventilateurs d’extraction sur la toiture"]] },
  { t: "Système de vrille d’acheminement de sucre du silo à la salle de production avec balance et dosage programmé", imgs: [["vrille-acheminement-sucre-dosage", "Vrille d’acheminement de sucre avec dosage programmé"], ["panneau-controle-vrille-sucre", "Panneau de contrôle de la vrille à sucre"]] },
  { t: "Installation de plans d’eau pour le lavage dans une salle de production alimentaire", imgs: [["plan-eau-lavage-salle-production", "Plan d’eau pour le lavage en salle de production"], ["evier-plomberie-salle-production", "Évier et plomberie en salle de production"]] },
  { t: "Installation d’un plan d’eau pour l’entretien de l’espace de réception et d’expédition", imgs: [["plan-eau-reception-expedition", "Plan d’eau dans l’espace de réception et d’expédition"]] },
  { t: "Remplacement de coupe-froid et de câble chauffant sur une porte coulissante de congélateur", imgs: [["porte-coulissante-congelateur-reparation", "Porte coulissante de congélateur industriel"], ["porte-congelateur-industriel-coupe-froid", "Remplacement du coupe-froid d’une porte de congélateur"]] },
  { t: "Installation d’un silo de sucre supplémentaire faisant partie de notre système de vrille d’acheminement automatisé", imgs: [["silo-sucre-supplementaire-installation", "Silo de sucre supplémentaire avec escalier d’accès"], ["silo-sucre-vrille-automatisee", "Base du silo raccordée à la vrille automatisée"]] },
];

const body = `
${pageHero({
  eyebrow: "Industries alimentaires",
  title: "Nous avons une excellente expertise en lien avec la production alimentaire",
  lead: "Forte de plus de 20 ans d’expérience cumulée, l’équipe de Fidel Domotique est votre atout pour réaliser tous vos projets sur mesure dans ce secteur de l’industrie. Nous trouverons la meilleure solution pour vos besoins, peu importe vos procédés.",
  image: "silo-sucre-vrille-automatisee",
  imageAlt: "Silo de sucre raccordé à une vrille d’acheminement automatisée",
  crumbs,
  ctas: "alimentaire",
})}

<section class="section" aria-labelledby="ali-services">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow" data-reveal="up">Nos services en production alimentaire</p>
      <h2 id="ali-services" class="split-words">Des silos jusqu’à l’emballage</h2>
    </div>
    ${featureList(items)}
  </div>
</section>

<section class="section section--soft" aria-labelledby="ali-ecoute">
  <div class="container split">
    <div class="media-stack" data-reveal="zoom">
      <div class="media-frame media-frame--tall">${img("silo-sucre-supplementaire-installation", "Installation d’un silo de sucre avec escalier et plateforme", { sizes: "(max-width: 900px) 100vw, 45vw" })}</div>
      <div class="media-frame" data-parallax="0.08">${img("vrilles-ingredients-secs-melangeur", "Vrilles d’ingrédients secs au-dessus du mélangeur", { sizes: "(max-width: 900px) 50vw, 20vw" })}</div>
    </div>
    <div>
      <p class="eyebrow" data-reveal="up">Fidel Domotique : à l’écoute de vos besoins</p>
      <h2 id="ali-ecoute" class="split-words">Vous avez un projet en tête ? Contactez-nous et on s’occupe de tout !</h2>
      <p data-reveal="up">En effet, notre équipe est qualifiée pour réaliser l’ensemble des tâches relatives aux projets industriels dans le secteur alimentaire. De la fabrication de structures sur mesure jusqu’à la mise en service de procédés intelligents, vous n’aurez qu’un seul sous-traitant à contacter. Cela vous permettra de réaliser des économies considérables dans le cadre de ces projets.</p>
      <div class="btn-row" data-reveal="up"><a class="btn" href="/soumission/?secteur=alimentaire">Demander une soumission ${icon("arrow")}</a></div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="ali-projets">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow" data-reveal="up">Réalisations</p>
      <h2 id="ali-projets" class="split-words">Quelques projets réalisés par notre équipe dans le secteur alimentaire</h2>
    </div>
    <div class="projects" data-stagger="0.08">
      ${projects
        .map((p, i) => {
          const g = "ali" + i;
          const [first, ...rest] = p.imgs;
          return `<article class="project" data-reveal="up">
        ${zoom(first[0], first[1], { cls: "project-main", group: g, caption: p.t, inner: img(first[0], first[1], { sizes: "(max-width: 760px) 100vw, 33vw" }) + (p.imgs.length > 1 ? `<span class="project-count">${icon("images")}${p.imgs.length} photos</span>` : "") })}
        <div class="project-body"><p style="color:var(--ink);font-weight:550">${p.t}</p></div>
        ${rest.length ? `<div class="thumbs">${rest.map(([s, a]) => zoom(s, a, { group: g, caption: p.t, inner: img(s, a, { sizes: "60px" }) })).join("")}</div>` : ""}
      </article>`;
        })
        .join("\n      ")}
    </div>
  </div>
</section>

${ctaBand({
  title: "Procédés alimentaires spécialisés, modernisation de procédés, construction de salles blanches, installation d’équipement…",
  lead: "N’hésitez pas à communiquer avec nous pour demander une soumission pour votre projet.",
  image: "silo-sucre-supplementaire-installation",
  href: "/soumission/?secteur=alimentaire",
})}
`;

export default {
  path,
  out: "industries-alimentaires/index.html",
  title: "Projets pour l’industrie alimentaire | Fidel Domotique",
  description:
    "Silos, vrilles d’acheminement, dosage, salles blanches, fours et convoyeurs : vos projets de production alimentaire clés en main, un seul sous-traitant.",
  body,
  ld: [breadcrumbLd(crumbs), serviceLd("Projets pour l’industrie alimentaire", "Gestion de silos, acheminement d’ingrédients, dosage, salles blanches, fours industriels et convoyeurs.", path)],
};
