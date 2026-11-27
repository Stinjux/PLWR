import { icon, pageHero, breadcrumbLd, SITE, telHref, fullAddress } from "../lib.mjs";

const path = "/soumission/";
const crumbs = [{ name: "Accueil", href: "/" }, { name: "Soumission en ligne", href: path }];

const sectors = [
  ["industriel", "Industriel", "Usine, atelier, procédés", "factory"],
  ["alimentaire", "Industries alimentaires", "Production, transformation", "silo"],
  ["agricole", "Agricole", "Ferme, serre, bâtiment", "leaf"],
  ["residentiel", "Résidentiel", "Maison intelligente", "home"],
  ["ccm", "C.C.M. / alertes SMS", "Communication, contrôle", "sms"],
  ["autre", "Autre projet", "Décrivez-le-nous", "pencil"],
];

// [libellé, secteurs pour lesquels il est proposé]
const services = [
  ["Conception de système automatisé sur mesure", "industriel alimentaire agricole ccm autre"],
  ["Panneau de contrôle (fabrication ou modernisation)", "industriel alimentaire agricole ccm autre"],
  ["Alertes et rapports SMS", "industriel alimentaire agricole ccm residentiel autre"],
  ["Contrôle à distance", "industriel alimentaire agricole ccm residentiel autre"],
  ["Acquisition de données / rapports de production", "industriel alimentaire agricole ccm"],
  ["Électromécanique de bâtiment", "industriel alimentaire agricole autre"],
  ["Ligne de production / convoyeurs", "industriel alimentaire"],
  ["Silos, vrilles et acheminement d’ingrédients", "alimentaire agricole industriel"],
  ["Dosage / balance", "alimentaire industriel"],
  ["Chambre froide / porte de congélateur", "alimentaire industriel agricole"],
  ["Salle blanche", "alimentaire industriel"],
  ["Fours industriels", "alimentaire industriel"],
  ["Ventilation / CVC", "industriel alimentaire agricole residentiel autre"],
  ["Air comprimé / pneumatique", "industriel alimentaire agricole"],
  ["Plomberie / plans d’eau", "alimentaire industriel agricole"],
  ["Structures sur mesure (racking, mezzanine, plateformes)", "industriel alimentaire agricole"],
  ["Sécurité des procédés (gardes, capteurs, rideaux optiques)", "industriel alimentaire"],
  ["Dépannage / réparation d’équipement", "industriel alimentaire agricole autre"],
  ["Plan de maintenance préventive", "industriel alimentaire agricole ccm"],
  ["Instrumentation biotechnologique", "agricole industriel"],
  ["Serrures et éclairage intelligents", "residentiel"],
  ["Caméras et système d’alarme", "residentiel"],
  ["Contrôle parental", "residentiel"],
  ["Échangeur d’air intelligent", "residentiel"],
];

const body = `
${pageHero({
  eyebrow: "Soumission gratuite et sans engagement",
  title: "Demandez votre soumission en ligne",
  lead: "Décrivez votre projet en 3 étapes rapides. Notre équipe analysera votre demande et communiquera avec vous dans les plus brefs délais.",
  image: "panneau-controle-automate-interface-operateur",
  imageAlt: "Panneau de contrôle avec automate programmable et interface opérateur",
  crumbs,
  ctas: false,
})}

<section class="section">
  <div class="container contact-grid contact-grid--quote">
    <div class="form-card" data-reveal="up">
      <ol class="steps-bar" aria-hidden="true">
        <li class="is-current">1. Votre projet</li>
        <li>2. Détails</li>
        <li>3. Coordonnées</li>
      </ol>
      <form id="form-soumission" data-endpoint="${SITE.formEndpoint}" data-mailto="${SITE.email}" method="post" action="${SITE.formEndpoint.replace("/ajax", "")}">
        <input type="hidden" name="_subject" value="Nouvelle demande de soumission — site Web">
        <input type="hidden" name="_template" value="table">
        <input type="hidden" name="_captcha" value="false">
        <div class="hp" aria-hidden="true"><label>Ne pas remplir <input type="text" name="_honey" tabindex="-1" autocomplete="off"></label></div>

        <fieldset class="step is-current">
          <legend class="sr-only">Étape 1 : votre projet</legend>
          <h2>Quel est votre projet ?</h2>
          <p>Choisissez le secteur qui correspond le mieux à votre besoin.</p>
          <div class="field" data-required-group role="radiogroup" aria-labelledby="lbl-secteur" aria-required="true">
            <p id="lbl-secteur" class="sr-only">Secteur (obligatoire)</p>
            <div class="choice-grid">
              ${sectors.map(([k, l, s, ic]) => `<label class="choice"><input type="radio" name="Secteur" value="${l}" data-key="${k}" required><span>${icon(ic)}${l}<small>${s}</small></span></label>`).join("\n              ")}
            </div>
            <p class="error">Veuillez choisir un secteur.</p>
          </div>
          <div class="field" style="margin-top:26px" role="group" aria-labelledby="lbl-services">
            <p id="lbl-services" class="label">Services recherchés <span class="hint" style="display:inline">(facultatif, plusieurs choix possibles)</span></p>
            <div class="chips">
              ${services.map(([l, f]) => `<label class="chip" data-for="${f}"><input type="checkbox" name="Services" value="${l}"><span>${l}</span></label>`).join("\n              ")}
            </div>
          </div>
          <div class="step-actions"><button class="btn btn--blue" type="button" data-next>Continuer ${icon("arrow")}</button></div>
        </fieldset>

        <fieldset class="step">
          <legend class="sr-only">Étape 2 : détails</legend>
          <h2>Parlez-nous de votre projet</h2>
          <p>Plus vous nous donnez de détails, plus notre soumission sera précise.</p>
          <div class="form-grid">
            <div class="field full">
              <label for="q-desc">Description du projet <span class="req">*</span></label>
              <textarea id="q-desc" name="Description" required minlength="15" placeholder="Ex. : Nous souhaitons automatiser l’acheminement de sucre entre notre silo et la salle de production, avec dosage et rapports journaliers…"></textarea>
              <p class="error">Veuillez décrire votre projet en quelques phrases (15 caractères minimum).</p>
            </div>
            <div class="field">
              <label for="q-ville">Ville du projet <span class="req">*</span></label>
              <input id="q-ville" name="Ville du projet" type="text" required autocomplete="address-level2" placeholder="Ex. : Granby">
              <p class="error">Veuillez indiquer la ville du projet.</p>
            </div>
            <div class="field">
              <label for="q-delai">Échéancier souhaité</label>
              <select id="q-delai" name="Échéancier">
                <option value="">Choisir…</option>
                <option>Urgent (bris ou dépannage)</option>
                <option>Dans le prochain mois</option>
                <option>D’ici 1 à 3 mois</option>
                <option>Dans plus de 3 mois</option>
                <option>À déterminer</option>
              </select>
            </div>
            <div class="field">
              <label for="q-budget">Budget approximatif</label>
              <select id="q-budget" name="Budget">
                <option value="">Je ne sais pas encore</option>
                <option>Moins de 5 000 $</option>
                <option>5 000 $ à 25 000 $</option>
                <option>25 000 $ à 100 000 $</option>
                <option>Plus de 100 000 $</option>
              </select>
            </div>
            <div class="field">
              <label for="q-type">Type de demande</label>
              <select id="q-type" name="Type de demande">
                <option>Nouveau projet</option>
                <option>Modernisation d’un équipement existant</option>
                <option>Réparation ou dépannage</option>
                <option>Entretien / maintenance préventive</option>
              </select>
            </div>
          </div>
          <div class="step-actions">
            <button class="btn btn--outline" type="button" data-prev>${icon("arrowLeft")} Retour</button>
            <button class="btn btn--blue" type="button" data-next>Continuer ${icon("arrow")}</button>
          </div>
        </fieldset>

        <fieldset class="step">
          <legend class="sr-only">Étape 3 : coordonnées</legend>
          <h2>Vos coordonnées</h2>
          <p>Nous les utilisons uniquement pour vous répondre au sujet de votre projet.</p>
          <div class="form-grid">
            <div class="field">
              <label for="q-nom">Nom complet <span class="req">*</span></label>
              <input id="q-nom" name="Nom" type="text" required autocomplete="name">
              <p class="error">Veuillez indiquer votre nom.</p>
            </div>
            <div class="field">
              <label for="q-ent">Entreprise</label>
              <input id="q-ent" name="Entreprise" type="text" autocomplete="organization">
            </div>
            <div class="field">
              <label for="q-mail">Courriel <span class="req">*</span></label>
              <input id="q-mail" name="email" type="email" required autocomplete="email">
              <p class="error">Veuillez entrer une adresse courriel valide.</p>
            </div>
            <div class="field">
              <label for="q-tel">Téléphone <span class="req">*</span></label>
              <input id="q-tel" name="Téléphone" type="tel" required autocomplete="tel" minlength="10" placeholder="450 555-1234">
              <p class="error">Veuillez entrer un numéro de téléphone valide.</p>
            </div>
            <div class="field full" role="radiogroup" aria-labelledby="lbl-pref">
              <p id="lbl-pref" class="label">Moyen de communication préféré</p>
              <div class="chips">
                <label class="chip"><input type="radio" name="Préférence de contact" value="Téléphone" checked><span>Téléphone</span></label>
                <label class="chip"><input type="radio" name="Préférence de contact" value="Courriel"><span>Courriel</span></label>
                <label class="chip"><input type="radio" name="Préférence de contact" value="Texto"><span>Texto</span></label>
              </div>
            </div>
            <div class="field full">
              <label class="consent"><input type="checkbox" name="Consentement" required> <span>J’accepte que Fidel Domotique utilise ces renseignements pour communiquer avec moi au sujet de ma demande, conformément à la <a href="/politique-de-confidentialite/" target="_blank">politique de confidentialité</a>. <span class="req">*</span></span></label>
              <p class="error">Votre consentement est requis pour traiter la demande.</p>
            </div>
          </div>
          <div class="step-actions">
            <button class="btn btn--outline" type="button" data-prev>${icon("arrowLeft")} Retour</button>
            <button class="btn" type="submit">Envoyer ma demande ${icon("arrow")}</button>
          </div>
          <div class="form-alert" role="alert"></div>
        </fieldset>
      </form>
      <div class="form-status" role="status">
        ${icon("check")}
        <h2>Merci, votre demande a bien été envoyée !</h2>
        <p class="lead">Un membre de notre équipe communiquera avec vous dans les plus brefs délais${SITE.hours.days ? `, du ${SITE.hours.days.toLowerCase()}, de ${SITE.hours.label}` : ""}.</p>
        <a class="btn btn--outline" href="/projets-realises/">Voir nos projets en attendant ${icon("arrow")}</a>
      </div>
    </div>

    <aside class="aside-card" data-reveal="right" aria-label="Pourquoi choisir Fidel Domotique">
      <p class="eyebrow">Pourquoi nous choisir</p>
      <h2 style="font-size:1.5rem">Un seul sous-traitant, de A à Z</h2>
      <ul class="checklist" style="margin:22px 0 28px">
        <li>Équipe qualifiée : mécaniciens industriels, électromécaniciens, techniciens et ingénieur</li>
        <li>Conception, fabrication, installation et mise en service</li>
        <li>Intégration d’automates Schneider Electric</li>
        <li>Suivi à distance et maintenance préventive</li>
        <li>En affaires depuis ${SITE.founded}</li>
      </ul>
      <p style="margin-bottom:6px;color:#fff;font-weight:600">Vous préférez nous écrire ?</p>
      <p style="margin:0"><a href="mailto:${SITE.email}" style="color:#9fbcf0">${SITE.email}</a>${SITE.phone ? `<br><a href="${telHref()}" style="color:#9fbcf0">${SITE.phone}</a>` : ""}<br>${SITE.hours.days}, ${SITE.hours.label}</p>
    </aside>
  </div>
</section>
`;

export default {
  path,
  out: "soumission/index.html",
  title: "Soumission en ligne gratuite | Fidel Domotique",
  description:
    "Demandez une soumission gratuite : automatisation, panneau de contrôle, électromécanique, ventilation ou domotique. Réponse rapide de notre équipe.",
  body,
  ld: [breadcrumbLd(crumbs)],
  solidHeader: false,
};
