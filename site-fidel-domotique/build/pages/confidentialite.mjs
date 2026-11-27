import { pageHero, breadcrumbLd, SITE, fullAddress } from "../lib.mjs";

const path = "/politique-de-confidentialite/";
const crumbs = [{ name: "Accueil", href: "/" }, { name: "Politique de confidentialité", href: path }];
const updated = "27 novembre 2026";

const body = `
${pageHero({
  eyebrow: "Protection des renseignements personnels",
  title: "Politique de confidentialité",
  lead: `Dernière mise à jour : ${updated}`,
  image: "panneau-surveillance-mise-a-la-terre",
  imageAlt: "",
  crumbs,
  ctas: false,
})}

<section class="section">
  <div class="container prose">
    <p>${SITE.name} accorde une grande importance à la protection de vos renseignements personnels. La présente politique explique quels renseignements nous recueillons par l’entremise de notre site Web, pourquoi nous les recueillons et comment nous les protégeons, conformément à la <em>Loi sur la protection des renseignements personnels dans le secteur privé</em> du Québec.</p>

    <h2>Renseignements recueillis</h2>
    <p>Nous recueillons uniquement les renseignements que vous nous transmettez volontairement au moyen de nos formulaires de contact et de soumission :</p>
    <ul>
      <li>nom, entreprise, courriel et numéro de téléphone;</li>
      <li>ville du projet et description de votre besoin;</li>
      <li>préférences de communication.</li>
    </ul>
    <p>Notre site n’utilise aucun témoin (cookie) publicitaire ni outil de suivi. Les polices de caractères sont hébergées sur notre propre serveur.</p>

    <h2>Fins de la collecte</h2>
    <p>Vos renseignements servent exclusivement à répondre à votre demande, à préparer une soumission et à assurer le suivi de votre projet. Ils ne sont jamais vendus ni loués.</p>

    <h2>Consentement</h2>
    <p>En cochant la case de consentement avant l’envoi d’un formulaire, vous acceptez que nous utilisions vos renseignements aux fins décrites ci-dessus. Vous pouvez retirer votre consentement en tout temps en nous écrivant.</p>

    <h2>Communication à des tiers</h2>
    <p>Pour acheminer les formulaires jusqu’à notre boîte courriel, nous utilisons le service de transmission FormSubmit. La carte de la page Contact est fournie par Google Maps, qui peut déposer ses propres témoins lorsque vous l’affichez. Ces fournisseurs peuvent traiter des données à l’extérieur du Québec. Aucun autre tiers n’a accès à vos renseignements.</p>

    <h2>Conservation et sécurité</h2>
    <p>Vos renseignements sont conservés uniquement le temps nécessaire au traitement de votre demande et au suivi de votre projet, puis détruits de façon sécuritaire. L’accès est limité aux membres de notre équipe qui en ont besoin.</p>

    <h2>Vos droits</h2>
    <p>Vous pouvez en tout temps demander l’accès à vos renseignements personnels, leur rectification ou leur suppression.</p>

    <h2>Responsable de la protection des renseignements personnels</h2>
    <p>Pour toute question ou demande liée à vos renseignements personnels, communiquez avec le responsable de la protection des renseignements personnels de ${SITE.name} :</p>
    <p><strong>${SITE.name}</strong><br>${fullAddress()}<br><a href="mailto:${SITE.email}">${SITE.email}</a></p>
  </div>
</section>
`;

export default {
  path,
  out: "politique-de-confidentialite/index.html",
  title: "Politique de confidentialité | Fidel Domotique",
  description: "Comment Fidel Domotique recueille, utilise et protège vos renseignements personnels, conformément à la loi québécoise.",
  body,
  ld: [breadcrumbLd(crumbs)],
};
