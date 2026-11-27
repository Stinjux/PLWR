import { img, icon, zoom, pageHero, featureList, ctaBand, trustSection, breadcrumbLd, serviceLd } from "../lib.mjs";

const path = "/industriel/";
const crumbs = [{ name: "Accueil", href: "/" }, { name: "Industriel", href: path }];

const items = [
  ["sms", "Service d’alertes et de bilans SMS envoyés sur votre téléphone cellulaire"],
  ["cpu", "Conception et fabrication de systèmes automatisés sur mesure"],
  ["panel", "Fabrication et modernisation de panneaux de contrôle"],
  ["wrench", "Dépannage d’équipements industriels"],
  ["clock", "Mise en place de plans de maintenance préventive"],
  ["db", "Système d’acquisition de données"],
  ["report", "Rapports automatisés : bilan de production, historique des alarmes et plan de maintenance préventive"],
  ["shield", "Optimisation de la sécurité des procédés (écrans protecteurs, capteurs d’intrusion, rideaux optiques, etc.)"],
  ["bolt", "Électromécanique de bâtiment"],
  ["gauge", "Installation de circuits d’air comprimé"],
  ["snow", "Fabrication sur mesure de chambres froides"],
  ["drop", "Entretien de systèmes vacuum, de pompes et d’électrovalves"],
];

const rows = [
  {
    img: "ecran-operateur-schneider-pompage-huile",
    alt: "Interface opérateur d’un système de pompage d’huile automatisé",
    eyebrow: "Clé en main",
    title: "Gestion de projets clé en main",
    text: "Notre spécialité est la conception de systèmes sur mesure et clé en main. Le but de nos systèmes est de simplifier vos opérations en vous permettant de tout contrôler à partir d’un seul endroit. Peu importe vos projets, nous réaliserons l’impossible pour votre entière satisfaction.",
  },
  {
    img: "systeme-pompage-huiles-panneaux-controle",
    alt: "Système de pompage d’huiles avec panneaux de contrôle et acquisition de données",
    eyebrow: "Données en temps réel",
    title: "Suivi des opérations en continu",
    text: "Grâce à la grande polyvalence de nos systèmes, il est possible de faire l’acquisition de données de toutes sortes et même de visualiser une donnée variable sur un graphique en temps réel, directement sur l’interface opérateur. De plus, nos systèmes peuvent vous envoyer ces données sous forme de tableau afin de produire des rapports de production. La maintenance préventive n’a jamais été aussi simple à organiser : nos systèmes surveillent vos machines et vous avertissent (par courriel ou par notification SMS) lorsqu’une maintenance préventive doit être effectuée sur vos équipements.",
  },
  {
    img: "vehicule-service-fidel-domotique",
    alt: "Véhicule de service de Fidel Domotique",
    eyebrow: "Engagement",
    title: "Service de qualité irréprochable",
    text: "L’équipe de Fidel Domotique s’assure de répondre à tous les besoins de ses clients. Leur satisfaction donne un sens à notre travail. Nous sommes toujours à l’écoute de nos clients et disponibles en cas d’urgence. Selon votre demande, nous pouvons mettre en place un plan de maintenance préventive en lien avec vos procédés ou nos systèmes pour vous éviter des bris, donc des temps d’arrêt de production.",
  },
];

const body = `
${pageHero({
  eyebrow: "Expertise dans les procédés propres : agroalimentaire et biotechnologies",
  title: "Automatisation et électromécanique industrielle sur mesure",
  lead: "Notre équipe est composée de gens qualifiés, tels que des mécaniciens industriels, des électromécaniciens, des techniciens en électronique industrielle et un ingénieur en biotechnologies.",
  image: "ligne-production-industrielle-convoyeur",
  imageAlt: "Ligne de production industrielle automatisée",
  crumbs,
  ctas: "industriel",
})}

<section class="section" aria-labelledby="ind-services">
  <div class="container">
    <div class="split" style="margin-bottom:56px">
      <div>
        <p class="eyebrow" data-reveal="up">Services industriels</p>
        <h2 id="ind-services" class="split-words">Une multitude de services pour le domaine industriel</h2>
        <p class="lead" data-reveal="up">Nous offrons une multitude de services à nos clients du domaine industriel, de la conception d’un panneau de contrôle jusqu’à la maintenance de vos équipements.</p>
      </div>
      <div class="mosaic" style="grid-auto-rows:160px" data-stagger="0.1">
        ${zoom("ligne-pompage-automatisee-agroalimentaire", "Ligne de pompage automatisée en milieu agroalimentaire", { cls: "tall", group: "ind", attrs: ' data-reveal="zoom"' })}
        ${zoom("pompe-huile-vegetale-installation-industrielle", "Installation d’une pompe industrielle", { cls: "tall", group: "ind", attrs: ' data-reveal="zoom"' })}
        ${zoom("panneau-controle-automate-interface-operateur", "Panneau de contrôle avec automate et interface opérateur", { group: "ind", attrs: ' data-reveal="zoom"' })}
        ${zoom("circuit-air-comprime-industriel", "Installation d’un circuit d’air comprimé industriel", { group: "ind", attrs: ' data-reveal="zoom"' })}
      </div>
    </div>
    ${featureList(items)}
  </div>
</section>

<section class="section section--soft" aria-label="Notre engagement">
  <div class="container rows">
    ${rows
      .map(
        (r, i) => `<div class="split${i % 2 ? " split--reverse" : ""}">
      <div class="media-frame media-frame--wide" data-reveal="wipe">${img(r.img, r.alt, { sizes: "(max-width: 900px) 100vw, 50vw" })}</div>
      <div class="row-text" data-reveal="up">
        <p class="eyebrow">${r.eyebrow}</p>
        <h2>${r.title}</h2>
        <p>${r.text}</p>
      </div>
    </div>`
      )
      .join("\n    ")}
  </div>
</section>

${trustSection()}

${ctaBand({
  title: "Pour la modernisation d’équipement de ligne de production",
  lead: "Contactez-nous maintenant ! Nous évaluerons vos équipements et vous proposerons une solution adaptée à vos procédés.",
  image: "ligne-production-industrielle-convoyeur",
  href: "/soumission/?secteur=industriel",
})}
`;

export default {
  path,
  out: "industriel/index.html",
  title: "Automatisation industrielle sur mesure | Fidel Domotique",
  description:
    "Systèmes automatisés, panneaux de contrôle, acquisition de données, maintenance préventive, chambres froides et électromécanique de bâtiment.",
  body,
  ld: [breadcrumbLd(crumbs), serviceLd("Automatisation industrielle", "Conception et fabrication de systèmes automatisés, panneaux de contrôle, acquisition de données et maintenance préventive.", path)],
};
