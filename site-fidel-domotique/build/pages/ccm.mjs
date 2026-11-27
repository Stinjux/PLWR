import { layout, img, icon, zoom, pageHero, ctaBand, breadcrumbLd, serviceLd } from "../lib.mjs";

const path = "/services-ccm/";
const crumbs = [{ name: "Accueil", href: "/" }, { name: "Services C.C.M.", href: path }];

const services = [
  {
    img: "service-sms-urgence-schneider-electric",
    alt: "Service SMS d’urgence avec Schneider Electric : une alerte SMS est transmise aux services de police ou d’urgence",
    icon: "alert",
    title: "Service SMS d’urgence",
    text: "En cas d’anomalie détectée sur une installation industrielle, une alerte SMS est automatiquement envoyée aux services de police, de sécurité ou d’urgence. Ce système permet une intervention rapide, limitant les risques pour les personnes et les équipements à haut risque.",
  },
  {
    img: "rapports-automatises-production",
    alt: "Rapports automatisés avec Schneider Electric : exemple de rapport de production",
    icon: "report",
    title: "Rapports automatisés",
    text: "Les données collectées en temps réel sur la production sont automatiquement transformées en rapports clairs et détaillés. Ces rapports permettent aux équipes de suivre la performance, de détecter les écarts et de prendre des décisions plus efficaces, sans intervention manuelle.",
  },
  {
    img: "controle-a-distance-par-sms",
    alt: "Contrôle à distance avec Schneider Electric : surveillance et pilotage d’équipements",
    icon: "mobile",
    title: "Contrôle à distance par SMS",
    text: "Avec les solutions Schneider Electric, surveillez et pilotez vos équipements industriels directement par SMS. En cas de besoin, vous pouvez envoyer des commandes à distance, recevoir l’état des machines et intervenir rapidement, sans connexion Internet, simplement avec un téléphone mobile.",
  },
];

const body = `
${pageHero({
  eyebrow: "Communication · Contrôle · Machine",
  title: "Services C.C.M. : alertes SMS, rapports et contrôle à distance",
  lead: "Grâce à notre expertise en automatisation industrielle et à l’intégration des automates programmables Schneider Electric, nous proposons des services SMS sur mesure pour l’industrie et les environnements critiques.",
  image: "systeme-pompage-huiles-panneaux-controle",
  imageAlt: "Système de pompage avec panneaux de contrôle connectés",
  crumbs,
  ctas: "ccm",
})}

<section class="section" aria-labelledby="usages-title">
  <div class="container split">
    <div>
      <p class="eyebrow" data-reveal="up">Applications</p>
      <h2 id="usages-title" class="split-words">Que ce soit pour…</h2>
      <ul class="checklist" data-stagger="0.08" style="margin-bottom:28px">
        <li data-reveal="up">La détection et la transmission instantanée d’alarmes vers les services d’urgence</li>
        <li data-reveal="up">L’ouverture et la fermeture automatisées de portes de secteur</li>
        <li data-reveal="up">Le suivi en temps réel des volumes (ex. : litres d’huile de canola)</li>
        <li data-reveal="up">L’envoi de rapports journaliers automatisés</li>
      </ul>
      <div class="callout" data-reveal="up">${icon("bell")}<p>Notre solution permet aux automates de communiquer par SMS avec les opérateurs, les équipes techniques et même les <strong>services 911 si nécessaire</strong>, garantissant une réactivité maximale.</p></div>
      <p style="margin-top:22px" data-reveal="up">Les possibilités sont infinies. Chaque automatisme peut devenir une source d’information en temps réel par simple message texte.</p>
    </div>
    <div class="media-frame media-frame--tall" data-reveal="zoom">${img("ccm-chaque-systeme-une-histoire", "Chaque système a une histoire à raconter : nous donnons une voix à vos installations grâce à l’automatisation, la domotique et les SMS intelligents", { sizes: "(max-width: 900px) 100vw, 45vw" })}</div>
  </div>
</section>

<section class="section section--dark" aria-labelledby="ccm-pillars">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow" data-reveal="up">Services</p>
      <h2 id="ccm-pillars" class="split-words">C.C.M., c’est notre manière de penser l’automatisation intelligente</h2>
    </div>
    <div class="pillars" data-stagger="0.12">
      <article class="pillar" data-reveal="up"><span class="pillar-letter" aria-hidden="true">C</span><h3>Communication</h3><p>Chaque automate, chaque capteur, chaque action est capable de transmettre une information claire, en temps réel — que ce soit par SMS, réseau local ou système infonuagique.</p></article>
      <article class="pillar" data-reveal="up"><span class="pillar-letter" aria-hidden="true">C</span><h3>Contrôle</h3><p>Grâce à l’intégration Schneider Electric, vous pilotez vos systèmes à distance, ajustez les paramètres et recevez des alertes sans être sur site.</p></article>
      <article class="pillar" data-reveal="up"><span class="pillar-letter" aria-hidden="true">M</span><h3>Machine</h3><p>Le cœur du système : des machines connectées, programmées et autonomes, qui exécutent, réagissent et s’adaptent à votre environnement.</p></article>
    </div>
    <p class="lead" style="margin-top:44px;max-width:60ch" data-reveal="up">C.C.M., c’est transformer une simple installation en un <strong>réseau intelligent et réactif</strong>, pour plus de sécurité, de performance et de liberté.</p>
  </div>
</section>

<section class="section" aria-labelledby="types-title">
  <div class="container">
    <div class="section-head section-head--center">
      <p class="eyebrow" data-reveal="up">Avec Schneider Electric</p>
      <h2 id="types-title" class="split-words">Nos différents types de services</h2>
    </div>
    <div class="rows">
      ${services
        .map(
          (s, i) => `<div class="split${i % 2 ? " split--reverse" : ""}">
        <div class="media-frame media-frame--wide" data-reveal="${i % 2 ? "right" : "left"}">${zoom(s.img, s.alt, { inner: img(s.img, s.alt, { sizes: "(max-width: 900px) 100vw, 50vw" }), attrs: ' style="border:0;padding:0;width:100%;height:100%;cursor:zoom-in;display:block"' })}</div>
        <div class="row-text" data-reveal="up">
          <span class="feature-icon" style="margin-bottom:18px">${icon(s.icon)}</span>
          <h3>${s.title}</h3>
          <p>${s.text}</p>
        </div>
      </div>`
        )
        .join("\n      ")}
    </div>
  </div>
</section>

<section class="section section--soft section--tight" aria-labelledby="ecran-title">
  <div class="container split">
    <div data-reveal="left">
      <p class="eyebrow">Exemple concret</p>
      <h2 id="ecran-title">Écran de production</h2>
      <p>Interface opérateur d’un système de remplissage de moules de pâte à gâteau entièrement automatisé : plusieurs recettes, calibration automatisée et gestion de l’historique des alarmes. Un projet réalisé de A à Z par l’équipe de Fidel Domotique.</p>
      <a class="btn btn--outline" href="/projets-realises/">Voir les projets réalisés ${icon("arrow")}</a>
    </div>
    <div class="media-frame media-frame--contain" data-reveal="right" style="padding:24px">${img("ecran-remplissage-moules-gateau", "Écran opérateur d’un système de remplissage de moules de pâte à gâteau automatisé")}</div>
  </div>
</section>

${ctaBand({
  title: "Comment démarrer votre installation C.C.M. ?",
  lead: "Vous planifiez un nouveau projet ? Notre équipe est là pour en parler avec vous !",
  image: "panneau-controle-automate-interface-operateur",
  href: "/soumission/?secteur=ccm",
})}
`;

export default {
  path,
  out: "services-ccm/index.html",
  title: "Alertes SMS et contrôle à distance | Fidel Domotique",
  description:
    "Alertes SMS d’urgence, rapports de production automatisés et contrôle à distance par SMS de vos équipements avec les automates Schneider Electric.",
  body,
  ld: [
    breadcrumbLd(crumbs),
    serviceLd("Alertes SMS et contrôle à distance (C.C.M.)", "Alertes SMS d’urgence, rapports automatisés et contrôle à distance par SMS avec automates Schneider Electric.", path),
  ],
};
