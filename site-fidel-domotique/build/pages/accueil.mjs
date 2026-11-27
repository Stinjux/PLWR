import { layout, img, icon, zoom, featureList, ctaBand, trustSection, SITE } from "../lib.mjs";

const services = [
  ["bolt", "Électromécanique de bâtiment"],
  ["sms", "Envoi d’alertes par messagerie SMS"],
  ["cpu", "Conception de systèmes automatisés sur mesure"],
  ["report", "Création de rapports automatisés : bilan de production, historique des alarmes et plan de maintenance préventive"],
  ["panel", "Fabrication et modernisation de panneaux de contrôle"],
  ["factory", "Fabrication et installation de lignes de production industrielle"],
  ["gauge", "Instrumentation et contrôle de procédés"],
  ["snow", "Fabrication sur mesure de chambres froides"],
  ["wind", "Installation de systèmes de ventilation"],
  ["wrench", "Maintenance et réparation d’équipements industriels"],
  ["drop", "Entretien de systèmes vacuum et d’électrovalves"],
];

const marquee = [
  "Automatisation sur mesure", "Alertes SMS", "Panneaux de contrôle", "Électromécanique de bâtiment",
  "Chambres froides", "Ventilation", "Lignes de production", "Instrumentation", "Maintenance préventive", "Schneider Electric",
];

const showcase = [
  ["Secteur alimentaire", "Système de pompage de différentes huiles végétales automatisé produisant des rapports de pompage journaliers", "pompes-diaphragme-huiles-vegetales-automatisees"],
  ["Secteur alimentaire", "Installation complète d’une vrille avec dosage automatisé servant à acheminer du sucre du silo jusqu’à la salle de production", "silo-sucre-supplementaire-installation"],
  ["Secteur alimentaire", "Installation et mise en service de 2 fours à gâteaux avec cheminées extractrices de chaleur", "fours-industriels-gateaux-installation"],
  ["Multi-secteurs", "Fabrication de panneau de contrôle avec automate programmable et interface opérateur", "panneau-controle-automate-programmable"],
  ["Secteur environnemental", "Système de ventilation et chauffage automatisé pour hottes de stations de traitement de produits chimiques", "panneau-ventilation-chauffage-hottes"],
  ["Secteur alimentaire", "Fabrication sur mesure d’une structure servant de silo avec plateforme et escalier pour un accès sécuritaire pour les employés", "structure-silo-plateforme-sur-mesure"],
  ["Secteur alimentaire", "Installation complète de deux vrilles automatisées servant à acheminer des ingrédients secs du silo jusqu’au mélangeur", "moteurs-vrilles-acheminement-melangeur"],
];

const steps = [
  ["Conception", "Analyse de vos besoins et conception d’un système sur mesure, adapté à vos procédés."],
  ["Fabrication", "Panneaux de contrôle, structures et équipements fabriqués par notre équipe."],
  ["Installation", "Installation complète sur votre site : un seul sous-traitant à contacter."],
  ["Mise en service", "Programmation, calibration et essais jusqu’au bon fonctionnement de vos systèmes."],
  ["Suivi à distance", "Alertes SMS et rapports automatisés pour garder un œil sur vos opérations."],
  ["Maintenance préventive", "Un plan de maintenance pour éviter les bris et les temps d’arrêt de production."],
];

const body = `
<section class="hero">
  <div class="hero-media" data-parallax="0.18">${img("pompes-diaphragme-huiles-vegetales-automatisees", "Système de pompage d’huiles végétales automatisé conçu par Fidel Domotique", { eager: true, sizes: "100vw" })}</div>
  <div class="container hero-grid">
    <div class="hero-anim">
      <p class="eyebrow">Communication · Contrôle · Machine</p>
      <h1>Automatisation et domotique <em>sur mesure</em>, clés en main</h1>
      <p class="lead">Quels que soient vos besoins en lien avec des systèmes intelligents, de l’électromécanique de bâtiment ou de la communication avec des machines, notre équipe de spécialistes saura y répondre.</p>
      <div class="btn-row">
        <a class="btn" href="/soumission/">Demander une soumission ${icon("arrow")}</a>
        <a class="btn btn--ghost" href="/projets-realises/">Voir nos réalisations</a>
      </div>
    </div>
    <aside class="hero-card hero-anim" aria-label="En bref">
      <h2><span class="live-dot" aria-hidden="true"></span>De la conception à la maintenance</h2>
      <ul>
        <li>${icon("check")}Conception, fabrication et installation de systèmes automatisés</li>
        <li>${icon("check")}Mise en service, suivi à distance et maintenance préventive</li>
        <li>${icon("check")}Alertes et rapports automatisés envoyés par SMS</li>
        <li>${icon("check")}Secteurs industriel, alimentaire, agricole et résidentiel</li>
      </ul>
    </aside>
  </div>
  <span class="hero-scroll" aria-hidden="true"></span>
</section>

<div class="marquee" aria-hidden="true">
  <div class="marquee-track">${[...marquee, ...marquee].map((m) => `<span>${m}</span>`).join("")}</div>
</div>

<section class="section" id="a-propos" aria-labelledby="about-title">
  <div class="container split split--wide-text">
    <div>
      <p class="eyebrow" data-reveal="up">Qui sommes-nous ?</p>
      <h2 id="about-title" class="split-words">Des systèmes intelligents, conçus et réalisés par une équipe qualifiée</h2>
      <div data-reveal="up">
        <p class="lead">Depuis 2014, Fidel Domotique conçoit et réalise des systèmes automatisés sur mesure pour les secteurs industriel, agricole et résidentiel.</p>
        <p>Notre équipe qualifiée prend en charge chaque étape de vos projets : de la conception à l’installation, jusqu’à la mise en service, le suivi à distance et la maintenance préventive. Basée à ${SITE.address.city}, dans les Cantons-de-l’Est, notre équipe se déplace directement chez vous.</p>
        <p><strong>Fidel Domotique, c’est la maîtrise complète de vos systèmes — clés en main, intelligents et connectés.</strong></p>
      </div>
      <div class="stats" data-stagger="0.1">
        <div class="stat" data-reveal="up"><b data-count="2014" data-from="1990">2014</b><span>Année de fondation</span></div>
        <div class="stat" data-reveal="up"><b><span data-count="20">20</span><sup>+</sup></b><span>Années d’expérience cumulée</span></div>
        <div class="stat" data-reveal="up"><b data-count="4">4</b><span>Secteurs desservis</span></div>
      </div>
    </div>
    <div class="media-stack" data-reveal="zoom">
      <div class="media-frame media-frame--tall">${img("panneau-controle-automate-programmable", "Panneau de contrôle avec automate programmable fabriqué par Fidel Domotique", { sizes: "(max-width: 900px) 100vw, 40vw" })}</div>
      <div class="media-frame" data-parallax="0.08">${img("ecran-operateur-schneider-pompage-huile", "Interface opérateur Schneider Electric d’un système de pompage d’huile", { sizes: "(max-width: 900px) 50vw, 20vw" })}</div>
      <div class="media-badge"><b>A à Z</b><span>Projets réalisés<br>clés en main</span></div>
    </div>
  </div>
</section>

<section class="section section--dark" aria-labelledby="ccm-title">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow" data-reveal="up">Notre approche</p>
      <h2 id="ccm-title" class="split-words">Trois piliers : Communication, Contrôle et Machine (C.C.M.)</h2>
      <p class="lead" data-reveal="up">Notre approche repose sur trois piliers qui transforment une simple installation en un réseau intelligent et réactif.</p>
    </div>
    <div class="pillars" data-stagger="0.12">
      <article class="pillar" data-reveal="up">
        <span class="pillar-letter" aria-hidden="true">C</span>
        <h3>Communication</h3>
        <p>Nous mettons en place des systèmes capables de communiquer en temps réel avec vous par SMS, générant des rapports automatisés (bilan de production, historique des alarmes, alertes critiques) pour vous garder informé à chaque instant.</p>
      </article>
      <article class="pillar" data-reveal="up">
        <span class="pillar-letter" aria-hidden="true">C</span>
        <h3>Contrôle</h3>
        <p>Nous intégrons des solutions qui vous permettent de contrôler vos bâtiments et procédés industriels à distance, que ce soit pour ouvrir une porte, déclencher une ventilation ou surveiller un niveau de liquide. Nos installations sont pensées pour être simples, robustes et efficaces.</p>
      </article>
      <article class="pillar" data-reveal="up">
        <span class="pillar-letter" aria-hidden="true">M</span>
        <h3>Machine</h3>
        <p>Enfin, nous construisons et modernisons des machines, des panneaux de contrôle, des lignes de production, des chambres froides et bien plus, pour offrir à vos installations toute l’autonomie et l’intelligence dont elles ont besoin.</p>
      </article>
    </div>
    <p style="margin-top:40px" data-reveal="up"><a class="btn btn--ghost" href="/services-ccm/">Découvrir les services C.C.M. ${icon("arrow")}</a></p>
  </div>
</section>

<section class="section" aria-labelledby="services-title">
  <div class="container">
    <div class="section-head section-head--center">
      <p class="eyebrow" data-reveal="up">Types de services</p>
      <h2 id="services-title" class="split-words">Une expertise pour chaque secteur</h2>
      <p class="lead" data-reveal="up">Des solutions robustes et connectées, adaptées à la réalité de votre entreprise, de votre ferme ou de votre maison.</p>
    </div>
    <div class="cards" data-stagger="0.1">
      <article class="card card--wide" data-reveal="up">
        ${img("ecran-operateur-schneider-pompage-huile", "", { sizes: "(max-width: 760px) 100vw, 50vw" })}
        <div class="card-body"><span class="card-tag">C.C.M.</span><h3>Service C.C.M.</h3><p>Recevez des alertes en temps réel et contrôlez vos équipements à distance. Une solution intelligente pour connecter, automatiser et sécuriser vos installations.</p><a class="card-link stretched" href="/services-ccm/">En savoir plus ${icon("arrow")}</a></div>
      </article>
      <article class="card card--wide" data-reveal="up">
        ${img("ligne-production-industrielle-convoyeur", "", { sizes: "(max-width: 760px) 100vw, 50vw" })}
        <div class="card-body"><span class="card-tag">Industriel</span><h3>Service industriel</h3><p>Supervisez vos équipements, suivez vos productions, recevez des alertes automatisées. Optimisez la performance de vos installations grâce à des solutions robustes et connectées.</p><a class="card-link stretched" href="/industriel/">En savoir plus ${icon("arrow")}</a></div>
      </article>
      <article class="card" data-reveal="up">
        ${img("silo-sucre-supplementaire-installation", "", { sizes: "(max-width: 760px) 100vw, 33vw" })}
        <div class="card-body"><span class="card-tag">Alimentaire</span><h3>Industries alimentaires</h3><p>Silos et réservoirs, acheminement d’ingrédients, dosage, salles blanches et convoyeurs : des projets sur mesure pour la production alimentaire.</p><a class="card-link stretched" href="/industries-alimentaires/">En savoir plus ${icon("arrow")}</a></div>
      </article>
      <article class="card" data-reveal="up">
        ${img("vaches-ferme-laitiere-quebec", "", { sizes: "(max-width: 760px) 100vw, 33vw" })}
        <div class="card-body"><span class="card-tag">Agricole</span><h3>Service agricole</h3><p>Automatisez vos serres, pompes, systèmes de ventilation ou d’irrigation. Recevez des rapports et contrôlez vos installations à distance, par simple SMS.</p><a class="card-link stretched" href="/agricole/">En savoir plus ${icon("arrow")}</a></div>
      </article>
      <article class="card" data-reveal="up">
        ${img("maison-intelligente-cuisine-moderne", "", { sizes: "(max-width: 760px) 100vw, 33vw" })}
        <div class="card-body"><span class="card-tag">Résidentiel</span><h3>Service résidentiel</h3><p>Transformez votre maison en espace intelligent, sécurisé et connecté. Éclairage, portes, alarmes, chauffage : tout est sous contrôle, même à distance.</p><a class="card-link stretched" href="/residentiel/">En savoir plus ${icon("arrow")}</a></div>
      </article>
    </div>
  </div>
</section>

<section class="section section--soft" aria-labelledby="expertise-title">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow" data-reveal="up">Nos champs d’expertise</p>
      <h2 id="expertise-title" class="split-words">Tout ce dont vos installations ont besoin, sous un même toit</h2>
    </div>
    ${featureList(services)}
  </div>
</section>

<section class="section" aria-labelledby="process-title">
  <div class="container">
    <div class="section-head section-head--center">
      <p class="eyebrow" data-reveal="up">Notre façon de travailler</p>
      <h2 id="process-title" class="split-words">Un projet clé en main, étape par étape</h2>
      <p class="lead" data-reveal="up">Notre équipe prend en charge chaque étape de vos projets. Vous n’avez qu’un seul interlocuteur, du premier croquis jusqu’au suivi.</p>
    </div>
    <ol class="process">
      ${steps.map(([t, d], i) => `<li data-reveal="up" style="--d:${i * 0.08}s"><span class="process-num">${String(i + 1).padStart(2, "0")}</span><h3>${t}</h3><p>${d}</p></li>`).join("\n      ")}
    </ol>
  </div>
</section>

<section class="section section--dark" aria-labelledby="realisations-title" data-showcase>
  <div class="container">
    <div class="head-row">
      <div class="section-head">
        <p class="eyebrow" data-reveal="up">Projets réalisés</p>
        <h2 id="realisations-title" class="split-words">Quelques réalisations de notre équipe</h2>
      </div>
      <div class="showcase-nav" data-reveal="up">
        <button type="button" data-dir="-1" aria-label="Projets précédents">${icon("arrowLeft")}</button>
        <button type="button" data-dir="1" aria-label="Projets suivants">${icon("arrow")}</button>
      </div>
    </div>
    <div class="showcase" tabindex="0" aria-label="Carrousel de projets">
      ${showcase.map(([s, t, im], i) => `<article class="show-item" data-reveal="right" style="--d:${Math.min(i, 3) * 0.1}s"><figure>${img(im, t, { sizes: "380px" })}</figure><div class="show-text"><b>${s}</b>${t}</div></article>`).join("\n      ")}
    </div>
    <p style="margin-top:32px" data-reveal="up"><a class="btn" href="/projets-realises/">Voir tous les projets ${icon("arrow")}</a></p>
  </div>
</section>

${trustSection()}

${ctaBand({
  title: "Vous avez un projet en tête ? Contactez-nous et on s’occupe de tout !",
  lead: "De la fabrication de structures sur mesure jusqu’à la mise en service de procédés intelligents, vous n’aurez qu’un seul sous-traitant à contacter.",
})}
`;

export default {
  path: "/",
  out: "index.html",
  title: "Automatisation et domotique sur mesure | Fidel Domotique",
  description:
    "Depuis 2014, Fidel Domotique conçoit des systèmes automatisés sur mesure : alertes SMS, panneaux de contrôle, électromécanique. Industriel, agricole, résidentiel.",
  body,
};
