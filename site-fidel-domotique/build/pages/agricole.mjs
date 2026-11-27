import { img, icon, zoom, pageHero, featureList, ctaBand, breadcrumbLd, serviceLd } from "../lib.mjs";

const path = "/agricole/";
const crumbs = [{ name: "Accueil", href: "/" }, { name: "Agricole", href: path }];

const items = [
  ["sms", "Rapports et alertes SMS automatisés"],
  ["cpu", "Conception de systèmes automatisés sur mesure"],
  ["panel", "Fabrication et modernisation de panneaux de contrôle"],
  ["db", "Système d’acquisition de données"],
  ["beaker", "Instrumentation biotechnologique"],
  ["wind", "Installation d’équipements pour la ventilation et le contrôle de l’air (CVC)"],
  ["gauge", "Installation de circuits d’air comprimé"],
  ["bolt", "Électromécanique de bâtiment"],
  ["leaf", "Environnement contrôlé"],
  ["silo", "Maintenance de silos"],
  ["drop", "Entretien de systèmes vacuum et d’électrovalves"],
  ["clock", "Mise en place de plans de maintenance préventive"],
];

const benefits = [
  "Une surveillance sans relâche pour vos animaux",
  "Gérez toutes les fonctionnalités de votre ferme à un seul endroit",
  "Les données importantes sont toutes accessibles par courriel ou messagerie texte",
  "Sauvez beaucoup de temps dans vos opérations",
  "Vous aurez besoin de moins de main-d’œuvre pour effectuer vos activités",
  "Soyez instantanément averti lorsqu’une alarme survient, peu importe où vous êtes, grâce à notre système d’alertes SMS",
];

const body = `
${pageHero({
  eyebrow: "Service agricole",
  title: "Offrez le meilleur à vos animaux",
  lead: "Automatisez vos serres, pompes, systèmes de ventilation ou d’irrigation. Recevez des rapports et contrôlez vos installations à distance, par simple SMS.",
  image: "animaux-de-ferme-automatisation-agricole",
  imageAlt: "Animaux de ferme dans un bâtiment agricole",
  crumbs,
  ctas: "agricole",
})}

<section class="section" aria-labelledby="agri-why">
  <div class="container split">
    <div>
      <p class="eyebrow" data-reveal="up">Santé et sécurité des animaux</p>
      <h2 id="agri-why" class="split-words">Des systèmes clé en main pensés pour votre ferme</h2>
      <p data-reveal="up">Nos systèmes destinés au secteur agricole mettent en priorité la santé et la sécurité des animaux. Ils vous aident aussi à comptabiliser les données dont vous avez besoin, et le système vous avertit sur votre téléphone cellulaire dès qu’une alarme est déclenchée. Voici ce que nos systèmes clé en main peuvent vous apporter de plus :</p>
      <ul class="checklist" data-stagger="0.08">
        ${benefits.map((b) => `<li data-reveal="up">${b}</li>`).join("\n        ")}
      </ul>
    </div>
    <div class="media-stack" data-reveal="zoom">
      <div class="media-frame media-frame--tall">${img("vaches-ferme-laitiere-quebec", "Vaches dans un pâturage d’une ferme laitière", { sizes: "(max-width: 900px) 100vw, 45vw" })}</div>
      <div class="media-frame" data-parallax="0.08">${img("ventilateurs-extraction-batiment-agricole", "Ventilateurs d’extraction dans un bâtiment agricole", { sizes: "(max-width: 900px) 50vw, 20vw" })}</div>
      <div class="media-badge">${icon("sms", "")}<span><strong style="display:block;color:var(--ink)">Alerte SMS</strong>où que vous soyez</span></div>
    </div>
  </div>
</section>

<section class="section section--soft" aria-labelledby="agri-services">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow" data-reveal="up">Nos services agricoles</p>
      <h2 id="agri-services" class="split-words">De la ventilation à la maintenance de silos</h2>
    </div>
    ${featureList(items)}
  </div>
</section>

<section class="section section--tight" aria-label="Galerie agricole">
  <div class="container">
    <div class="mosaic" data-stagger="0.08">
      ${zoom("electromecanique-batiment-agricole", "Électromécanique dans un bâtiment agricole", { cls: "wide", group: "agri", attrs: ' data-reveal="up"' })}
      ${zoom("ventilateurs-extraction-batiment-agricole", "Ventilateurs d’extraction installés dans un bâtiment", { group: "agri", attrs: ' data-reveal="up"' })}
      ${zoom("ventilation-controlee-batiment", "Entrée d’air pour la ventilation contrôlée d’un bâtiment", { group: "agri", attrs: ' data-reveal="up"' })}
    </div>
  </div>
</section>

${ctaBand({
  title: "Donnons un nouveau visage à l’agriculture.",
  lead: "Contactez-nous maintenant pour automatiser vos bâtiments et recevoir vos alertes, où que vous soyez.",
  image: "vaches-ferme-laitiere-quebec",
  href: "/soumission/?secteur=agricole",
})}
`;

export default {
  path,
  out: "agricole/index.html",
  title: "Automatisation agricole et alertes SMS | Fidel Domotique",
  description:
    "Ventilation et contrôle de l’air, alertes SMS, acquisition de données et maintenance de silos : des systèmes clés en main pour la santé de vos animaux.",
  body,
  ld: [breadcrumbLd(crumbs), serviceLd("Automatisation agricole", "Systèmes automatisés pour fermes : ventilation, alertes SMS, acquisition de données et maintenance de silos.", path)],
};
