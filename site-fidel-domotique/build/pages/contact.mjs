import { icon, pageHero, breadcrumbLd, SITE, telHref, mapsUrl } from "../lib.mjs";

const path = "/contact/";
const crumbs = [{ name: "Accueil", href: "/" }, { name: "Contact", href: path }];
const mapQuery = encodeURIComponent(`${SITE.address.street}, ${SITE.address.city}, QC ${SITE.address.postal}`);

const body = `
${pageHero({
  eyebrow: "Contactez-nous",
  title: "Parlons de votre projet",
  lead: "N’hésitez pas à communiquer avec nous en utilisant le formulaire ci-dessous. Pour une estimation détaillée, utilisez plutôt notre formulaire de soumission en ligne.",
  image: "vehicule-service-fidel-domotique",
  imageAlt: "Véhicule de service de Fidel Domotique",
  crumbs,
  ctas: false,
})}

<section class="section">
  <div class="container contact-grid">
    <div>
      <ul class="info-list" data-stagger="0.08">
        <li class="info-item" data-reveal="up"><span class="feature-icon">${icon("pin")}</span><div><h3>Emplacement</h3><address><a href="${mapsUrl()}" target="_blank" rel="noopener">${SITE.address.street}<br>${SITE.address.city} (${SITE.address.regionLong}) ${SITE.address.postal}</a></address></div></li>
        ${SITE.phone ? `<li class="info-item" data-reveal="up"><span class="feature-icon">${icon("phone")}</span><div><h3>Téléphone</h3><p><a href="${telHref()}">${SITE.phone}</a></p></div></li>` : ""}
        <li class="info-item" data-reveal="up"><span class="feature-icon">${icon("mail")}</span><div><h3>Courriel</h3><p><a href="mailto:${SITE.email}">${SITE.email}</a><br><a href="mailto:${SITE.emailAlt}">${SITE.emailAlt}</a></p></div></li>
        <li class="info-item" data-reveal="up"><span class="feature-icon">${icon("clock")}</span><div><h3>Heures d’ouverture</h3><p>${SITE.hours.days} : ${SITE.hours.label}<br><span style="color:var(--muted);font-weight:400">Samedi et dimanche : fermé</span></p></div></li>
      </ul>
      <div class="map-frame" data-reveal="up">
        <iframe title="Carte : ${SITE.name}, ${SITE.address.city}" src="https://maps.google.com/maps?q=${mapQuery}&z=14&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    </div>

    <div class="form-card" data-reveal="up">
      <h2 style="font-size:1.6rem">Écrivez-nous</h2>
      <p style="color:var(--muted)">Nous vous répondrons dans les plus brefs délais.</p>
      <form id="form-contact" data-endpoint="${SITE.formEndpoint}" data-mailto="${SITE.email}" method="post" action="${SITE.formEndpoint.replace("/ajax", "")}">
        <input type="hidden" name="_subject" value="Nouveau message — site Web">
        <input type="hidden" name="_template" value="table">
        <input type="hidden" name="_captcha" value="false">
        <div class="hp" aria-hidden="true"><label>Ne pas remplir <input type="text" name="_honey" tabindex="-1" autocomplete="off"></label></div>
        <div class="form-grid">
          <div class="field">
            <label for="c-nom">Nom <span class="req">*</span></label>
            <input id="c-nom" name="Nom" type="text" required autocomplete="name">
            <p class="error">Veuillez indiquer votre nom.</p>
          </div>
          <div class="field">
            <label for="c-tel">Téléphone</label>
            <input id="c-tel" name="Téléphone" type="tel" autocomplete="tel">
          </div>
          <div class="field full">
            <label for="c-mail">Courriel <span class="req">*</span></label>
            <input id="c-mail" name="email" type="email" required autocomplete="email">
            <p class="error">Veuillez entrer une adresse courriel valide.</p>
          </div>
          <div class="field full">
            <label for="c-msg">Message <span class="req">*</span></label>
            <textarea id="c-msg" name="Message" required></textarea>
            <p class="error">Veuillez écrire votre message.</p>
          </div>
          <div class="field full">
            <label class="consent"><input type="checkbox" name="Consentement" required> <span>J’accepte que Fidel Domotique utilise ces renseignements pour me répondre, conformément à la <a href="/politique-de-confidentialite/" target="_blank">politique de confidentialité</a>. <span class="req">*</span></span></label>
            <p class="error">Votre consentement est requis.</p>
          </div>
        </div>
        <div class="step-actions" style="justify-content:flex-start">
          <button class="btn" type="submit">Envoyer ${icon("arrow")}</button>
          <a class="btn btn--outline" href="/soumission/">Demande de soumission détaillée</a>
        </div>
        <div class="form-alert" role="alert"></div>
      </form>
      <div class="form-status" role="status">
        ${icon("check")}
        <h2>Merci pour votre message !</h2>
        <p class="lead">Nous vous répondrons dans les plus brefs délais.</p>
      </div>
    </div>
  </div>
</section>
`;

export default {
  path,
  out: "contact/index.html",
  title: "Nous joindre — Warden (Québec) | Fidel Domotique",
  description: `Contactez Fidel Domotique : ${SITE.address.street}, ${SITE.address.city} (Québec) ${SITE.address.postal}. Ouvert du lundi au vendredi, de ${SITE.hours.label}. Écrivez-nous ou demandez une soumission.`,
  body,
  ld: [breadcrumbLd(crumbs), { "@context": "https://schema.org", "@type": "ContactPage", name: "Contact — Fidel Domotique", url: SITE.url + path, about: { "@id": SITE.url + "/#entreprise" } }],
};
