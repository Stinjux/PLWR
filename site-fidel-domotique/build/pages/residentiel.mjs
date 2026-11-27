import { img, icon, pageHero, featureList, ctaBand, breadcrumbLd, serviceLd } from "../lib.mjs";

const path = "/residentiel/";
const crumbs = [{ name: "Accueil", href: "/" }, { name: "Résidentiel", href: path }];

const items = [
  ["lock", "Serrures intelligentes sans clé"],
  ["camera", "Système de caméras de surveillance avec vision nocturne, détection de mouvement et de bruits"],
  ["bell", "Notifications sur votre téléphone cellulaire lors d’une anomalie à votre domicile"],
  ["bulb", "Éclairage contrôlé avec votre appareil mobile"],
  ["utensils", "Cuisine intelligente"],
  ["tv", "Télévision intelligente"],
  ["sofa", "Ameublement intelligent"],
  ["wind", "Échangeur d’air intelligent (CVC)"],
  ["door", "Système de type sas pour la décontamination aux entrées de votre maison"],
  ["box", "Bac à colis intelligent"],
];

const rows = [
  {
    img: "domotique-gestion-alarme-cellulaire",
    alt: "Alarme domotique reçue sur un téléphone cellulaire",
    eyebrow: "Sécurité",
    title: "Rendez votre maison plus sécuritaire",
    text: "Nos systèmes domotiques offrent un volet sécurité qui agit à titre de système d’alarme. Des caméras de surveillance, des détecteurs de mouvement et des capteurs de portes et fenêtres gardent l’œil sur votre maison sans relâche. Recevez des notifications personnalisées vous avertissant en temps réel lorsqu’un événement anormal survient.",
  },
  {
    img: "controle-parental-appareils-intelligents",
    alt: "Contrôle parental sur les appareils intelligents de la maison",
    eyebrow: "Famille",
    title: "Programmez du contrôle parental sur tous vos appareils intelligents",
    text: "Vous avez des enfants et vous ne voulez pas qu’ils naviguent sur n’importe quel site Web ou qu’ils aient accès à du contenu indésirable ? Le contrôle parental aide à éviter ce genre de situation. Il peut s’appliquer sur les téléphones cellulaires, les tablettes, les montres intelligentes, etc.",
  },
  {
    img: "tablette-controle-domotique-maison",
    alt: "Tablette de contrôle domotique dans une maison intelligente",
    eyebrow: "Contrôle à distance",
    title: "Contrôlez votre maison à distance via votre appareil mobile",
    text: "Vous arrive-t-il souvent d’oublier d’éteindre des lumières ou de vous demander si vous avez bien verrouillé votre porte après avoir quitté la maison ? Ce ne sera plus un problème : avec la domotique, il est possible d’allumer ou d’éteindre les appareils de votre maison à partir de votre téléphone cellulaire. Il en est de même pour régler la température et verrouiller les portes.",
  },
];

const body = `
${pageHero({
  eyebrow: "Rendez votre maison intelligente",
  title: "Exploitez toutes les fonctionnalités de votre domicile",
  lead: "En intégrant des appareils domotiques, vous rendrez votre maison intelligente et davantage à l’écoute de vos préférences. Grâce à des composantes de calibre industriel, votre système domotique sera très fiable au fil du temps.",
  image: "maison-intelligente-cuisine-moderne",
  imageAlt: "Maison intelligente contrôlée à partir d’un téléphone cellulaire",
  crumbs,
  ctas: "residentiel",
})}

<section class="section" aria-labelledby="materiel-title">
  <div class="container">
    <div class="split" style="margin-bottom:56px">
      <div>
        <p class="eyebrow" data-reveal="up">Matériel domotique</p>
        <h2 id="materiel-title" class="split-words">Tout se contrôle à distance</h2>
        <p class="lead" data-reveal="up">Voici quelques exemples de matériel domotique qui peut s’installer dans votre maison et être contrôlé à distance.</p>
      </div>
      <figure class="media-frame media-frame--wide" data-reveal="zoom" style="margin:0">
        ${img("configuration-domotique-telephone-cellulaire", "Exemple de configuration domotique contrôlée par téléphone cellulaire", { sizes: "(max-width: 900px) 100vw, 50vw" })}
      </figure>
    </div>
    ${featureList(items)}
  </div>
</section>

<section class="section section--soft" aria-label="Avantages de la domotique">
  <div class="container rows">
    ${rows
      .map(
        (r, i) => `<div class="split${i % 2 ? " split--reverse" : ""}">
      <div class="media-frame media-frame--wide" data-reveal="${i % 2 ? "wipe" : "wipe"}">${img(r.img, r.alt, { sizes: "(max-width: 900px) 100vw, 50vw" })}</div>
      <div class="row-text" data-reveal="up">
        <p class="eyebrow">${r.eyebrow}</p>
        <h2>${r.title}</h2>
        <p>${r.text}</p>
      </div>
    </div>`
      )
      .join("\n    ")}
    <div class="split">
      <div class="media-frame media-frame--wide" data-reveal="wipe">${img("controle-maison-intelligente-a-distance", "Contrôle d’une maison intelligente avec un téléphone", { sizes: "(max-width: 900px) 100vw, 50vw" })}</div>
      <div class="row-text" data-reveal="up">
        <p class="eyebrow">Fiabilité</p>
        <h2>Des composantes de calibre industriel</h2>
        <p>Notre expérience en automatisation industrielle profite directement à votre maison : des équipements robustes, une programmation soignée et un système conçu pour durer.</p>
        <a class="btn btn--blue" href="/soumission/?secteur=residentiel">Planifier mon projet ${icon("arrow")}</a>
      </div>
    </div>
  </div>
</section>

${ctaBand({
  title: "Créons quelque chose de magnifique ensemble.",
  lead: "Demandez maintenant votre soumission : nous évaluerons vos besoins et vous proposerons une solution domotique sur mesure.",
  image: "maison-intelligente-cuisine-moderne",
  href: "/soumission/?secteur=residentiel",
})}
`;

export default {
  path,
  out: "residentiel/index.html",
  title: "Domotique et maison intelligente | Fidel Domotique",
  description:
    "Serrures sans clé, caméras, éclairage, CVC et alertes sur votre cellulaire : rendez votre maison intelligente avec des composantes de calibre industriel.",
  body,
  ld: [breadcrumbLd(crumbs), serviceLd("Domotique résidentielle", "Installation de systèmes domotiques et de sécurité pour maisons intelligentes.", path)],
};
