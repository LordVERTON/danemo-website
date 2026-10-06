# DANEMO — SEO, visibilité locale et acquisition organique

> Référence : **06/10/2026**. Audit documentaire de `daniel-dev-roadmap`, commit de départ `3b81481`. Source de vérité technique et fonctionnelle du SEO ; suivi des lots dans [ROADMAP.md](ROADMAP.md). Ce document décrit des changements futurs, sans les implémenter.

## 1. Objectif

Acquérir des demandes qualifiées pour les prestations réellement proposées par DANEMO, rendre les informations fiables et faciliter le contact et le suivi. Une meilleure indexabilité est un prérequis, pas une garantie de classement, de résultat enrichi ou de volume commercial.

L'état du code constaté ci-dessous vient exclusivement des fichiers de cette branche ; l'audit Vercel est identifié séparément. Un audit Vercel CLI et HTTP de la production a été effectué le 06/10/2026 (§7). Search Console et Google Business Profile n'ont pas été audités avec accès propriétaire ; leurs résultats restent à vérifier humainement. Une route présente dans le dépôt ne prouve ni sa disponibilité publique ni son indexation.

Les statuts `[x]` désignent seulement un fait suffisamment établi dans le dépôt. Les chantiers partiels restent `[ ]` avec mention de la base. Les décisions PO validées au §21 priment sur les anciennes propositions : domaine `https://danemo.be`, suivi `/tracking`, service maritime unique et réponse commerciale sous 48 h ouvrées. Les autres textes de metadata restent à relire ; aucune modalité non confirmée ne doit être publiée. Les responsables cités sont des rôles à attribuer, pas des personnes déjà mandatées.

Le périmètre documentaire reste `README.md`, `docs/ROADMAP.md`, `docs/SEO.md`. Aucun dossier `docs/features/` ni nouvelle convention globale. [WORKFLOWS.md](WORKFLOWS.md), [TESTS_WORKFLOWS.md](TESTS_WORKFLOWS.md) et le [référentiel opérationnel](workflows/README.md) gardent leur rôle. Réception Bruxelles, file « À traiter », dashboard opérateur, recherche globale, validation e-mail/téléphone, clients, commandes et statuts existants sont préservés.

## 2. État actuel

### 2.1 Bases vérifiées

| État | Constat limité au dépôt | Preuve |
| --- | --- | --- |
| [x] | Next.js App Router, document `html lang="fr"` | `app/`, `app/layout.tsx` |
| [x] | `metadataBase = https://www.danemo.be`, metadata globales, template de title, Open Graph global et Twitter global | `app/layout.tsx` ; OG utilise `/images/logo.webp`, Twitter utilise `summary` |
| [x] | `robots.ts` présent, exclut `/admin` et `/api`, déclare le sitemap sur `https://www.danemo.be` | `app/robots.ts` |
| [x] | `sitemap.ts` présent, 11 URL manuelles sur `https://www.danemo.be` | `app/sitemap.ts` |
| [x] | Un H1 dans chaque principale page publique observée : accueil, services, tarifs, tracking, contact, blog, archives et les quatre articles | Fichiers `page.tsx` correspondants ; comptage source, recette DOM encore à faire |
| [x] | Contenu textuel important prévu en HTML, notamment accueil, services et articles statiques | JSX des pages serveur ; fallback `noscript` pour les révélations dans `app/layout.tsx` ; HTML de production à recetter |
| [x] | France, Belgique, Luxembourg, Pays-Bas, Allemagne et Cameroun visibles dans le contenu d'accueil | `app/page.tsx`, données `from`/`to` et section géographique |
| [x] | Coordonnées Bruxelles, Douala et Yaoundé, liens `tel:` et `mailto:` présents | `app/contactez-nous/page.tsx`, `components/footer.tsx`, `components/header.tsx` ; présence ne vaut pas validation NAP |
| [x] | Blog et quatre pages d'articles statiques, plus une archive | `app/blog/page.tsx`, `app/blog/anciens/page.tsx` et quatre dossiers d'articles |
| [x] | Premiers attributs alt, dont un alt vide décoratif, et fichiers WebP présents | `app/page.tsx`, `app/services/page.tsx`, `public/images/` ; qualité complète non acquise |
| [x] | Titles/descriptions spécifiques pour services, tarifs, blog, archives et articles ; également pour contact et suivi via leurs layouts serveur | `app/services/page.tsx`, `app/tarifs/page.tsx`, `app/blog/**/page.tsx`, `app/contactez-nous/layout.tsx`, `app/tracking/layout.tsx` |

**Correction de l'hypothèse initiale :** `/contactez-nous/page.tsx` et `/tracking/page.tsx` sont bien des Client Components, mais leurs layouts serveur exportent déjà des metadata spécifiques. Il serait inexact de documenter une absence de title/description propres à ces routes. Les canonicals et déclinaisons sociales restent à compléter. La séparation serveur/client existe donc déjà à cet endroit.

### 2.2 Lacunes et travaux ouverts

| État | Travail restant / limite observée | Référence |
| --- | --- | --- |
| [ ] | Définir les canonicals explicites et la stratégie de canonicalisation ; aucune identifiée (base présente : `metadataBase`, qui ne crée pas seul une canonical) | `app/layout.tsx` et recherche dans `app/`, `components/`, `lib/` |
| [ ] | Traiter les domaines/aliases inventoriés ; `danemo.app` sert la même production en 200, son éventuelle fonction distincte reste à décider | Audit Vercel/HTTP §7 ; `lib/notify.ts` et `lib/notification-templates.ts` ont aussi des usages e-mail à préserver |
| [ ] | Ajouter JSON-LD, `BreadcrumbList` et Article/BlogPosting ; aucun identifié dans le code inspecté | Recherche `application/ld+json`, `BreadcrumbList` |
| [ ] | Créer les pages service SEO dédiées après arbitrage (base présente : services regroupés en sections et ancres dans `/services`) | `app/services/page.tsx` ; aucune sous-route service |
| [ ] | Compléter le SEO de `/tracking`, URL définitivement conservée par le PO, sans migration | `app/tracking/`, navigation, footer, notifications |
| [ ] | Compléter metadata, canonical et partage social page par page, dont chaque article (base présente : titles/descriptions et social global) | Matrice §8 |
| [ ] | Rendre le sitemap complet pour la cible et ses dates fiables : `lastModified: new Date()` pour toutes les URL, liste manuelle, `priority` sans signal Google | `app/sitemap.ts` ; articles actuels déjà inclus |
| [ ] | Étendre footer et maillage à la cible (base présente : 4 liens services à ancres, liens généraux et coordonnées) | `components/footer.tsx` |
| [ ] | Créer `/a-propos`, `/faq` et les quatre pages légales (base présente : présentation et FAQ intégrées à l'accueil) | Routes absentes ; aucune vraie FAQ dédiée |
| [ ] | Créer une 404 spécifique DANEMO ; aucun `not-found` identifié | Inventaire `app/` |
| [ ] | Réconcilier la découverte des articles (base présente : 4 routes, 2 cartes sur `/blog`, 2 sur `/blog/anciens`, archive liée depuis le blog) | Pas de preuve que les deux archives soient orphelines ; §15 |
| [ ] | Décider la publication CMS/Puck (base présente : API publique, lecteurs de contenu, éditeur/rendu Puck ; pas de page publique dynamique `app/blog/[slug]/page.tsx`) | `app/api/public/blog-posts/route.ts`, `lib/public-blog-posts.ts`, `components/blog-builder/` |
| [ ] | Optimiser les images (partiellement implémenté : Next Image, WebP, alt ; `images.unoptimized = true`) | `next.config.mjs`, inventaire §13 |
| [ ] | Définir une vraie stratégie hreflang après traductions (base présente : fondation produit FR/EN cochée dans la roadmap, sans équivalents SEO localisés identifiés) | Aucun hreflang identifié |
| [ ] | Capturer mesures Search Console et Core Web Vitals ; aucun rapport/baseline versionné identifié | Ne signifie pas qu'aucun compte externe n'existe |

Autres routes à conserver dans l'inventaire : `/contact` est un alias avec redirection permanente prévue par `next.config.mjs` vers `/contactez-nous` et une page de redirection ; vérifier le statut réel sans chaîne. `/new-client-form` est un formulaire public métier existant, absent du sitemap et sans metadata locale identifiée : arbitrer son indexation sans retirer cette fonctionnalité. Recommandation : utilitaire `noindex`, hors sitemap, sans données personnelles dans les metadata. L'accès public à un formulaire ne rend pas ses données indexables.

## 3. Principes SEO DANEMO

Prioriser l'intention réelle combinant **origine, destination, type d'envoi, type de marchandise et besoin opérationnel**. Exemples de requêtes à documenter : fret maritime Cameroun ; fret aérien Cameroun ; transport Belgique Cameroun ; prix envoi colis Cameroun ; dédouanement véhicule Cameroun ; conteneur Anvers Douala ; déménagement international Cameroun ; importer marchandises Europe Cameroun ; ramette papier Cameroun.

**Une URL indexable principale = une intention dominante.** Ne pas multiplier des pages répondant essentiellement au même besoin. La présence d'un mot-clé dans ce document ne prouve ni son volume ni l'existence du service. Affiner avec requêtes Search Console, demandes reçues et validation des équipes.

Présenter étapes, documents, limites, conditions tarifaires, responsabilités et moyen de contact. Privilégier une information originale et utile ; aucun quota de mots, aucune répétition forcée de pays ou de mots-clés. Une page doit répondre complètement à l'intention avec le minimum de longueur nécessaire. Ne pas créer une page par combinaison ville/service sans contenu local spécifique.

## 4. Architecture URL cible

Architecture cible validée par le PO pour le premier lot. `/services/transport-maritime` est exclue : l'unique page maritime est `/services/fret-maritime`. Les modalités encore ouvertes au §21 n'autorisent pas de promesses non validées ; chaque page doit apporter un contenu utile avant son ajout au sitemap. Les quatre pages légales restent un chantier P1 complémentaire.

```text
/
/services
/services/fret-maritime
/services/fret-aerien
/services/dedouanement
/services/manutention
/services/logistique
/services/negoce
/services/commerce-general
/services/demenagement-international
/services/demenagement-diplomatique
/services/papier-canon-cameroun
/tarifs
/tracking
/a-propos
/faq
/contactez-nous
/blog
/mentions-legales
/politique-de-confidentialite
/politique-de-cookies
/conditions-generales
```

Conserver les quatre URL d'articles et `/blog/anciens` tant qu'un changement n'est pas justifié ; ajouter les nouvelles URL `/blog/<slug-validé>` après contrôle d'unicité. L'architecture cible n'impose pas de renommer les articles existants.

### Suivi conservé et migration des anciennes ancres

**Décision PO validée : `/tracking` reste l'URL publique de suivi.** Aucune migration vers une nouvelle route n'est prévue. Compléter sa canonical et ses metadata sur `https://danemo.be/tracking`. Tester références, paramètres utilisés, anciens QR imprimés et liens des notifications sans données clients réelles. Préserver API et routes opérateur ; l'harmonisation SEO ne doit pas perturber les parcours métier.

Les fragments `#...` ne sont pas transmis au serveur HTTP : aucune vraie redirection serveur 301 ne peut cibler spécifiquement `/services#fret`. Conserver `/services` comme hub, mettre à jour tous les liens internes vers les pages finales, et garder si possible les identifiants historiques utiles. Une compatibilité client-side temporaire est envisageable pour les anciens hashes, avec date de retrait, sans la présenter comme une redirection HTTP ou comme un signal SEO serveur.

| Ancien lien | Traitement futur |
| --- | --- |
| `/services#fret` | Section de choix maritime/aérien conservée dans le hub ; ne pas deviner un service unique si le hash est ambigu |
| `/services#dedouanement` | Liens internes vers `/services/dedouanement`, bookmark encore utilisable |
| `/services#negoce` | Liens internes vers `/services/negoce`, bookmark encore utilisable |
| `/services#demenagement` | Liens internes vers `/services/demenagement-international`, bookmark encore utilisable |

Recette : accès direct à chaque bookmark, navigation interne, retour navigateur et JavaScript désactivé pour le hub. Le sitemap ne contient que les nouvelles URL canoniques et le hub, sans fragment ni alias.

## 5. Cartographie intention / page / mot-clé

« Dédiée » signifie une page distincte uniquement si offre, contenu et intention le justifient. La priorité P0 architecture ne vaut pas autorisation de publier toutes les pages conditionnelles. Les variantes longues et accents appartiennent au texte, sans créer des URL concurrentes.

| URL | Intention | Mot-clé principal | Mots-clés secondaires | Public cible | Statut actuel | Statut cible | Priorité | Décision préalable éventuelle |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | Comprendre DANEMO et s'orienter | transport Belgique Cameroun | Europe Cameroun, DANEMO | Tous | Présente | Entrée marque et orientation | P0 | Périmètre géographique validé |
| `/services` | Choisir la prestation | services logistiques Cameroun | fret, douane, déménagement | Tous | Hub à ancres | Hub vers pages dédiées | P0 | Catalogue réel |
| `/services/fret-maritime` | Organiser un envoi maritime Europe → Cameroun | fret maritime Cameroun | transport maritime, groupage, conteneurs, Anvers Douala | Particuliers, diaspora, commerçants, entreprises | Section fret commune | Page maritime unique | P0 | Service unique validé ; détails d'envoi à expliciter sans page concurrente |
| `/services/fret-aerien` | Expédier par avion | fret aérien Cameroun | délais, aéroports, colis urgents | Particuliers, entreprises | Section fret commune | Dédiée aérien | P0 | Offre, aéroports, tarifs et restrictions |
| `/services/dedouanement` | Préparer et faire dédouaner | dédouanement véhicule Cameroun | documents, marchandises, douane Douala | Importateurs, diaspora | Section dédiée dans hub | Dédiée service | P0 | Rôle et agréments réels |
| `/services/manutention` | Faire manipuler/conditionner des biens | manutention marchandises Cameroun | chargement, emballage, caisses | Expéditeurs, entreprises | Pas de route dédiée | Dédiée conditionnelle | P1 | Service autonome ou étape d'un autre service |
| `/services/logistique` | Organiser stockage et flux | logistique Europe Cameroun | entreposage, réception, distribution | PME, importateurs | Pas de route dédiée | Page dédiée du premier lot | P0 | Stockage validé ; frais de magasinage à préciser |
| `/services/negoce` | Se fournir et importer depuis l'Europe | importer marchandises Europe Cameroun | sourcing, achats, consolidation | PME camerounaises | Section négoce | Dédiée B2B | P0 | Principe du négoce validé ; expliquer les modalités réelles |
| `/services/commerce-general` | Acheter dans les boutiques | commerce général Cameroun | produits bureau, électroménager | Acheteurs locaux | Section du hub | Dédiée vente locale | P1 | Catalogue et boutiques |
| `/services/demenagement-international` | Organiser un déménagement | déménagement international Cameroun | effets personnels, Europe Cameroun | Particuliers, expatriés | Section déménagement | Dédiée généraliste | P1 | Prestations réellement incluses |
| `/services/demenagement-diplomatique` | Organiser une mission diplomatique | déménagement diplomatique Cameroun | missions, inventaire, formalités | Institutions, diplomates | Article, pas de page service | Dédiée conditionnelle | P1 | Expertise et différenciation prouvées |
| `/services/papier-canon-cameroun` | Acheter le papier proposé | ramette papier Cameroun | papier Canon, A4, prix, disponibilité | Bureaux, revendeurs | Ramettes citées, marque non établie | Dédiée conditionnelle | P1 | Référence Canon réelle, droit d'usage, prix/stock |
| `/tarifs` | Estimer le coût de son envoi | prix envoi colis Cameroun | tarif m³, frais, devis | Expéditeurs | Présente | Référence tarifaire claire | P0 | Grille et exclusions approuvées |
| `/tracking` | Consulter son expédition | suivi colis DANEMO | suivi conteneur, référence | Clients | Présente | Entrée canonique conservée, sans résultats personnels indexables | P0 | URL validée ; préserver références et QR |
| `/a-propos` | Vérifier l'entreprise | DANEMO SRL | équipe, Bruxelles, Cameroun | Prospects, partenaires | Absente | Identité et preuves | P1 | Informations légales/équipe |
| `/faq` | Résoudre les questions transversales | questions envoi Cameroun | documents, emballage, retrait | Prospects, clients | FAQ accueil seulement | FAQ indexable utile | P1 | Réponses métier validées |
| `/contactez-nous` | Contacter le bon établissement | contact DANEMO | Bruxelles, Douala, Yaoundé | Tous | Présente | Contact/NAP et conversion fiables | P0 | NAP et engagement de réponse |
| `/blog` | Trouver un guide opérationnel | conseils expédition Cameroun | guides fret, douane | Prospects, clients | 2 cartes et lien archives | Index éditorial complet ou paginé | P1 | Politique archives/CMS |
| `/mentions-legales` | Identifier l'éditeur | mentions légales DANEMO | siège, BCE, TVA | Tous | Absente | Page légale validée | P1 | Juriste et identité |
| `/politique-de-confidentialite` | Comprendre les traitements | confidentialité DANEMO | données, droits, conservation | Utilisateurs | Absente | Information réelle et validée | P1 | Traitements et responsables |
| `/politique-de-cookies` | Comprendre et gérer les traceurs | cookies DANEMO | consentement, préférences | Visiteurs | Absente | Politique alignée sur les outils réels | P1 | Inventaire des traceurs |
| `/conditions-generales` | Connaître les conditions contractuelles | conditions générales DANEMO | transport, paiement, responsabilité | Clients | Absente | Conditions validées | P1 | Modèle contractuel et assurance |

La cartographie des articles existants et futurs figure au §15. `/blog/anciens` vise la navigation d'archives, `/contact` reste un alias hors sitemap, et `/new-client-form` reste un parcours utilitaire dont le statut doit être arbitré.

## 6. Cannibalisation

**Décision PO définitive (D02) : fret maritime et transport maritime correspondent à un seul service.** L'arbitrage n'est plus bloquant. Ne pas créer `/services/transport-maritime` ; toute l'intention maritime est portée par `/services/fret-maritime`.

Cette page couvre naturellement fret maritime, transport maritime, groupage, conteneurs, Europe → Cameroun et Anvers → Douala lorsque pertinent. Expliquer les modalités et publics dans des sections utiles plutôt que séparer artificiellement groupage/transport en deux pages concurrentes. Les guides sur les capacités ou le trajet restent pédagogiques et renvoient à cette page unique.

L'existence du stockage et le principe du négoce sont validés. Différencier néanmoins les contenus logistique/manutention/hub, négoce/commerce général, déménagement international/diplomatique, tarifs/guide des coûts et papier/guide de prix par leur besoin utilisateur. Une différence de vocabulaire ne justifie pas une duplication. À J60/J90, examiner les requêtes et pages concurrentes sans remettre en discussion la décision maritime validée.

## 7. Canonicalisation

**P0 — domaine officiel et canonique validé par le PO : `https://danemo.be`.** La configuration actuelle du code et la redirection de production sont à corriger dans le premier lot P0.1, pas dans cette tâche documentaire.

| Variante | Action future | Preuve d'acceptation |
| --- | --- | --- |
| `https://danemo.be` | Origine canonique officielle, sans www | Pages finales 200, canonical auto-référente |
| `https://www.danemo.be/*` | Redirection permanente vers `https://danemo.be/*` | Même chemin utile, sans boucle ni chaîne inutile |
| HTTP www et non-www | Redirection permanente vers HTTPS sans www | Paramètres métier utiles conservés ; protocole/hôte harmonisés |
| `https://danemo.app` | Confirmer une éventuelle fonction produit distincte ; sinon rediriger vers `https://danemo.be` | Aucune seconde version indexable ; préserver les usages e-mail |
| Autres aliases publics | Inventorier avec Vercel et décider de leur traitement | Aucune copie publique concurrente |
| Domaines Vercel preview/staging | Protection et non-indexation ; jamais URL publique ou canonical | Recette sur domaine réel, sans directive noindex accidentelle en production |

Chaque page indexable a une canonical absolue vers elle-même, sans hash ni paramètre de campagne, sur l'origine approuvée. Harmoniser chemins, slash final, casse, OG URL, `@id`/URL JSON-LD, liens et sitemap. Une canonical est un signal : Google peut choisir une autre URL ; suivre les deux valeurs dans Search Console. Les redirections constituent le traitement des vrais aliases, pas une canonical seule.

Pour le suivi : séparer l'entrée publique informative des résultats contenant une référence/QR ou des données de commande. Une canonical vers `/tracking` ne remplace ni confidentialité ni non-indexation des résultats. Définir le traitement des paramètres sans casser l'accès client. Les domaines de preview ne deviennent pas sûrs par simple canonical vers la production.

### Audit Vercel CLI et HTTP — 06/10/2026

Audit réalisé depuis le dossier déjà lié, sans `vercel link`, création de projet, changement de branche de production, déploiement ou promotion. `.vercel/project.json` préexistant indique `danemo-be` ; **`vercel project inspect danemo-be` confirme ce projet côté Vercel**. Le nom attendu n'a donc pas été pris pour une preuve à lui seul.

| Élément | Observation |
| --- | --- |
| CLI et identité | Vercel CLI **59.20.0**, utilisateur **vertondan-9283**, scope **vertondan-9283s-projects** |
| Exécution Windows | `vercel.ps1` bloqué par la politique PowerShell ; utilisation de `vercel.cmd`, sans changer cette politique |
| Projet lié | **danemo-be**, racine `.`, framework Next.js ; liaison locale conservée |
| Repository / production branch | Projet relié à `danemo-website`, **production branch = main**, confirmé par lecture API via CLI ; branche de travail toujours `daniel-dev-roadmap` |
| Dernière production READY | `https://danemo-5qol1ibvp-vertondan-9283s-projects.vercel.app`, créée le **01/10/2026 à 19:09:10 Europe/Zurich**, target production, état Ready |
| Domaines attachés retournés par l'API projet | `danemo.be`, `www.danemo.be`, `danemo.app`, `danemo-be.vercel.app`, `danemo.vercel.app`, tous indiqués verified |
| Autres aliases du déploiement | `danemo-be-vertondan-9283s-projects.vercel.app` et `danemo-be-git-main-vertondan-9283s-projects.vercel.app` |
| DNS `danemo.be` | Domaine enregistré/hébergé DNS chez un tiers ; nameservers observés `ns1.combell.eu`, `ns3.combell.net`, `ns4.combell.net` ; Edge Network yes. Les marqueurs CLI de nameservers ne prouvent pas une panne |
| DNS `danemo.app` | Registrar/nameservers Vercel, Edge Network yes ; attaché au même projet |
| Bulk redirects | `vercel redirects list` retourne forbidden : fonctionnalité indisponible pour le forfait Hobby ou Pro Trial. Inventaire bulk **non obtenu**, pas « aucune redirection » |
| Redirection applicative versionnée | `next.config.mjs` prévoit `/contact → /contactez-nous`, permanent ; sa réponse en production n'a pas été testée dans cet audit |

Les réponses HTTP suivantes ont été obtenues par GET public avec `curl.exe`, sans suivre les redirections ni envoyer de secret :

| URL / domaine | Configuration Vercel lue | Réponse HTTP observée | Écart avec la cible PO |
| --- | --- | --- | --- |
| `https://danemo.be/` | redirect vers `www.danemo.be`, code 301 | **301 → https://www.danemo.be/** | Sens inverse de la cible ; supprimer ce sens lors du futur changement approuvé |
| `https://www.danemo.be/` | Aucun redirect de domaine | **200** ; `/services` également 200 | Devra rediriger vers le domaine sans www |
| `https://danemo.app/` | Aucun redirect de domaine | **200** ; `/services` également 200 | Alias public de la même production ; candidat doublon, indexation Google réelle non vérifiée |
| `https://danemo.be/robots.txt` | Règle de domaine actuelle | **301 → https://www.danemo.be/robots.txt** | Future réponse directe attendue sur l'apex canonique |
| `https://danemo.be/sitemap.xml` | Règle de domaine actuelle | **301 → https://www.danemo.be/sitemap.xml** | Future réponse directe attendue sur l'apex canonique |

L'inspection de la dernière production fournit les aliases, sans démontrer l'indexation effective de chacun. Les protections des previews et l'accès anonyme aux aliases Vercel n'ont pas été testés. L'audit ne conclut donc pas qu'ils sont déjà correctement non indexables.

Commandes de consultation exécutées : `vercel --version`, `vercel whoami`, `vercel list --prod`, `vercel domains ls`, `vercel domains inspect danemo.be`, `vercel domains inspect www.danemo.be`, `vercel domains inspect danemo.app`, `vercel redirects list`, `vercel project inspect danemo-be`, `vercel inspect <production-url>`. Les lectures `vercel api /v9/projects/danemo-be --method GET` et `vercel api /v9/projects/danemo-be/domains --method GET`, avec le scope existant, ont complété l'audit ; seules les propriétés projet/branche/domaines nécessaires ont été affichées, jamais les variables d'environnement.

**Incident d'audit à ne pas masquer :** `vercel httpstat /` a automatiquement généré un **jeton de contournement de protection de déploiement au niveau du projet** avant d'échouer car le binaire `httpstat` est absent. Aucun jeton n'a été affiché ni copié dans cette documentation. `vercel curl /` a ensuite renvoyé 200 et ciblé automatiquement `https://danemo.app/`, ce qui ne permet pas de considérer cette commande sans cible comme une vérification du domaine canonique. Ces commandes ne sont donc pas strictement sans effet de bord dans cet environnement. Les vérifications suivantes ont utilisé uniquement des GET publics sans contournement.

Aucun domaine, DNS, redirect, alias, variable d'environnement ou déploiement n'a été modifié. **Il n'est cependant pas possible de certifier une absence absolue de mutation Vercel : la création automatique du jeton est une exception observée.** Aucune révocation/modification corrective n'a été tentée, car elle constituerait une nouvelle mutation non autorisée ; sa revue par le propriétaire du projet reste à prévoir. Pour les futurs audits strictement read-only, éviter tout mécanisme qui génère automatiquement un jeton.

### Cible Vercel future après cet audit

`https://danemo.be` servira le site canonique ; `https://www.danemo.be/*` redirigera de manière permanente vers `https://danemo.be/*`, en conservant les chemins et paramètres métier utiles. Le sens actuellement observé doit être remplacé sans créer de boucle. `danemo.app` devra rediriger vers `https://danemo.be` si aucune fonction produit distincte ne lui est attribuée. Les aliases et previews Vercel ne seront ni URL publiques de référence ni canonicals ; leur protection/non-indexation doit être vérifiée.

La production branch reste actuellement `main` ; aucune fusion, rebase, modification du lien Git ou promotion n'est autorisée par cette tâche. La prochaine phase travaillera sur `daniel-dev-roadmap`, créera un preview et attendra une validation humaine explicite avant toute application/promotion en production. Le workflow ci-dessous détaille les contrôles. **Cette cible n'est pas appliquée ici.**

## 8. Metadata

### Contrat commun

Revoir explicitement `/`, `/services`, `/tarifs`, `/tracking`, `/contactez-nous`, `/blog`, chaque article, chaque service futur, `/a-propos`, `/faq` et les pages légales. Le title et la description doivent être courts, descriptifs, uniques, fidèles au contenu et orientés utilisateur. **60 caractères pour un title et 155 pour une description sont des repères éditoriaux, pas des plafonds Google.** Vérifier l'aperçu sans tronquer artificiellement une information utile ; Google peut réécrire l'affichage. [Documentation titles](https://developers.google.com/search/docs/appearance/title-link) et [snippets](https://developers.google.com/search/docs/appearance/snippet).

La matrice ci-dessous définit les valeurs finales proposées. `C(path)` signifie `https://danemo.be` + le chemin, domaine désormais validé par le PO. Chaque ligne a une canonical propre. Pour **chaque ligne**, OG title = title final et OG description = description proposée ; OG URL = canonical ; Twitter, lorsqu'activé, reprend title/description/image avec carte adaptée (`summary_large_image` si le média s'y prête). Ces règles explicites évitent des colonnes répétées tout en définissant chaque champ. Le suffixe de marque ne doit apparaître qu'une fois malgré le template global.

Les identifiants d'images `OG-*` désignent des **assets à produire**, pas des fichiers existants : image originale liée au sujet, URL absolue stable, 1200×630 ou format social approprié, alternative descriptive et droits de diffusion validés. Les pages légales peuvent partager un visuel institutionnel. Aucun OG ne doit révéler une référence de commande, une identité client ou un résultat privé.

| Page | Title final proposé | Meta description proposée (également OG description) | Canonical | H1 attendu | Image OG/Twitter à produire |
| --- | --- | --- | --- | --- | --- |
| `/` | Transport Europe–Cameroun — DANEMO | Découvrez les services DANEMO entre l'Europe et le Cameroun : expédition, dédouanement et déménagement. Choisissez le service adapté à votre projet. | C(`/`) | Vos expéditions entre l'Europe et le Cameroun | OG-accueil |
| `/services` | Services de transport et logistique — DANEMO | Comparez les prestations DANEMO pour expédier, dédouaner ou déménager vers le Cameroun et trouvez le bon interlocuteur. | C(`/services`) | Nos services entre l'Europe et le Cameroun | OG-services |
| `/services/fret-maritime` | Fret et transport maritime vers le Cameroun — DANEMO | Préparez vos envois maritimes Europe–Cameroun : groupage, conteneurs et départs d'Anvers vers Douala. Réponse sous 48 h ouvrées. | C(`/services/fret-maritime`) | Fret et transport maritime vers le Cameroun | OG-maritime |
| `/services/fret-aerien` | Fret aérien vers le Cameroun — DANEMO | Vérifiez les possibilités d'envoi aérien, les documents et les restrictions pour votre marchandise. Contactez DANEMO pour étudier votre expédition. | C(`/services/fret-aerien`) | Expédier par fret aérien vers le Cameroun | OG-aerien |
| `/services/dedouanement` | Dédouanement au Cameroun — DANEMO | Préparez les documents de votre véhicule ou de vos marchandises et découvrez les étapes d'accompagnement proposées par DANEMO. | C(`/services/dedouanement`) | Préparer votre dédouanement au Cameroun | OG-douane |
| `/services/manutention` | Manutention et conditionnement — DANEMO | Découvrez les opérations de manutention et de protection proposées pour vos biens, ainsi que les conditions de prise en charge à confirmer. | C(`/services/manutention`) | Manutention et conditionnement de vos marchandises | OG-manutention |
| `/services/logistique` | Logistique Europe–Cameroun — DANEMO | Organisez la réception, le stockage et les flux de vos marchandises avec des prestations définies selon vos besoins opérationnels. | C(`/services/logistique`) | Organiser vos flux logistiques | OG-logistique |
| `/services/negoce` | Achats en Europe pour les entreprises au Cameroun — DANEMO | Préparez vos achats en Europe et leur acheminement vers le Cameroun : fournisseurs, regroupement et accompagnement à convenir. | C(`/services/negoce`) | Vos achats en Europe pour votre entreprise au Cameroun | OG-negoce |
| `/services/commerce-general` | Commerce général au Cameroun — DANEMO | Retrouvez les catégories de produits proposées dans les boutiques DANEMO au Cameroun et contactez l'équipe pour leur disponibilité. | C(`/services/commerce-general`) | Les boutiques et produits DANEMO au Cameroun | OG-boutiques |
| `/services/demenagement-international` | Déménagement international vers le Cameroun — DANEMO | Préparez votre déménagement : inventaire, emballage, documents et transport de vos effets personnels. Faites préciser les prestations de votre devis. | C(`/services/demenagement-international`) | Votre déménagement international vers le Cameroun | OG-demenagement |
| `/services/demenagement-diplomatique` | Déménagement diplomatique au Cameroun — DANEMO | Étudiez l'organisation de votre déménagement de mission : interlocuteurs, inventaire et formalités à valider selon votre situation. | C(`/services/demenagement-diplomatique`) | Organiser un déménagement diplomatique | OG-diplomatique |
| `/services/papier-canon-cameroun` | Papier Canon au Cameroun — DANEMO | Consultez les références de papier Canon réellement proposées par DANEMO, leurs caractéristiques et les modalités de commande au Cameroun. | C(`/services/papier-canon-cameroun`) | Papier Canon : références disponibles au Cameroun | OG-papier |
| `/tarifs` | Tarifs d'envoi vers le Cameroun — DANEMO | Fret maritime à partir de 600 €/m³ : consultez les tarifs et conditions, puis demandez votre devis. Réponse sous 48 h ouvrées. | C(`/tarifs`) | Comprendre le prix de votre envoi au Cameroun | OG-tarifs |
| `/tracking` | Suivi de colis et conteneurs — DANEMO | Consultez le suivi de votre expédition avec votre référence DANEMO et retrouvez un contact si vous avez besoin d'aide. | C(`/tracking`) | Suivre votre expédition DANEMO | OG-suivi |
| `/a-propos` | À propos de DANEMO SRL | Découvrez l'histoire, l'équipe et les implantations de DANEMO SRL, ainsi que les informations permettant d'identifier votre interlocuteur. | C(`/a-propos`) | DANEMO SRL, notre équipe et notre histoire | OG-equipe |
| `/faq` | Questions fréquentes sur vos envois — DANEMO | Retrouvez les réponses pratiques pour préparer un envoi, comprendre les documents nécessaires et organiser le suivi ou le retrait. | C(`/faq`) | Vos questions sur les expéditions DANEMO | OG-faq |
| `/contactez-nous` | Contacter DANEMO à Bruxelles, Douala et Yaoundé | Contactez DANEMO à Bruxelles, Douala ou Yaoundé pour votre projet ou votre devis. Réponse sous 48 h ouvrées. | C(`/contactez-nous`) | Contactez l'équipe DANEMO | OG-contact |
| `/blog` | Guides d'expédition Europe–Cameroun — DANEMO | Consultez nos guides pour préparer vos colis, vos documents et vos achats entre l'Europe et le Cameroun. | C(`/blog`) | Guides et conseils pour vos expéditions | OG-blog |
| `/mentions-legales` | Mentions légales — DANEMO | Consultez les informations légales sur l'éditeur du site DANEMO et ses coordonnées professionnelles. | C(`/mentions-legales`) | Mentions légales | OG-institutionnel |
| `/politique-de-confidentialite` | Politique de confidentialité — DANEMO | Découvrez comment DANEMO traite les données personnelles, les durées de conservation et les moyens d'exercer vos droits. | C(`/politique-de-confidentialite`) | Politique de confidentialité | OG-institutionnel |
| `/politique-de-cookies` | Politique de cookies — DANEMO | Comprenez les cookies et traceurs utilisés sur le site DANEMO et les moyens de gérer vos choix. | C(`/politique-de-cookies`) | Politique de cookies | OG-institutionnel |
| `/conditions-generales` | Conditions générales — DANEMO | Consultez les conditions applicables aux prestations DANEMO, au paiement et aux responsabilités définies dans votre contrat. | C(`/conditions-generales`) | Conditions générales | OG-institutionnel |
| `/blog/anciens` | Archives des guides DANEMO | Retrouvez les anciens guides DANEMO sur l'envoi de colis et le déménagement, avec leurs dates et mises à jour utiles. | C(`/blog/anciens`) | Archives des guides DANEMO | OG-archives |
| `/blog/entreprises-africaines` | Acheter en Europe pour son entreprise au Cameroun — DANEMO | Préparez vos achats professionnels en Europe : coordination des fournisseurs, regroupement des envois et documents à vérifier. | C(`/blog/entreprises-africaines`) | Entreprises camerounaises : préparer vos achats en Europe | OG-article-achats |
| `/blog/envoi-conteneur-erreurs` | Envoi d'un conteneur : les erreurs à éviter — DANEMO | Anticipez les erreurs de volume, d'emballage, de documents et de préparation avant l'expédition de votre conteneur. | C(`/blog/envoi-conteneur-erreurs`) | Les erreurs à éviter avant d'envoyer un conteneur | OG-article-erreurs |
| `/blog/envoi-colis-afrique` | Envoyer un colis en Afrique : préparer son expédition — DANEMO | Préparez votre colis, vos documents et les informations nécessaires au devis avant un envoi vers une destination desservie. | C(`/blog/envoi-colis-afrique`) | Préparer l'envoi de votre colis en Afrique | OG-article-colis |
| `/blog/demenagement-diplomatique` | Préparer un déménagement diplomatique — DANEMO | Retrouvez les points à vérifier pour un déménagement de mission : inventaire, documents, emballage et coordination des interlocuteurs. | C(`/blog/demenagement-diplomatique`) | Préparer les étapes d'un déménagement diplomatique | OG-article-mission |

Pour chaque **nouvel article**, le §15 fournit intention, URL proposée, title/H1 et description. Appliquer exactement le même contrat C(path), OG title/description et Twitter, avec image `OG-article-<slug>` propre au sujet. Ne pas mettre un article en ligne avec les seuls champs globaux.

Routes utilitaires : conserver `/tracking` avec title/H1/description de suivi et C(`/tracking`), sans renommage ni redirection vers une nouvelle route. `/contact` ne doit pas devenir une page indexable concurrente. Pour `/new-client-form`, prévoir title « Inscription client — DANEMO », H1 « Préparer votre inscription client », description « Transmettez vos coordonnées à DANEMO pour préparer votre prise en charge », OG/Twitter institutionnels sans données saisies ; canonical propre si la route reste une page, `noindex` recommandé à valider, aucune entrée sitemap. Une 404 ne reçoit pas une canonical vers l'accueil pour simuler une page valide.

Promesse commerciale transversale validée : **« Réponse sous 48 h ouvrées. »** L'utiliser lorsque pertinente dans les descriptions, OG et CTA des services, tarifs et contact. Ne jamais promettre un devis final ni une livraison sous ce délai : il concerne la réponse commerciale. Rechercher les anciennes promesses de 24 h avant chaque publication et les classer P0.

### Implémentation future et acceptation

L'API metadata appartient aux composants serveur selon le guide local `node_modules/next/dist/docs/01-app/01-getting-started/14-metadata-and-og-images.md`. Utiliser au besoin un wrapper/page/layout serveur pour les metadata, et isoler l'interactivité en composant client ; préserver les layouts déjà présents pour contact et tracking. Pour les articles CMS, prévoir une résolution serveur du contenu publié et de ses metadata. Vérifier les règles de fusion des champs OG plutôt que supposer leur héritage complet.

Recette : inspecter HTML et DOM rendus, title final avec template, description, canonical unique et absolue, un H1, OG et carte sociale. Tester les erreurs, paramètres et données absentes ; aucun titre privé ni suffixe DANEMO doublé. Les modalités encore ouvertes (assurance, magasinage, aérien, références autorisées) ne doivent pas être inventées ; le stockage est une activité validée.

## 9. Sitemap / robots / indexation

**P0 — SEO-P0-07 et SEO-P0-12.** Le sitemap courant déclare 11 URL : accueil, services, tarifs, tracking, contact, blog, archives et quatre articles. Il couvre ces routes actuelles mais pas l'architecture future. Son caractère manuel demande une synchronisation explicite avec les pages et, si adopté, le CMS.

Le sitemap cible contient exclusivement des URL canoniques, indexables, publiques et renvoyant 200 : pages service approuvées, hub, pages utiles, blog, archives conservées et tous les articles publiés, y compris CMS si retenu. Ne pas inclure alias, redirections, 404, brouillons, previews, admin, API, résultats de suivi ou URL à données personnelles. Les pages légales validées sont prévues indexables ; toute exception sera motivée dans le registre.

Remplacer `new Date()` systématique par la date de dernière modification **significative** du contenu. Pour le statique, maintenir une date éditoriale vérifiable ; pour le CMS, distinguer mise à jour significative et sauvegarde technique. Si la date n'est pas connue, omettre `lastModified` plutôt qu'inventer une fraîcheur. Google ignore `priority` et `changefreq` : ne pas consacrer un chantier à leur optimisation. [Source Google : sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

Conserver les restrictions de crawl `/admin` et `/api`, et vérifier authentification/autorisation sur chaque ressource privée. **Bloqué au crawl ne signifie pas interdit d'indexation** : une URL peut être connue sans être explorée. Un `noindex` doit pouvoir être lu pour agir ; ne pas compter sur une balise cachée derrière un blocage robots. Protéger les environnements non publics par accès contrôlé ; si un environnement est accessible, vérifier les directives adaptées et leur absence en production. [Source Google : noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing).

Recette après implémentation : ouvrir `/robots.txt` et `/sitemap.xml` sur production et preview, vérifier origine et règles, puis suivre chaque URL du sitemap jusqu'au statut final. Dans URL Inspection, comparer page testée en direct et état connu de l'index, canonical déclarée et canonical choisie, dernière exploration, possibilité d'indexation et motif d'exclusion. Soumettre le sitemap et demander une inspection des pages stratégiques. Une soumission n'est pas une promesse d'indexation immédiate.

## 10. Données structurées

**P1 — SEO-P1-01 et SEO-P1-03.** Aucun JSON-LD métier identifié ; créer uniquement des déclarations conformes au contenu visible et validé. Choisir des identifiants `@id` stables sur l'origine canonique pour relier organisation, établissements, services et articles sans inventer d'entités.

| Schéma | Pages / finalité | Données préalables et limites | Acceptation |
| --- | --- | --- | --- |
| `Organization` | Identité DANEMO, accueil/à propos | Nom légal, URL, logo, contacts, profils officiels confirmés | Même identité que le contenu et les mentions légales |
| `WebSite` | Site public | Nom du site, URL canonique, éditeur | Pas de fonction de recherche déclarée si elle n'existe pas publiquement |
| `LocalBusiness` | Établissements pertinents, contact | Étudier le type Schema.org le plus précis réellement applicable ; ne pas inventer un type métier DANEMO | Type justifié, établissements distincts et adresses validées |
| `Service` | Chaque service dédié pertinent | Prestation visible, prestataire, zone servie, conditions réelles | Aucun service fictif ni promesse de résultat enrichi spécifique |
| `BreadcrumbList` | Services, articles et autres pages hiérarchiques | Fil visible, ordre, libellés, URL canoniques | Concordance exacte avec navigation ; pas de type nommé « BreadcrumbNavigation » |
| `Article` ou `BlogPosting` | Chaque article | Titre, auteur/responsable réel, image, dates, URL, éditeur | Données identiques aux informations affichées |
| `Product` / `Offer` | Offre réelle, éventuellement papier | Produit précis, prix/devise/disponibilité/conditions visibles et actuels, critères d'éligibilité vérifiés | N'utiliser que si les données répondent réellement aux critères ; pas sur un simple devis générique |

Pour Bruxelles, Douala et Yaoundé : confirmer **identité, adresse, téléphone, URL et horaires** avant balisage. Une adresse de bureau ou un point logistique ne prouve pas à elle seule le type d'établissement ni son éligibilité GBP. Étudier la [définition Schema.org LocalBusiness](https://schema.org/LocalBusiness) et les [consignes Google LocalBusiness](https://developers.google.com/search/docs/appearance/structured-data/local-business). Omettre les horaires inconnus ; ne jamais fabriquer des horaires d'ouverture.

### Corrections SEO 2026

- Les FAQ rich results Google ont été arrêtés le **7 mai 2026**. `FAQPage` ne fait pas partie des livrables destinés à obtenir cet affichage. La FAQ reste utile aux utilisateurs, à la compréhension du sujet, au contenu indexable et au maillage. [Journal officiel Google, mai/juin 2026](https://developers.google.com/search/updates?authuser=01&hl=en).
- Les avis d'une organisation sur son propre site sont **self-serving** pour les review snippets `LocalBusiness`/`Organization`, y compris s'ils viennent d'un widget tiers. Ne pas promettre d'étoiles Google avec `AggregateRating` sur les propres avis DANEMO. Les avis réels peuvent rester visibles comme preuve sociale. [Consignes Google sur les avis](https://developers.google.com/search/docs/appearance/structured-data/review-snippet).
- Le schéma de fil d'Ariane s'appelle **`BreadcrumbList`**. [Documentation Google Breadcrumb](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb).

Recette : JSON analysable, URLs accessibles et canoniques, valeurs vérifiées, aucun doublon d'identité contradictoire. Utiliser Schema Markup Validator pour la syntaxe/vocabulaire et Rich Results Test pour les types encore pris en charge par Google. Un schéma valide ne garantit pas un affichage enrichi. Si un type n'est pas supporté dans le test Google, documenter cette limite plutôt que le déclarer invalide automatiquement.

## 11. Maillage interne

**P1 — SEO-P1-02/03.** `/services` reste la page chapeau ; le footer référence toutes les pages service importantes réellement publiées. Ajouter un fil d'Ariane visible cohérent avec le `BreadcrumbList` et des liens HTML utilisables. Viser **2 à 4 liens contextuels pertinents par page** comme repère éditorial, sans ajouter des liens artificiels pour atteindre un quota. Employer des ancres descriptives ; éviter « cliquez ici » lorsque le contexte permet mieux.

Dans un article, introduire le lien vers le service concerné dans le premier tiers lorsque naturel, puis un article complémentaire et un CTA final vers devis/contact. Les pages service orientent vers tarifs, suivi et services connexes selon le besoin. Le footer seul ne remplace pas ce maillage contextuel.

| Source | Destinations prévues | Exemple d'ancre / rôle |
| --- | --- | --- |
| Accueil | `/services`, `/tarifs`, `/contactez-nous`, `/tracking` | Choisir votre service, estimer votre envoi, suivre votre colis |
| Hub `/services` | Toutes les pages service approuvées, `/contactez-nous` | Intitulé précis de la prestation et orientation vers devis |
| Fret maritime | `/tarifs`, `/services/dedouanement`, `/tracking`, guides volume et conteneurs | Tarifs du groupage, préparer les formalités, calculer vos m³ |
| Fret aérien | Guide restrictions, comparatif maritime/aérien, `/contactez-nous` | Vérifier les marchandises acceptées, comparer les modes |
| Fret maritime — section conteneurs | Guide 20/40 pieds, dédouanement, manutention, contact | Choisir la capacité, préparer votre véhicule |
| Dédouanement | Guide documents voiture, fret maritime, contact | Documents nécessaires pour votre véhicule |
| Manutention | Guide emballage, fret maritime, déménagement | Préparer l'emballage de vos biens |
| Logistique | Négoce, manutention, contact | Regrouper vos achats, organiser la réception |
| Négoce | Guide PME, logistique, commerce général si pertinent | Préparer vos importations professionnelles |
| Commerce général | Papier si confirmé, contact/boutiques | Consulter les références de papier, contacter une boutique |
| Papier | Commerce général, article prix ramette, contact | Vérifier les références et modalités de commande |
| Déménagement international | Checklist, emballage, tarifs, contact | Préparer votre inventaire et votre devis |
| Déménagement diplomatique | Article mission, déménagement international, contact | Préparer les formalités de mission |
| Tarifs | Fret maritime, calcul volume, contact | Comprendre le groupage, demander un devis détaillé |
| Suivi | FAQ des statuts, contact, services si naturel | Comprendre un statut, demander de l'aide |
| Blog / archives | Tous les articles publiés via navigation accessible | Titres descriptifs, archives/pagination crawlables |
| Chaque article | Service principal + article complémentaire du §15 + contact | Conseil vers prestation, approfondissement, CTA final |
| À propos / contact | L'un vers l'autre, services, mentions légales | Vérifier l'identité, choisir un interlocuteur |
| FAQ | Service ou guide répondant à chaque question, tarifs, suivi | Réponse courte puis détail utile |
| Pages légales | Contact et autres politiques pertinentes | Exercer ses droits, gérer ses choix, identifier l'éditeur |
| Footer | Services importants, à propos, FAQ, blog, tarifs, suivi, contact, pages légales | Navigation stable vers les URL finales |

Acceptation : aucune page indexable orpheline, au moins un lien entrant depuis une page publique accessible ; crawl complet et vérification des liens entrants des nouveaux articles. Les destinations conditionnelles restent absentes des liens tant qu'elles n'existent pas. Tous les liens de suivi utilisent `/tracking`, et les liens publics les URL canoniques sans redirection intermédiaire.

## 12. Local SEO

**P0/P1 hors code — SEO-P0-11, SEO-P1-13.** Mission humaine : vérifier/revendiquer les profils existants et éviter les doublons avant toute création. Nommer un propriétaire et un remplaçant pour chacun. Appliquer les [règles Google Business Profile](https://support.google.com/business/answer/3038177) à l'activité et à l'accueil réel du public, sans fabriquer une adresse ou un établissement.

Les valeurs suivantes sont **affichées dans le code, pas encore certifiées par les équipes** :

| Implantation | Adresse affichée | Téléphone affiché | Validation hors code attendue |
| --- | --- | --- | --- |
| Bruxelles | Avenue du Port 108–110, 1000 Bruxelles | +32 488 64 51 83 | Responsable local : activité, accueil, adresse postale, téléphone, horaires et profil |
| Douala | Youpwe | +237 655 51 25 98 | Responsable local : adresse suffisamment précise, point exact, activité, téléphone, horaires et profil |
| Yaoundé | Biyem-Assi, Tam-Tam Week-end | +237 690 26 20 04 | Responsable local : adresse suffisamment précise, point exact, activité, téléphone, horaires et profil |

Pour chaque établissement : identité réelle, adresse et téléphone validés, horaires habituels et exceptions, URL du site canonique, catégorie métier correcte, photos réelles récentes, cohérence **NAP (Name Address Phone)** site/profil/autres annuaires. Conserver une preuve de validation et la date de dernière revue ; ne pas publier d'identifiants de compte.

Prévoir une demande d'avis clients réels sans faux avis, achat ni sélection trompeuse, et une procédure de réponse : responsable local, délai interne à convenir, escalade des litiges, réponse sans données personnelles ni détail de commande. Revoir les coordonnées à chaque changement et au moins à chaque bilan 30/60/90 jours. Mesurer appels et itinéraires disponibles dans GBP, sans les assimiler automatiquement à des clients acquis.

Ne pas créer des dizaines de pages locales artificielles ou doorway pages. Une future page géographique exige des informations propres au lieu : équipe, accès, rôle opérationnel, horaires, photos et modalités de dépôt/retrait vérifiées. Sinon, une section claire sur la page contact suffit.

## 13. Images et médias

**P1 — SEO-P1-08/10.** `next.config.mjs` contient `images.unoptimized = true`. Next Image est utilisé, mais cela ne prouve pas que les fichiers soient redimensionnés/compressés à la livraison. Les poids ci-dessous sont ceux des fichiers locaux ; ce ne sont ni les octets transférés mesurés ni une analyse de toutes les ressources chargées.

| Fichier dans `public/images/` | Poids local en octets | Observation / action future |
| --- | ---: | --- |
| `containers-shipping-port.png` | 1 192 015 | Utilisé par le blog ; mesurer dimensions et taille rendue |
| `conteneurs-colorés-updated.png` | 1 192 015 | Inventorier usages avant remplacement ; poids égal ne prouve pas identité |
| `conteneurs-colorés-final.png` | 1 192 015 | Même audit d'usage et variante pertinente |
| `conteneurs-colorés-final-new.png` | 1 192 015 | Même audit ; aucun fichier supprimé dans cette tâche |
| `port-conteneurs-grues.png` | 1 067 858 | Décor de l'accueil avec alt vide ; mesurer coût réel |
| `blog-conteneur-afrique.png` | 1 035 415 | Vérifier usage et dimensions |
| `entreprises-africaines-europe.png` | 883 800 | Vérifier ratio compression/qualité |
| `demenagement-diplomatique-famille.png` | 840 885 | Vérifier usage et pertinence éditoriale |

Inventorier ensuite **tous** les PNG/JPEG/WebP, leurs dimensions, pages utilisatrices, taille affichée mobile/desktop, poids transféré et droits. Choisir WebP/AVIF lorsqu'ils apportent un bénéfice réel. Préserver les dimensions/ratios réservés pour éviter les décalages ; renseigner les tailles responsives adaptées. Ne pas activer aveuglément un optimiseur sans tester hébergement, sources distantes et rendu.

Charger paresseusement les médias sous la ligne de flottaison. Réserver le chargement prioritaire au média LCP identifié : le code utilise déjà `priority` sur le hero, mais **le guide Next.js local déprécie `priority` depuis Next.js 16 au profit de `preload`** ; vérifier `preload`, `loading` et `fetchPriority` selon le cas dans `node_modules/next/dist/docs/01-app/03-api-reference/02-components/image.md`. Ne pas précharger systématiquement toutes les images.

Les alt doivent décrire l'information utile, avec `alt=""` pour les images purement décoratives ; pas de keyword stuffing ni de titre de page recyclé s'il ne décrit pas l'image. Prévoir des photos originales de l'équipe, des bureaux, de l'entrepôt, de l'emballage et des conteneurs, avec autorisations. Ne pas présenter une illustration comme une photo des installations réelles. Préparer les OG 1200×630 ou format adapté, lisibles sur mobile et accessibles aux robots sociaux.

Acceptation : images non déformées, dimensions stables, alt adaptés, visuels sociaux lisibles, aucune régression LCP/CLS ; mesure réseau et recette Lighthouse après implémentation. Les budgets de poids seront décidés à partir de cette mesure et de la qualité nécessaire.

## 14. Performance

**P1 — SEO-P1-09.** Capturer une baseline mobile puis répéter le même protocole après changement pour `/`, `/services`, `/services/fret-maritime`, `/services/dedouanement`, `/tarifs`, `/tracking`, `/contactez-nous`, `/blog` et un article représentatif (proposition : `/blog/envoi-conteneur-erreurs`). Avant création des routes cibles, marquer « non applicable, route absente » ; mesurer `/tracking` pour le suivi actuel.

Suivre **LCP, INP et CLS**. Utiliser les données terrain lorsqu'elles existent (Search Console/CrUX ou mesure terrain consentie appropriée), avec Lighthouse en complément pour le diagnostic reproductible. Repères de bonne expérience au 75e percentile : LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1. Une absence de données terrain n'est pas un résultat favorable ; une mesure Lighthouse isolée ne suffit pas à mesurer l'INP réel. [Référence web.dev Core Web Vitals](https://web.dev/articles/vitals).

Consigner date, URL, version déployée, appareil, réseau simulé/réel, cache, nombre d'exécutions et fenêtre terrain. Identifier image LCP, scripts tiers, polices, composants interactifs et décalages ; corriger selon impact mesuré. Tester particulièrement formulaire contact et saisie de suivi sans envoyer de données réelles. Fixer des objectifs de progression après baseline. **Un score Lighthouse synthétique ne garantit pas le référencement.**

## 15. Blog et clusters éditoriaux

### Inventaire et publication

Quatre articles statiques existent : `/blog/entreprises-africaines`, `/blog/envoi-conteneur-erreurs`, `/blog/envoi-colis-afrique`, `/blog/demenagement-diplomatique`. Le premier écran `/blog` n'en liste que **2**, tandis que `/blog/anciens` liste les **2 autres** et est lié depuis `/blog`. Cela représente **4 routes d'articles**, et non 5 : l'archive est une liste. Tous les quatre figurent dans le sitemap manuel. Décider entre index complet et pagination/archives clairement accessibles ; ne pas créer un doublon pour rendre un ancien sujet visible.

| Article actuel | Intention à conserver/affiner | Service à lier après validation | Attention |
| --- | --- | --- | --- |
| `entreprises-africaines` | Organiser des achats professionnels en Europe | Négoce | Candidat à enrichir pour le sujet 8 plutôt qu'à dupliquer |
| `envoi-conteneur-erreurs` | Éviter les erreurs de préparation | Fret maritime, page unique validée | Assurance 3 % : correction factuelle P0 avant prochaine production |
| `envoi-colis-afrique` | Préparer un envoi de colis | Fret maritime, comparatif aérien | Vérifier pays desservis ; distinguer préparation et prix |
| `demenagement-diplomatique` | Préparer un déménagement de mission | Service diplomatique si confirmé | Vérifier expertise ; différencier conseil et offre |

Base CMS/Puck : lecteurs `readPublicBlogPosts` et `readPublicArticleBySlug`, API `/api/public/blog-posts`, éditeur et renderer existent, mais les listes publiques inspectées restent statiques et aucune route dynamique publique d'article n'a été identifiée. Une API JSON accessible n'est pas une page d'article indexable.

Si ce CMS est retenu, planifier un rendu public HTML à URL stable `/blog/<slug>`, un slug unique et persistant, les seuls contenus publiés, metadata serveur, dates éditoriales, auteur public distinct d'un identifiant interne, OG, JSON-LD et insertion dans liste/sitemap. Conserver les slugs statiques, résoudre toute collision explicitement, rediriger les anciens slugs renommés et retourner une vraie 404 pour un slug absent. Protéger brouillons et previews ; décider du traitement d'un article retiré (404/410 ou redirection seulement vers un équivalent pertinent). Aucune migration CMS ni publication dans cette tâche.

### Les 13 sujets à conserver

Le document éditorial initial annonçait « 12 sujets » mais en énumérait **13** : la présente roadmap corrige ce comptage et conserve les treize. Les chemins sont proposés et restent à vérifier contre les contenus existants. Les titles/H1 ci-dessous désignent le titre éditorial ; title final = ce titre + « — DANEMO » une seule fois. Canonical = C(URL), OG title = title final, OG description = description ci-dessous, OG image = `OG-article-<slug>` à créer ; Twitter reprend ces valeurs si activé. Le minimum de longueur utile prime sur tout objectif arbitraire de 1 200–1 800 mots.

| N° / priorité | Sujet et title/H1 proposé | Intention / requête dominante | URL candidate | Description et contenu attendu | Service principal | Article complémentaire |
| --- | --- | --- | --- | --- | --- | --- |
| 1 Haute | Combien coûte réellement l'envoi d'un colis au Cameroun ? | Comprendre le coût total / prix envoi colis Cameroun | `/blog/prix-envoi-colis-cameroun` | Comprenez les postes de coût, le volume et les frais à vérifier dans votre devis. Exemples chiffrés uniquement validés. | Fret maritime + tarifs | 5, calcul du volume |
| 2 Haute | Dédouaner une voiture au Cameroun : documents nécessaires | Préparer un dossier / documents dédouanement voiture | `/blog/documents-dedouanement-voiture-cameroun` | Préparez les documents et les vérifications nécessaires avant l'arrivée du véhicule. Sources douanières datées à obtenir. | Dédouanement | 13, importer ou acheter |
| 3 Haute | Fret maritime ou fret aérien : comment choisir ? | Comparer les modes selon son envoi | `/blog/fret-maritime-ou-aerien` | Comparez volume, urgence, restrictions et composantes du coût pour choisir un mode adapté. Pas de délais inventés. | Maritime et aérien | 11, restrictions aériennes |
| 4 Haute | Comment emballer ses affaires pour un conteneur ? | Préparer la protection / emballage conteneur | `/blog/emballer-affaires-conteneur` | Préparez un emballage adapté aux biens et aux opérations de manutention, avec gestes et photos de terrain. | Manutention si autonome, sinon maritime | `envoi-conteneur-erreurs` |
| 5 Moyenne | Calculer le volume de son envoi en m³ | Mesurer et calculer / calcul volume m³ | `/blog/calculer-volume-m3` | Mesurez vos colis et calculez leur volume avec des exemples d'unités et les règles d'arrondi validées par DANEMO. | Fret maritime + tarifs | 1, prix |
| 6 Moyenne | Checklist pour un déménagement au Cameroun | Organiser les étapes / checklist déménagement Cameroun | `/blog/checklist-demenagement-cameroun` | Préparez inventaire, documents, emballage et retrait avec une checklist opérationnelle à adapter à votre situation. | Déménagement international | 4, emballage |
| 7 Moyenne | Conteneur 20 ou 40 pieds : lequel choisir ? | Choisir capacité / conteneur 20 ou 40 pieds | `/blog/conteneur-20-ou-40-pieds` | Comparez les capacités utiles et les contraintes de chargement avant de choisir votre conteneur. Données du transporteur à valider. | Fret maritime, page unique | 5, volume |
| 8 Moyenne | Importer d'Europe pour une PME camerounaise | Structurer un approvisionnement professionnel | `/blog/entreprises-africaines` à enrichir de préférence | Organisez fournisseurs, regroupement, documents et réception pour votre PME. Cas réel anonymisé et responsabilités explicites. | Négoce | 12, trajet conteneur |
| 9 Moyenne | Arnaques fréquentes dans le fret Afrique : les vérifications utiles | Sécuriser le choix d'un prestataire | `/blog/arnaques-fret-afrique` | Identifiez les informations à vérifier avant de payer un transport et les signaux qui nécessitent une vérification supplémentaire. Aucun tiers accusé sans preuve. | Fret maritime + à propos | 1, prix |
| 10 Moyenne | Prix d'une ramette de papier au Cameroun : que comparer ? | Comparer caractéristiques et coût | `/blog/prix-ramette-papier-cameroun` | Comparez format, grammage, quantité et disponibilité avant l'achat de papier au Cameroun. Prix datés et sourcés, sans fausse affiliation Canon. | Papier si confirmé, sinon commerce général | 8, achats PME |
| 11 Autre | Produits autorisés et interdits en fret aérien | Vérifier acceptabilité / restrictions fret aérien | `/blog/produits-autorises-interdits-fret-aerien` | Vérifiez les restrictions, documents et confirmations nécessaires avant un envoi aérien. Règles du transporteur et autorités à dater. | Fret aérien | 3, comparatif |
| 12 Autre | Le voyage d'un conteneur d'Anvers à Douala | Comprendre étapes / trajet conteneur Anvers Douala | `/blog/voyage-conteneur-anvers-douala` | Suivez les étapes du dépôt à l'arrivée et les causes de variation des délais, à partir d'un trajet réellement documenté. | Fret maritime, page unique | `envoi-conteneur-erreurs` |
| 13 Autre | Importer un véhicule au Cameroun ou acheter sur place ? | Comparer les options et coûts complets | `/blog/importer-vehicule-ou-acheter-cameroun` | Comparez achat, transport, formalités et risques avant votre décision. Scénarios datés, hypothèses explicites et sans promesse financière. | Dédouanement | 2, documents |

Les sujets « Autre » restent au backlog éditorial après les priorités haute et moyenne ; ils ne deviennent pas des pages publiées par défaut. Le service lié doit exister et être confirmé. Pour le sujet 8, mettre à jour le titre proposé de la matrice §8 lors de l'enrichissement, en conservant l'URL.

### Contrat obligatoire par article

Chaque brief comporte intention principale, title/H1, canonical, `datePublished` réelle, `dateModified` de modification significative, auteur ou responsable éditorial réel, image originale si possible et alt descriptif. Ajouter maillage vers le service et un article complémentaire, CTA final pertinent, Article/BlogPosting JSON-LD, image Open Graph et vérification factuelle signée/datée. Les dates affichées et structurées doivent concorder ; aucune réinitialisation automatique de publication. Ne pas utiliser un UUID/e-mail interne comme auteur public par défaut.

Un responsable éditorial nommé valide le sujet et sa non-duplication ; le responsable métier valide les faits ; les sujets douaniers/réglementaires demandent des sources officielles actuelles avant publication. Préparer un calendrier réaliste selon la capacité de validation, sans cadence obligatoire. Mesurer pages d'entrée, requêtes et conversions ; réviser les articles existants avant de multiplier les URL.

## 16. Confiance / validation factuelle

### P0 — validation factuelle / confiance

**Aucune affirmation métier non validée ne doit être publiée uniquement parce qu'elle est intéressante pour le SEO.** Une présence actuelle dans le code n'est pas une preuve commerciale. Obtenir une source datée, un responsable et les conditions d'application ; retirer ou reformuler les faits non confirmés lors du futur chantier applicatif, sans correction du code dans cette tâche documentaire.

| Affirmation | Page concernée / état de repérage | Source / validation nécessaire | Statut | Responsable à attribuer |
| --- | --- | --- | --- | --- |
| « Plus de 5 ans » | Accueil, footer | Date de début réelle de l'activité, continuité et identité de l'entité | À confirmer, présente | Direction |
| « 4 départs maritimes par mois » | Accueil, services | Décision PO du 06/10/2026 ; maintenir les informations opérationnelles à jour | **VALIDÉ**, ne plus présenter comme bloquant | Exploitation maritime |
| « Environ 3 semaines » | Accueil, services | Décision PO du 06/10/2026 ; conserver le caractère indicatif et le point de départ du délai | **VALIDÉ** pour le maritime | Exploitation maritime |
| « 500 m² d'entrepôt » | Accueil et traductions FR/EN ; inventaire P0.2 | Valeur incorrecte selon le PO ; fourchette interne environ 750–900 m², exact publiable encore inconnu | **INCORRECT — correction P0**, future formulation non chiffrée | Responsable entrepôts / direction |
| « À partir de 600 €/m³ » | Accueil, services, tarifs et description tarifs | Décision PO du 06/10/2026 ; conserver « à partir de », détailler les conditions applicables | **VALIDÉ** pour le fret maritime | Commercial / finance |
| Existence de l'assurance des marchandises | Article erreurs, futurs services/CG | Existence du mécanisme confirmée par le PO ; valeur de la marchandise impliquée | **Existence VALIDÉE** ; modalités juridiques encore ouvertes | Direction / assureur / avocats |
| « Assurance à partir de 3 % du prix » | `app/blog/envoi-conteneur-erreurs/page.tsx:156` | Affirmation jugée incorrecte par le PO ; retrait sans attendre la clôture des modalités d'assurance | **INCORRECT — retrait P0**, jamais remplacé par 20 % | Direction / commercial / avocats |
| Déclarants agréés | Accueil et `app/services/page.tsx` : mise en relation avec des déclarants agréés | Agrément vérifiable, titulaire, rôle DANEMO ou partenaire et validité | Présente ; agréments non prouvés par le dépôt | Responsable douane / direction |
| Expertise missions diplomatiques | Article diplomatique : prise en charge complète, emballage, transport, dédouanement et livraison annoncés | Prestations effectivement réalisées, capacité, confidentialité et autorisations de référence | Présente, à valider | Direction / exploitation |
| Départs « tous les samedis » des partenaires | `app/blog/demenagement-diplomatique/page.tsx` | Planning réel et cohérence avec « 4 départs par mois », périmètre de chaque affirmation | Présente, à rapprocher du planning confirmé | Exploitation maritime |
| Caisses sur mesure | Article erreurs : caisses/cartons/palettes étanches cités ; « sur mesure » non établi par ce passage | Capacité réelle, prestataire, matériaux, limites, prix et normes applicables | Base emballage présente ; fabrication sur mesure à confirmer | Exploitation / conditionnement |
| Adresses des boutiques | Services commerce général, contact, future page papier | Différencier bureau, entrepôt et boutique ; adresse et accueil client confirmés | À valider, descriptions partielles présentes | Responsables locaux |
| Horaires | Aucun horaire explicite identifié dans les pages publiques inspectées ; GBP non audité | Plages réelles par établissement, jours fériés et contact hors horaires | À fournir/confirmer | Responsables locaux |
| Délai de réponse commerciale | Metadata, CTA, contact et futurs services | Décision PO définitive : « Réponse sous 48 h ouvrées. » | **VALIDÉ** ; harmonisation du contenu à implémenter | Responsable relation client |
| Stockage et frais de magasinage | Accueil, future logistique et CG | Existence du stockage validée ; grille précise des frais encore à fournir | **Activité VALIDÉE** ; tarification détaillée ouverte | Entrepôts / commercial / juriste |
| Fret aérien : tarif au kg et modalités après internalisation | Services actuels et future page aérienne | Tarif au kg et modalités finales à confirmer ; documenter aéroports/restrictions vérifiés | **OUVERT**, aucune valeur inventée | Responsable aérien / commercial |

**Traitement explicite de l'assurance :** le mécanisme existe, mais l'affirmation « à partir de 3 % » est incorrecte et doit être retirée/corrigée dans le prochain lot P0. Le PO indique que la valeur de la marchandise intervient et qu'un élément de **20 %** a été évoqué ; sa signification n'est pas établie et **ce nombre ne doit pas devenir un taux public de remplacement**. Les avocats doivent encore valider assiette, couverture, exclusions, franchise, plafond, indemnisation, responsabilités et formulation commerciale/contractuelle. Aucun taux ne sera publié avant cette validation. L'article reste inchangé dans la présente tâche documentaire.

Deux entrepôts au Cameroun sont confirmés par le PO. La fourchette interne d'environ 750 à 900 m² ne constitue pas une surface exacte publiable, ni une indication validée par site ou pour le total. Le futur contenu public doit préférer « nos entrepôts au Cameroun » tant que cette précision manque. Tâche résiduelle rattachée à SEO-P0-08 : **Obtenir la surface exacte officiellement publiable.**

L'engagement commercial est définitivement fixé à **« Réponse sous 48 h ouvrées. »** Il doit être harmonisé dans metadata, CTA et contenus commerciaux, notamment les futures pages service lorsque pertinent. Les anciens engagements de réponse/devis sous 24 h ne sont pas autorisés ; toute occurrence publique découverte sera une anomalie P0, pas une décision à rouvrir.

### E-E-A-T, identité et pages légales

Préparer `/a-propos` avec identité **DANEMO SRL**, histoire, équipe réelle, rôles, bureaux et photos réelles. Confirmer siège, BCE, TVA et coordonnées officielles. Publier licences et agréments uniquement s'ils existent et sont applicables ; une activité exercée par un partenaire doit être attribuée correctement. Citer des références institutionnelles uniquement avec autorisation, en respectant confidentialité et droit à l'image.

Les mentions légales, la politique de confidentialité, la politique de cookies et les conditions générales doivent refléter l'entreprise, ses traitements et ses contrats réels. Les textes proposés devront être **validés juridiquement avant publication** : leur existence dans une stratégie SEO ne les rend pas automatiquement conformes. La décision sur les traceurs/consentement doit correspondre à la configuration effective de l'analytics et des services tiers, pas à une formule générique.

Acceptation : une fiche de preuve par affirmation publiée, propriétaire et date de revue ; identité cohérente entre site, documents et profils ; aucune qualification, note, photo ou référence présentée de façon trompeuse. Les preuves sensibles sont conservées dans un espace autorisé, avec seulement une référence non sensible dans ce document.

## 17. Internationalisation

**P2 — SEO-P2-03.** La fondation FR/EN déjà cochée dans la roadmap produit est conservée sans reclassification. Elle ne signifie pas que des pages anglaises équivalentes, localisées et indexables existent : aucun hreflang réellement implémenté n'a été identifié.

Ne pas ajouter de hreflang artificiel aujourd'hui. Quand le site sera réellement bilingue : décider des URL localisées stables, préserver ou migrer proprement les URL FR existantes, déclarer le `lang` correct, établir les équivalences réciproques `hreflang="fr"` et `hreflang="en"`, et `x-default` seulement si une destination de repli est justifiée. Chaque traduction conserve une **canonical vers elle-même**, pas vers sa version française. Aligner sitemap, liens de changement de langue et publication réelle des traductions. [Consignes Google pour les versions localisées](https://developers.google.com/search/docs/specialty/international/localized-versions).

Contenu traduit humainement ou revu par un responsable compétent, avec conditions commerciales cohérentes. Ne pas publier des copies françaises sous URL anglaise, ni des alternates pointant sur pages absentes, redirigées ou noindex. Recette par paire : 200, contenu équivalent traduit, lang correct, hreflang réciproque, canonical propre, sitemap cohérent et navigation sans perte de contexte.

## 18. Search / IA générative

**P2 — Visibilité Search + IA générative, SEO-P2-04.** Aucun hack GEO/AEO ni format magique. Prioriser contenu crawlable et original, expérience terrain, chiffres DANEMO réels, guides opérationnels, photos originales, faits vérifiés, architecture claire, bon maillage et structured data conforme au contenu visible. Ce travail prolonge les fondamentaux Search ; il n'autorise ni fabrication de preuves ni garantie d'être cité. [Google : fonctionnalités IA et site web](https://developers.google.com/search/docs/appearance/ai-features).

**`llms.txt` n'est pas un facteur Google** : ne pas le présenter comme un levier de ranking ou une condition d'accès à AI Overviews/AI Mode. Le journal officiel Google de juin 2026 précise qu'il n'influe ni positivement ni négativement sur la visibilité/classement Search. [Source officielle](https://developers.google.com/search/updates?authuser=01&hl=en).

Prévoir le suivi du rapport **Generative AI** de Search Console lorsqu'il est disponible pour la propriété DANEMO. Google l'a annoncé le 3 juin 2026 et indique un déploiement mondial au 31 août 2026 ; l'accès effectif et la présence de données DANEMO restent à vérifier. Relever impressions, pages, pays, appareils et dates selon les dimensions exposées. Ne pas inventer de clics, CTR ou requêtes dédiés IA si le rapport ne les fournit pas, et ne pas additionner les impressions IA au total Search qui les inclut déjà. [Annonce Google Search Console](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports).

## 19. Mesure et KPI

### Mesure 0 / 30 / 60 / 90 jours

**Search Console est l'outil de référence SEO.** L'état initial ne contient pas de baseline Search Console/CWV versionnée. Le P0 capture les données **avant implémentation** ; le P2 organise le suivi. J0 désigne le déploiement SEO observé : conserver aussi la date de la capture pré-implémentation. S'il y a plusieurs lots, dater chacun pour éviter d'attribuer un changement au mauvais déploiement.

| Moment | Actions et livrable | Responsable |
| --- | --- | --- |
| Avant implémentation | Vérifier propriété/accès Search Console, capturer indexation, sitemap, principales URL, requêtes et trafic des 28 jours précédents, période plus longue si utile ; baseline mobile, GBP et conversions | SEO + direction pour accès + technique |
| J0, après déploiement | Recette technique, sitemap soumis, URL Inspection sur échantillon stratégique, dates/versions consignées ; conserver état avant/après | Technique + SEO |
| J30 | Comparer exploration, canonical choisie, pages indexées/exclues, premières requêtes, erreurs et conversions ; corriger problèmes techniques prioritaires | SEO + technique |
| J60 | Examiner brand/non-brand, intentions/pages en concurrence, performance des guides, NAP/GBP, leads qualifiés ; réviser contenus justifiés par données | SEO + éditorial + commercial |
| J90 | Bilan trafic utile/conversions, CWV terrain, couverture, visibilité IA disponible ; décider prochains lots et objectifs | Direction + SEO + commercial |

Comparer des fenêtres de même durée, distinguer mobile/desktop et pays pertinents, tenir compte de la saisonnalité, des faibles volumes et des délais d'indexation. Ne pas promettre une hausse à J30. Les objectifs chiffrés seront approuvés après baseline, pas inventés dans cette spécification.

| KPI | Source / définition | Lecture et limites |
| --- | --- | --- |
| Pages indexées / exclues | Rapports indexation + URL Inspection | Distinguer exclusions attendues (alias, privé) et problèmes sur pages utiles |
| Impressions / clics organiques / CTR | Performance Search Console | CTR = clics / impressions ; comparer pages, requêtes, pays, appareil et période |
| Requêtes brand | Groupe DANEMO et variantes validées | Consigner règle de segmentation et limites des requêtes masquées |
| Requêtes non-brand | Autres requêtes observables, groupées par intention | Repérer demandes réelles et pages appropriées, sans addition hasardeuse |
| Position moyenne | Search Console | Indicateur agrégé à interpréter avec prudence, pas une place fixe pour tous |
| Landing pages organiques | Analytics autorisé + pages Search Console | Sessions et clics mesurent des choses différentes |
| Leads depuis organic | Attribution consentie + qualification commerciale | Définir lead unique, fenêtre d'attribution et limites cross-device ; pas de double comptage |
| Clics téléphone | Événement sur lien `tel:` | Un clic n'est pas un appel abouti |
| Clics WhatsApp | Événement sur lien confirmé, si présent/activé | Un clic n'est pas une conversation ni un lead qualifié |
| Formulaires | Soumission effectivement réussie, événement sans contenu personnel | Distinguer contact, inscription et erreur ; pas de simple clic bouton |
| Demandes de devis | Demande reçue puis qualification | Dédupliquer avec formulaire et appel ; source inconnue conservée comme telle |
| Appels GBP / itinéraires GBP | Statistiques disponibles par établissement | Documenter disponibilité et définition des métriques ; pas forcément une vente |
| Erreurs CWV | Search Console / données terrain | Rapporter URL/groupes affectés, période et éventuelle absence de volume suffisant |
| Résultats structurés valides | Rapports Search Console et tests compatibles | Validité ne signifie pas apparition dans les résultats |
| Visibilité AI Search | Rapport Generative AI si disponible | Dimensions réellement fournies ; absence de rapport ou données = non mesuré |

Analytics doit respecter le consentement applicable. Prévoir événements téléphone, WhatsApp, formulaire réussi et devis avec noms documentés, sans e-mail, téléphone, référence de suivi ou texte libre dans les URL/charges analytics. Déterminer avec le responsable juridique les conditions d'activation des traceurs et le comportement avant/refus/retrait du consentement. Une mesure agrégée ne doit pas contourner ces choix.

Versionner ici les décisions et résumés non sensibles ; conserver exports autorisés et captures dans un emplacement choisi avec contrôle d'accès, référencé sans secret. Pour chaque mesure : date, propriété, période, segment, source, valeur, limite, responsable et action. Les champs non mesurés restent « non mesuré », jamais zéro par défaut.

## 20. Recette SEO

Ces contrôles sont **à exécuter après l'implémentation**. Ils ne sont pas déclarés réussis par la présente tâche documentaire.

| Contrôle | Méthode / périmètre | Résultat attendu / preuve |
| --- | --- | --- |
| Domaines | Requêtes HTTP/HTTPS www/non-www et aliases décidés | Redirection permanente vers bonne origine sans boucle ; captures statuts/Location |
| Pages canoniques | Chaque page publique indexable, statique et CMS retenu | HTTP 200, canonical absolue unique vers elle-même, contenu utile accessible |
| Metadata et H1 | HTML/DOM, y compris contact et suivi interactifs | Title/description spécifiques, un H1, OG/Twitter cohérents, pas de fuite privée |
| Robots | `/robots.txt`, directives page et en-têtes | Admin/API hors crawl, stratégie privée explicitée ; aucune exclusion accidentelle du public |
| Sitemap | `/sitemap.xml` et crawl de toutes ses URL | URL canoniques 200 indexables, dates réelles, pas de privé/API/alias/preview |
| Search Console | URL Inspection avant/après sur pages stratégiques | Canonical déclarée/choisie, indexation ou motif documenté ; test direct distinct de l'état indexé |
| Suivi | `/tracking` conservé, liens préremplis, QR fictifs, notifications de test | Recherche et statuts préservés ; résultats personnels non indexables ; pas d'envoi réel nécessaire |
| Ancres | Quatre anciens hashes, accès direct, retour navigateur, JS désactivé sur hub | Bookmarks utiles ; aucune prétendue redirection HTTP par fragment |
| Maillage | Crawl depuis accueil/hub/blog/footer, liens entrants par page | Aucune URL cassée ni page indexable orpheline, ancres descriptives |
| Breadcrumbs | Navigation visible et JSON-LD | Ordre et destinations identiques, type `BreadcrumbList` |
| JSON-LD | Parseur JSON, Schema Markup Validator, Rich Results Test selon type | Aucune erreur bloquante, informations exactes et visibles ; limites du test consignées |
| Blog | Comparer routes, liste, archive, sitemap, CMS publié si utilisé | Tous les articles publiés découvrables ; brouillons protégés, dates/auteurs réels |
| Faits | Revue ligne par ligne des affirmations et metadata | Preuves datées, responsables, mention assurance 3 % retirée avant prochaine production |
| Local | Contrôle humain site ↔ GBP ↔ établissements | NAP cohérent, horaires/photos réels, profils possédés/éligibles |
| Images / social | Network, dimensions, alternatives, aperçu social | Médias adaptés, OG lisibles, alt utiles/décoratifs corrects, pas de données sensibles |
| Mobile / CWV | Pages du §14, appareil réel et Lighthouse reproductible | Aucun débordement bloquant, saisie utilisable, comparaison LCP/INP/CLS documentée |
| 404 | URL inexistante et article absent | HTTP 404 réel, page DANEMO utile avec navigation, pas de soft 404 en 200 |
| Previews | Domaine Vercel réel de preview et staging | Accès/protection/noindex conformes ; aucun sitemap de production pointant dessus |
| Conversion | Contact/devis/téléphone/WhatsApp retenus et consentement | Parcours abouti, événements définis, absence de collecte interdite ou PII |
| FR/EN, le moment venu | Toutes les paires effectivement publiées | Traductions relues, lang et hreflang réciproques, canonical propre |
| Non-régression métier | Scénarios ciblés de WORKFLOWS/TESTS_WORKFLOWS après futures modifications | Dashboard, file À traiter, réception Bruxelles, recherche, validations, clients/commandes et QR intacts |

Consigner pour chaque contrôle version, URL, environnement, date, méthode, résultat attendu/obtenu, preuve et responsable. Réparer ou documenter les réserves ; ne pas cocher un chantier global sur la seule existence de quelques balises.

### P2 — CI et qualité SEO à terme

Prévoir les contrôles suivants, **sans implémenter de tests aujourd'hui** :

- page indexable sans title ou sans canonical ; titles dupliqués après application du template ;
- liens internes cassés ; pages indexables orphelines ; redirections en chaîne ;
- URL du sitemap non 200, non canonique, privée ou située sous admin/API ;
- JSON-LD non analysable et incohérences de base entre URL/identifiants ;
- image informative sans alt ; qualification décorative complétée par revue humaine, car un attribut présent ne prouve pas sa qualité ;
- metadata Open Graph manquantes sur les pages stratégiques.

Définir un inventaire des pages indexables et exceptions motivées pour éviter les faux positifs sur redirects, utilitaires noindex et 404. Compléter le CI par une surveillance de production : robots/sitemap, nouveaux statuts HTTP, changement de canonical choisie, erreurs Search Console, NAP et CWV. Nommer un responsable d'alerte et une procédure de diagnostic ; un build vert ne prouve pas l'indexation Google.

## 21. Décisions métier nécessaires

### Décisions PO définitivement résolues

Source : instruction PO de cette tâche, référence du 06/10/2026. **VALIDÉ** désigne une décision métier ; il ne signifie pas que le code ou Vercel ont déjà été corrigés. Ces sujets ne sont plus des blocages à faire arbitrer.

| Sujet | Décision | Statut |
| --- | --- | --- |
| D01 — Domaine canonique | `https://danemo.be`, sans www | VALIDÉ |
| D03 — URL de suivi | `/tracking` conservée | VALIDÉ |
| D02 — Fret maritime / transport maritime | Un seul service, une seule page `/services/fret-maritime` ; ne pas créer `/services/transport-maritime` | VALIDÉ |
| Délai de réponse commerciale | 48 h ouvrées | VALIDÉ |
| D05 — Stockage | Existence du stockage confirmée | VALIDÉ |
| D05 — Négoce | Principe du négoce confirmé | VALIDÉ |
| D04 — Assurance | Mécanisme existant ; modalités en discussion avec les avocats | VALIDÉ pour l'existence |
| D06 — Entrepôts | Existence de deux entrepôts au Cameroun | VALIDÉ |
| D06 — Fréquence maritime | 4 départs/mois | VALIDÉ |
| D06 — Délai maritime | Environ 3 semaines, caractère indicatif conservé | VALIDÉ |
| D06 — Tarif maritime | Fret maritime à partir de 600 €/m³ | VALIDÉ |

Formulation commerciale de référence : **« Réponse sous 48 h ouvrées. »** Les décisions suivantes sont également fermes : 500 m² est incorrect ; la mention assurance 3 % doit être retirée ; aucun remplacement automatique par 750/900 m² ou 20 %.

### Décisions et informations encore ouvertes

| ID / priorité | Sujet restant | Information ou action attendue | Responsable | Publication concernée |
| --- | --- | --- | --- | --- |
| D04 P0 | Modalités d'assurance | Signification exacte du 20 %, formulation contractuelle et commerciale, assiette, couverture, exclusions, franchise, plafond, indemnisation, responsabilités | Direction + avocats + assureur | Aucun taux avant validation ; le retrait de 3 % n'attend pas cette décision |
| D06 P0 | Surface exacte des entrepôts | Obtenir la surface exacte officiellement publiable dans la fourchette interne environ 750–900 m² ; préciser le périmètre total/par site | Direction + entrepôts | Employer provisoirement une formulation publique non chiffrée |
| D07 P0/P1 | Adresses et accès des entrepôts | Adresses exactes si non formellement validées, horaires et conditions d'accès/retrait ; distinguer entrepôt/bureau/boutique | Responsables locaux | Contact, logistique, GBP, LocalBusiness |
| D05 P0/P1 | Fret aérien | Tarif au kg et modalités finales après internalisation | Responsable aérien + commercial | Page aérienne et grille tarifaire |
| D05 P0/P1 | Frais de magasinage | Grille précise des frais de stockage ; activité elle-même déjà validée | Commercial + entrepôts | Page logistique, tarifs, CG |
| D11 P1 | Références institutionnelles | Noms d'ambassades, ONG, associations ; autorisations de citer noms/logos/témoignages | Direction + juridique | À propos, diplomatique et preuve sociale |
| D01 P0 | Fonction de `danemo.app` | Identifier une éventuelle fonction produit distincte ; sinon rediriger vers `https://danemo.be`, sans toucher aux usages e-mail | Produit + technique | Élimination du doublon actuel |
| D07 P0/P1 | Gestion GBP | Confirmer éligibilité, propriétaires et cohérence NAP des trois implantations | Direction + responsables locaux | Profils et données structurées |
| D08 P0 | Search Console | Accès à la propriété et baseline pré-implémentation | Direction + SEO | Mesure et indexation |
| D09 P0 | Utilitaires et previews | Stratégie auth/noindex des résultats privés, formulaire et domaines Vercel ; suivi public `/tracking` déjà validé | Produit + technique | Protection et indexation |
| D10 P1 | CMS/Puck et archives | Circuit de publication, slugs, auteurs et découverte des articles | Produit + éditorial | Blog public et sitemap |
| D11 P1 | Identité et textes légaux | BCE/TVA/siège, agréments réellement applicables, validation juridique des textes | Direction + juriste | À propos et pages légales |
| D12 P1 | Conversion/consentement | Définition du lead et événements analytics autorisés | Commercial + juridique + technique | Attribution des conversions |
| D13 P2 | FR/EN | URL localisées et processus de traduction relue | Produit + éditorial + technique | Hreflang et sitemap multilingue |

Les preuves détaillées restant à collecter ne remettent pas en question l'existence du stockage, du négoce, de l'assurance ou des deux entrepôts, ni les valeurs maritimes validées. Pour chaque précision ultérieure : date, décideur, décision, source non sensible, pages impactées et lot d'implémentation. Ne pas cocher une tâche de code simplement parce que sa décision est résolue.

## 22. Plan d'implémentation P0/P1/P2

Le décompte porte sur les **31 lots SEO identifiés dans ROADMAP.md : 12 P0, 13 P1 et 6 P2**, tous ouverts. Les tables, décisions et sous-critères de ce document détaillent ces lots sans créer un second décompte de tâches. La numérotation complète est `SEO-P0-01`, etc. Les statuts cochés de l'audit §2 sont des constats, pas des lots livrés.

| Lot | Livrable et ordre / dépendances | Acceptation et responsable |
| --- | --- | --- |
| P0-01 Domaine | Appliquer D01 validée : sans www ; traiter les variantes lors de P0.1 | Matrice HTTP/domaine validée ; technique + direction |
| P0-02 Canonicals | D01 validée : `https://danemo.be`, par page publique indexable | Canonical unique auto-référente, cohérence OG/JSON-LD/sitemap ; technique |
| P0-03 Architecture | Architecture PO et maritime unique validés ; hub/pages et compatibilité ancres dans P0.4 | Intention unique, hub conservé, aucune page vide/concurrente ; produit + éditorial + technique |
| P0-04 Service maritime unique | Appliquer D02 validée dans P0.4 | Une seule page couvre fret, transport, groupage et conteneurs ; éditorial + technique |
| P0-05 Suivi | D03 validée : conserver `/tracking`, compléter SEO et protection des résultats | Références et QR opérationnels sans migration ; produit + technique |
| P0-06 Metadata | Appliquer §8 aux pages actuelles puis à chaque page créée | Champs propres et rendu vérifiés, layouts existants préservés ; éditorial + technique |
| P0-07 Sitemap/indexation | D01/D09, synchronisation avec pages publiées | URLs 200 canoniques indexables, lastModified fiable, robots cohérent ; technique + SEO |
| P0-08 Faits/confiance | Appliquer les décisions PO, corriger les surfaces dans P0.2 et harmoniser 48 h ouvrées | Valeurs validées conservées, aucun 500 m² public ; surface exacte en tâche résiduelle ; métier + technique |
| P0-09 Assurance | Retirer 3 % dans P0.3, sans attendre la clôture juridique D04 | Aucun taux public inventé, notamment pas de remplacement par 20 % ; direction + technique |
| P0-10 Search Console | D08 ; baseline avant toute implémentation, contrôle après | Baseline, propriété et inspections référencées ; SEO |
| P0-11 GBP | D07 ; inventaire humain préalable | Éligibilité, propriétaires et NAP validés pour trois implantations ; direction + locaux |
| P0-12 Previews | D09 avant exposition d'une version concurrente | Protection/non-indexation vérifiées hors production ; technique |
| P1-01 JSON-LD | Après validation des identités et contenus | Schémas applicables valides et visibles, aucune promesse de rich result ; technique + SEO |
| P1-02 Maillage | Appliquer §11 à chaque nouvelle publication | Crawl sans orphelines/liens cassés et footer pertinent ; éditorial + technique |
| P1-03 Breadcrumbs | Avec pages hiérarchiques | Navigation et BreadcrumbList concordants ; technique |
| P1-04 À propos | D11 et preuves d'identité | Équipe/histoire/coordonnées réelles, autorisations ; direction + éditorial |
| P1-05 FAQ | Réponses métier validées | Page utile, indexable, maillée, sans promesse FAQ rich results ; métier + éditorial |
| P1-06 Légal | D04/D11/D12 | Quatre textes validés juridiquement et conformes aux pratiques décrites ; juriste + direction |
| P1-07 Blog | D10, sujets §15 et dates/auteurs vérifiés | 4 articles découvrables, 13 briefs conservés, CMS public seulement si retenu ; éditorial + technique |
| P1-08 Images | Inventaire et baseline avant optimisation | Poids/dimensions documentés, alt appropriés, formats et LCP recettés ; design + technique |
| P1-09 CWV | Baseline puis comparaison mobile §14 | Données terrain ou absence explicitée, Lighthouse complémentaire, actions mesurées ; technique |
| P1-10 Social | Compléter la base globale de metadata | Visuels OG/Twitter par page/article, aperçus validés ; design + éditorial + technique |
| P1-11 404 | Page dédiée et gestion articles inconnus | HTTP 404 réel avec navigation utile ; technique |
| P1-12 Conversion | D12 et parcours contact/devis | CTA utilisables, mesure consentie et leads dédupliqués ; commercial + technique |
| P1-13 Local | Après validation P0-11 | Profils à jour, photos/avis authentiques, réponses organisées ; responsables locaux |
| P2-01 CI SEO | Après stabilisation de l'inventaire indexable | Détections §20 avec exceptions motivées, rapports exploitables ; technique |
| P2-02 Bilans | 30/60/90 jours à partir du déploiement observé | Tableaux comparables à baseline, limites et actions ; SEO + commercial |
| P2-03 FR/EN | D13, vraies traductions disponibles | Lang/hreflang/canonicals/sitemap et paires testés ; éditorial + technique |
| P2-04 Search + IA | Après fondamentaux Search et contenus utiles | Rapport Generative AI suivi si accessible, mesures sans surinterprétation ; SEO |
| P2-05 Régressions | Après mise en production | Alertes indexation/CWV/liens/domaines avec responsable et procédure ; technique + SEO |
| P2-06 Décisions | À chaque arbitrage/changement | Registre daté et matrices synchronisées ; produit + SEO |

Séquence prioritaire : capturer la baseline et exécuter le premier lot P0.1–P0.4 décrit ci-dessous avant les optimisations secondaires. Les décisions PO déjà validées sont appliquées, sans nouvel arbitrage. Le retrait des mentions incorrectes n'attend ni surface exacte ni clôture des modalités d'assurance. La publication en production requiert une validation humaine explicite après preview. Les validations métier, juridiques et locales sont hors code. Les bilans terrain et Search Console interviennent après mise en production. Chaque future PR doit lire `AGENTS.md` et les guides Next.js locaux pertinents, protéger les fonctionnalités en cours et limiter ses modifications au lot autorisé.

## Premier lot d'implémentation SEO P0

**Documentation uniquement : aucune correction applicative ni mutation de production n'est autorisée dans cette tâche.** Lors de la prochaine phase, traiter les quatre corrections suivantes avant les optimisations secondaires. Elles regroupent les lots SEO-P0 existants, sans ajouter quatre doublons au décompte des 31 lots de la roadmap. L'harmonisation de l'engagement « Réponse sous 48 h ouvrées. » est un critère transversal de ce premier lot.

### P0.1 — Canonicalisation www.danemo.be → danemo.be

Appliquer le domaine PO définitif **`https://danemo.be`** à toutes les URL publiques de référence. Rechercher et corriger metadataBase, sitemap, URL sitemap de robots.txt, canonicals, Open Graph, Twitter si URL explicite, futurs JSON-LD, liens absolus, configuration Vercel, domaines/aliases et redirections. Mettre en place le sens permanent **`https://www.danemo.be/* → https://danemo.be/*`** après validation du preview et autorisation humaine de production.

| Occurrence actuelle recensée | Écart / correction future |
| --- | --- |
| `app/layout.tsx:14` | metadataBase avec www → sans www |
| `app/sitemap.ts:3` | BASE_URL avec www → sans www |
| `app/robots.ts:10` | URL du sitemap avec www → sans www |
| `lib/qr-print-utils.ts:155` | Domaine imprimé `www.danemo.be` à harmoniser sans casser les QR existants |
| `lib/invoice-utils.ts:1243` | Champ website avec www à harmoniser dans les documents produits |
| Vercel, domaine `danemo.be` | Redirection actuelle vers www à inverser sans boucle, après approbation |
| Vercel, `danemo.app` | Même production servie en 200 ; décider fonction distincte ou redirection |
| Vercel, aliases/preview | Contrôler exposition et indexation ; jamais les utiliser comme URL canonique |

L'inventaire du code doit être relancé au début de l'implémentation, y compris contenu CMS et liens générés. Acceptation : apex 200, www redirigé en permanence vers l'apex pour accueil et sous-chemins, HTTP → HTTPS cohérent, sitemap/canonical/OG alignés, traitement de .app documenté et previews protégées. Ne pas modifier l'usage e-mail de .app par remplacement global.

### P0.2 — Corriger la surface d'entrepôt

**500 m² est incorrect.** Le PO donne une fourchette interne d'environ **750 à 900 m²**, sans surface exacte officiellement publiable. Deux entrepôts au Cameroun sont confirmés. Ne pas remplacer automatiquement 500 par 750, 900 ou un autre chiffre, ni déduire une surface par entrepôt.

| Occurrence source | Texte actuel à corriger |
| --- | --- |
| `app/page.tsx:88` | « Un entrepôt de 500 m² » |
| `app/page.tsx:222` | Statistique « 500 m² » |
| `app/page.tsx:253` | « Un entrepôt de 500 m² au Cameroun pour la réception et le stockage. » |
| `lib/translations.ts:354` | FR : « Un grand entrepôt de 500 m carré au Cameroun qui sert à stocker vos colis. » |
| `lib/translations.ts:786` | EN : « A 500 m² warehouse in Cameroon to store your parcels. » |

Cinq occurrences de surface ont été recensées dans les sources ; les valeurs « 500 litres » des tarifs sont sans rapport et ne doivent pas être remplacées. Les occurrences de cette documentation restent volontairement présentes comme preuves d'anomalie, jamais comme texte commercial cible.

Préférer dans le futur contenu public **« nos entrepôts au Cameroun »**, ou une formulation non chiffrée validée par le métier, avec équivalent anglais relu. Acceptation : aucune surface incorrecte dans contenu rendu, metadata et traductions ; stockage et existence des deux entrepôts décrits fidèlement. Tâche résiduelle SEO-P0-08 : **« Obtenir la surface exacte officiellement publiable. »** Son absence ne doit pas empêcher le retrait de 500 m².

### P0.3 — Retirer l'affirmation assurance à 3 %

Occurrence identifiée : `app/blog/envoi-conteneur-erreurs/page.tsx:156`, affirmation d'une assurance adaptée « à partir de 3% du prix ». **Le PO la considère incorrecte : retirer/corriger immédiatement cette mention au prochain lot d'implémentation, sans proposer de la confirmer ni de la maintenir provisoirement.**

Le mécanisme d'assurance existe et la valeur de la marchandise intervient. Un élément de **20 %** a été évoqué, mais les modalités sont en discussion avec les avocats : **ne pas remplacer 3 % par 20 %** et ne publier aucun taux avant validation de l'assiette, couverture, exclusions, franchise, plafond, indemnisation, responsabilités et formulation commerciale/contractuelle.

Priorité P0 pour incohérence SEO, information commerciale potentiellement trompeuse et risque juridique. Acceptation : affirmation incorrecte absente du contenu public et de ses déclinaisons ; aucun taux de remplacement inventé. La correction de cette erreur ne nécessite pas d'attendre toutes les décisions juridiques restantes.

### P0.4 — Restructurer /services en pages dédiées

Transformer `/services` en hub vers les pages de l'architecture §4, conserver `/tracking` et créer les pages SEO dédiées validées avec contenu utile, metadata et maillage. **Ne pas créer `/services/transport-maritime`.** La page `/services/fret-maritime` couvre fret/transport maritime, groupage, conteneurs, Europe → Cameroun et Anvers → Douala lorsque pertinent.

Les pages logistique et négoce s'appuient sur des activités validées ; leurs modalités encore ouvertes sont distinguées des faits établis. Une page aérienne ne doit pas inventer son tarif au kg ou ses modalités après internalisation. Maintenir le hub et la compatibilité des anciennes ancres, mettre à jour les liens internes et le sitemap, sans prétendre rediriger côté serveur un fragment HTTP.

Acceptation : toutes les nouvelles pages publiées répondent à une intention distincte, sont accessibles en 200, correctement maillées/canonicalisées et ne publient pas de données non validées. Recetter les routes prioritaires du workflow ci-dessous et les autres pages effectivement créées.

### Engagement de réponse — inventaire et recette P0 transversale

Formulation validée : **« Réponse sous 48 h ouvrées. »** Harmoniser metadata, Open Graph, CTA et contenu commercial, sans l'interpréter comme une garantie de devis final sous ce délai. Le repérage du code public de cette branche et des ressources textuelles `app/`, `components/`, `lib/`, `public/` n'a identifié **aucune promesse commerciale textuelle de réponse/devis sous 24 h**. Les occurrences techniques/CSS de nombres ne sont pas des engagements commerciaux. Les contenus CMS non exportés n'ont pas été audités.

Toute occurrence « devis sous 24 h » / « réponse sous 24 h » découverte lors de l'implémentation, y compris CMS, devient une anomalie P0 à corriger. L'ancienne alternative documentaire de délai est remplacée par la décision validée du §21. Les metadata cibles de tarifs, contact et fret maritime utilisent désormais les 48 h ouvrées.

### Futur workflow d'implémentation avec Vercel CLI

**Commandes ci-dessous à exécuter uniquement dans une prochaine phase autorisant le code et le preview. Elles ne sont pas exécutées par cette tâche documentaire.** Sous PowerShell, utiliser `vercel.cmd` si le lanceur `vercel.ps1` est bloqué. Vérifier la version et l'aide CLI au moment d'exécution ; aucun changement de politique PowerShell requis.

1. Modifier le code local sur `daniel-dev-roadmap`, après lecture des consignes et guides Next.js locaux. Préserver toutes les fonctionnalités métier existantes.
2. Exécuter les contrôles locaux :

   ```bash
   npm run lint
   npm run build
   ```

3. Créer **uniquement un preview**, jamais `--prod` à cette étape :

   ```bash
   vercel deploy
   ```

4. Vérifier le preview explicitement ciblé :

   ```bash
   vercel inspect <preview-url>
   vercel httpstat / --deployment <preview-url>
   vercel curl / --deployment <preview-url>
   ```

   L'audit a montré que `httpstat` n'est pas installé et que ces wrappers peuvent créer automatiquement un jeton de contournement. Avant leur emploi futur, vérifier le prérequis local et l'autorisation de ce mécanisme ; ne pas générer de jeton dans un audit strictement read-only. Pour une URL publique, un GET avec `curl` sans contournement suffit aux statuts/redirections. Ne jamais afficher un secret ni désactiver la protection du preview. Une requête authentifiée au preview ne prouve pas son comportement envers un robot anonyme.

   Répéter les vérifications sur au minimum :

   ```text
   /
   /services
   /services/fret-maritime
   /services/fret-aerien
   /services/dedouanement
   /services/logistique
   /services/negoce
   /tarifs
   /tracking
   /contactez-nous
   /blog
   /robots.txt
   /sitemap.xml
   ```

   Tester aussi les autres nouvelles pages publiées du §4 ; les previews n'entrent jamais dans le sitemap/canonical de production.

5. Vérifier les erreurs :

   ```bash
   vercel logs --deployment <preview-url> --level error --limit 50
   ```

6. Vérifier manuellement canonicals, titles, descriptions, robots, sitemap, redirections internes, JSON-LD applicable, statuts HTTP, responsive et anciennes ancres. Confirmer l'absence de contenu public « 500 m² » (y compris variantes FR/EN) et « assurance 3 % », l'absence de taux de remplacement non validé, et la formulation « Réponse sous 48 h ouvrées. » aux endroits pertinents. Contrôler les parcours métier et les QR.
7. **Ne pas promouvoir automatiquement. Une validation humaine explicite est obligatoire.** Soumettre le preview précis, le diff et la recette. Seulement sur instruction explicite, employer l'une des options :

   ```bash
   vercel deploy --prod
   ```

   ou, si le preview vérifié doit être promu :

   ```bash
   vercel promote <preview-url>
   ```

   Tout nouveau build doit être vérifié comme l'artefact prévu. Les changements de domaines/redirections nécessitent également l'autorisation de production correspondante. La branche production configurée `main` n'est pas modifiée implicitement.

8. Après mise en production autorisée :

   ```bash
   vercel logs --environment production --level error --since 5m
   vercel httpstat /
   vercel curl /
   ```

   Ne pas supposer que la cible automatique des deux dernières commandes est l'apex : elle pointait vers `danemo.app` pendant l'audit. Vérifier explicitement **https://danemo.be**, **https://danemo.be/robots.txt**, **https://danemo.be/sitemap.xml**, les pages SEO prioritaires, le sens www → sans www et la décision .app. Réappliquer les précautions sur les jetons automatiques, consigner les résultats et poursuivre la recette Search Console.

## 23. Definition of Done SEO

### Page service indexable

- [ ] URL finale et intention dominante conformes aux décisions PO : origine `https://danemo.be`, suivi `/tracking` conservé et page maritime unique `/services/fret-maritime`.
- [ ] HTTP 200 sur l'origine canonique ; variantes/alias traités sans chaîne ou boucle.
- [ ] Canonical absolue unique correcte, vers la page elle-même.
- [ ] Title unique après template, description spécifique, H1 unique et descriptif.
- [ ] Intention principale satisfaite : étapes, conditions, limites et CTA utiles ; pas de contenu de remplissage.
- [ ] Contenu métier validé avec sources, responsable et date ; aucune affirmation bloquante non résolue.
- [ ] Aucun contenu public avec surface 500 m² ni assurance 3 % ; aucun remplacement par un chiffre non validé ; « Réponse sous 48 h ouvrées. » aux emplacements commerciaux pertinents.
- [ ] Liens vers pages connexes publiées, tarifs/tracking/contact pertinents, et lien entrant depuis le hub ; aucune page orpheline.
- [ ] Breadcrumb visible et `BreadcrumbList` cohérents avec la hiérarchie retenue.
- [ ] JSON-LD valide si applicable, cohérent avec le contenu visible ; limites d'éligibilité documentées.
- [ ] Image optimisée avec dimensions/ratio stables et alt approprié ; usage LCP/différé vérifié.
- [ ] OG title/description/URL/image propres, Twitter si retenu, aperçu social contrôlé.
- [ ] Présente dans le sitemap canonique avec date significative fiable ou date omise si inconnue ; robots autorise le contenu destiné à l'index.
- [ ] Aucune URL concurrente visant essentiellement la même intention ; anciens liens et bookmarks vérifiés.
- [ ] Test mobile fonctionnel et accessible ; Lighthouse documenté et comparaison de performance, sans en déduire une garantie SEO.
- [ ] Contrôle Search Console après déploiement : canonical déclarée/choisie, état d'indexation et exclusions consignés ; anomalie attribuée et suivie.

### Article

Appliquer les critères page pertinents, et en plus : slug stable, présence dans blog/archives et sitemap, auteur/responsable réel, datePublished/dateModified cohérentes avec l'historique, Article/BlogPosting validé, image/alt et OG dédiés, lien service et article complémentaire, CTA, vérification factuelle. Si issu du CMS, un brouillon n'est jamais exposé comme article public et un slug inconnu retourne 404. L'article ne reprend plus l'assurance 3 %, jugée incorrecte par le PO, ni le taux de 20 % évoqué sans validation juridique.

### Mise en production et suivi

- [ ] Toutes les décisions bloquant le lot sont closes avec preuve ; aucune promesse non vérifiée dans le contenu ou les metadata.
- [ ] Recette §20 réalisée sur le lot, preuves et réserves consignées ; domaines, robots, sitemap et previews vérifiés.
- [ ] Aucun recul sur réception Bruxelles, dashboard opérateur, file À traiter, recherche globale, validations e-mail/téléphone, commandes, clients, notifications et suivi QR.
- [ ] Baseline pré-implémentation conservée ; propriétaire Search Console identifié et inspections post-déploiement effectuées.
- [ ] Pour les lots locaux/juridiques : validation humaine des NAP/profils/textes obtenue ; pas de conformité juridique présumée.
- [ ] Pour les lots de conversion : consentement et définition des événements vérifiés, absence de données personnelles dans les mesures.
- [ ] Responsables et dates des bilans J30/J60/J90 fixés ; mesures terrain et résultats d'indexation suivis séparément de la livraison technique.
- [ ] ROADMAP et présent document mis à jour uniquement pour les éléments effectivement terminés ; toute base partielle demeure ouverte.

L'implémentation peut être livrée techniquement avant que Google ait réexploré les pages. Dans ce cas, conserver explicitement les critères de suivi ouverts : ne pas assimiler une soumission de sitemap, un test valide ou une demande d'indexation à une indexation acquise.
