# Site Web — Fidel Domotique

Site vitrine professionnel statique (HTML/CSS/JS, aucune dépendance) reconstruit à partir de
l’ancien site WordPress `fideldomotique.wordpress.com`.

## Contenu

| Page | Adresse |
|---|---|
| Accueil | `/` |
| Services C.C.M. (alertes SMS, Schneider Electric) | `/services-ccm/` |
| Industriel | `/industriel/` |
| Industries alimentaires | `/industries-alimentaires/` |
| Agricole | `/agricole/` |
| Résidentiel | `/residentiel/` |
| Projets réalisés (galerie filtrable + visionneuse) | `/projets-realises/` |
| Soumission en ligne (formulaire en 3 étapes) | `/soumission/` |
| Contact (carte + formulaire) | `/contact/` |
| Politique de confidentialité (Loi 25) | `/politique-de-confidentialite/` |

Inclus : `sitemap.xml`, `robots.txt`, données structurées Schema.org (LocalBusiness, Service,
BreadcrumbList), balises Open Graph, image de partage, favicon, page 404, redirections 301 des
anciennes adresses WordPress (`_redirects` pour Netlify, `.htaccess` pour Apache).

## Modifier le site

Les pages HTML sont **générées**. Ne pas modifier les fichiers `.html` directement :

1. Coordonnées, téléphone, licence RBQ, NEQ, courriel du formulaire : `build/lib.mjs` (objet `SITE`).
2. Textes de chaque page : `build/pages/*.mjs`.
3. Styles : `assets/css/style.css` — Animations et formulaires : `assets/js/main.js`.
4. Régénérer :

```bash
node build/build.mjs
```

Le téléphone, le numéro RBQ et le NEQ s’affichent automatiquement partout (en-tête mobile,
pied de page, données structurées) dès qu’ils sont remplis.

## Formulaires (soumission et contact)

Les formulaires sont envoyés par [FormSubmit](https://formsubmit.co) vers l’adresse définie dans
`SITE.formEndpoint`. **Lors du tout premier envoi, FormSubmit envoie un courriel d’activation
à cette adresse : il faut cliquer sur le lien pour activer la réception.** En cas d’échec d’envoi,
le visiteur se voit proposer un lien courriel prérempli.

## Mise en ligne

N’importe quel hébergement statique convient (Netlify, Cloudflare Pages, GitHub Pages, hébergeur
Apache). Publier le contenu de ce dossier à la racine du domaine `fideldomotique.com`, sans le
dossier `build/` si désiré. Après la mise en ligne, soumettre `https://fideldomotique.com/sitemap.xml`
dans Google Search Console et créer/mettre à jour la fiche Google Business Profile avec la même
adresse.

Aperçu local :

```bash
python3 -m http.server 8080
```
