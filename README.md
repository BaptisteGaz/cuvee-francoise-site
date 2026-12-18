# Site vitrine Cuvée Françoise

Site statique (HTML + CSS, aucun CMS), recréé à partir de cuveefrancoise.com (WordPress.com) le 18/12/2026.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | Page d'accueil en français |
| `en/index.html` | Version anglaise |
| `home/index.html` | Redirige l'ancienne URL anglaise WordPress (`/home/`) vers `/en/` |
| `404.html` | Page « introuvable » |
| `assets/css/style.css` | Toute la mise en forme (couleurs et polices en haut du fichier) |
| `assets/js/formulaire.js` | Envoi du formulaire de contact |
| `assets/img/` | Images optimisées (WebP), favicon, image de partage réseaux sociaux |

Les images d'origine en pleine résolution sont dans `../site-cuvee-francoise-sources/` (pas à mettre en ligne).

## Modifier le site avec Claude Code

Ouvrir le dossier dans Claude Code et demander en langage courant, par exemple :
« Ajoute un 5e vin », « Change le texte de la section Mauzac », « Remplace la photo de famille ».
Penser à demander la même modification dans `en/index.html` pour la version anglaise.

Aperçu local : `python3 -m http.server 8000` dans ce dossier, puis ouvrir http://localhost:8000.

## Formulaire de contact (à faire une fois)

Le formulaire utilise Web3Forms (gratuit, 250 messages/mois, adresse email jamais visible dans le code) :
1. Aller sur https://web3forms.com, saisir l'adresse email qui doit recevoir les messages.
2. Copier la clé d'accès reçue par email.
3. Remplacer `A_REMPLACER_PAR_LA_CLE_WEB3FORMS` dans `index.html` et `en/index.html`.

## Mise en ligne (GitHub Pages, gratuit)

1. Créer un dépôt GitHub et y pousser le contenu de ce dossier.
2. Dépôt > Settings > Pages : source = branche `main`, dossier `/`. Vérifier le site sur https://baptistegaz.github.io/cuvee-francoise-site/, puis seulement ensuite saisir le domaine personnalisé `cuveefrancoise.com`.
3. Chez WordPress.com, Gérer > Domaines > cuveefrancoise.com > DNS records :
   - remplacer les enregistrements A par : `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www` en CNAME vers `<utilisateur>.github.io`
4. Attendre la propagation (jusqu'à 24 h), puis cocher « Enforce HTTPS » dans Settings > Pages.
5. Une fois le nouveau site vérifié en ligne : annuler le plan WordPress.com, mais **garder l'abonnement du domaine** (ce sont deux abonnements distincts).

Note : le domaine n'a aucun enregistrement MX (pas d'email @cuveefrancoise.com), la bascule DNS ne coupe donc aucune messagerie.
