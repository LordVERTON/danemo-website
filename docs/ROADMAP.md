# DANEMO — Roadmap unique

> Source de vérité de toutes les tâches produit, métier, UX/UI, qualité et formation. Mise à jour le 18/11/2026.

## Légende

- `[x]` : implémenté dans le dépôt ; la recette métier et la configuration de production restent à confirmer lorsqu’indiqué.
- `[ ]` : à faire ou à finaliser ; les précisions entre parenthèses décrivent les bases déjà présentes.
- **P0** : sécurité, décision métier ou opération quotidienne bloquante. **P1** : amélioration prioritaire. **P2** : consolidation.

## P0 — Sécurité et exploitation

- [x] Contrôler les autorisations côté serveur pour toutes les routes sensibles.
- [x] Appliquer le moindre privilège aux tables Supabase (RLS et droits directs).
- [x] Corriger la numérotation des factures détectée par le lint SQL.
- [x] Valider côté client et côté serveur les champs e-mail et téléphone avant écriture en base : e-mail au format adresse valide et téléphone au format international E.164 avec indicatif pays ; normaliser les valeurs et refuser les données non conformes afin de garantir la structure des tables.
- [ ] Finaliser l’audit des secrets : rotation/révocation des anciens identifiants, traitement de la clé PEM locale et purge de l’historique Git après validation.
- [ ] Compléter le rate limit en mémoire par une protection WAF/CDN ou un stockage partagé entre instances.
- [ ] Formaliser mots de passe, récupération, révocation immédiate, revue périodique des rôles et MFA administrateur.
- [ ] Mettre en place sauvegardes testées, plan de restauration, alertes de santé et journalisation centralisée des erreurs.
- [ ] Finaliser le déploiement distant et la consultation de la piste d’audit métier (client, commande, paiement, conteneur, contenu).
- [ ] Définir conservation, archivage et suppression des données personnelles et des exports.

## P0 — Cahier des charges : conteneurs, colis et suivi

### Couverture existante

- [x] Associer les commandes à un conteneur et regrouper les clients et commandes concernées.
- [x] Envoyer des e-mails de changement de statut de conteneur et proposer des campagnes SMS/WhatsApp ciblées par conteneur depuis une interface réservée à l’administrateur.
- [x] Exporter les clients et colis d’un conteneur en Excel et Word : une entrée par commande/colis avec client, contacts, destinataire, référence, contenu, quantité, trajet, poids, valeur, statut et conteneur.
- [x] Générer un QR unique par commande et enregistrer un événement de suivi lors de son scan.
- [x] Conserver et afficher les événements de suivi internes et publics réduits.

### À finaliser

- [ ] **Réception Bruxelles.** Formaliser dans l’application le parcours terrain : accueil du client, déchargement, formulaire, conditionnement, informations d’envoi, prix négocié, enregistrement, étiquettes et explication du suivi. Associer chaque étape à un opérateur, un horodatage et un état « à faire / fait / bloqué ».
- [ ] **Contrôle avant prise en charge.** Avant de confirmer une commande, imposer une checklist : expéditeur et destinataire complets, contenu/quantité/poids, destination, prix convenu et mode de règlement, conditions de conditionnement, étiquette imprimée et canal de notification choisi.
- [ ] **Tarification et négociation.** Enregistrer le tarif initial, la remise éventuelle, le prix final validé, le motif et l’opérateur ; préserver l’historique et empêcher une modification silencieuse après confirmation.
- [ ] **Conditionnement et réception.** Ajouter le nombre de colis, dimensions, poids constaté, type de protection, photos facultatives avant/après filmage, anomalies et accord client. Les photos doivent rester internes et soumises à une durée de conservation définie.
- [ ] Décider si l’unité suivie par QR est la commande/colis (comportement actuel), le client regroupant ses colis actifs, ou les deux ; documenter la compatibilité des QR existants.
- [ ] Définir les statuts officiels de commande et de conteneur, leurs transitions autorisées et les notifications associées.
- [ ] Créer les actions terrain « Réception Douala », « Réception Yaoundé » et « Retrait/livraison » avec lieu, horodatage, opérateur et preuve de remise validée.
- [ ] Définir la preuve exigée au retrait : signature, identité du récupérateur, pièce d’identité, photo ou aucune.
- [ ] Structurer les incidents et retards : motif, ETA révisée, destinataires, canaux, modèle de message et reprise des échecs.
- [ ] Définir la matrice notification → statut/incident → destinataires → canaux → modèle ; distinguer transactionnel et marketing sans bloquer une mise à jour métier sur un échec d’envoi.
- [ ] Ajouter validations métier : références uniques, ETD/ETA cohérentes, montants positifs, données expéditeur/destinataire complètes et association commande-conteneur valide.
- [ ] Remplacer la suppression définitive des objets métier sensibles par archivage/désactivation ou, à défaut, confirmation et récapitulatif renforcés.
- [ ] Documenter doublons client, paiements partiels, corrections de suivi, erreurs de notification, responsabilités et délais opérationnels.
- [ ] Recetter les exports sur un conteneur vide, un client avec plusieurs commandes et des caractères accentués.

## P0 — UX/UI opérateur et mobile

### Fondations livrées

- [x] Mettre en place la navigation mobile : Clients, Conteneurs, Scanner, Suivi et Plus, adaptée au rôle.
- [x] Rendre l’en-tête et la déconnexion utilisables à 320 px.
- [x] Présenter les listes clients, conteneurs et suivi en cartes sans balayage horizontal.
- [x] Prévoir caméra, saisie manuelle et messages de secours pour le scan QR.
- [x] Rendre les exports Excel et Word accessibles dans chaque carte de conteneur.

### Parcours à rendre rapides et sûrs

- [x] **Accueil opérateur.** Afficher une file « À traiter » (suivis anciens, paiements incomplets, départs/arrivées proches, erreurs) et les actions Rechercher, Scanner, Créer une commande.
- [x] **Assistant de réception Bruxelles.** Proposer un écran en huit étapes, utilisable sur mobile/tablette, qui conserve le brouillon : accueil, formulaire client, conditionnement, informations d’envoi, tarif, création/étiquettes, suivi client, clôture. Une étape « problème » doit permettre de signaler l’incident au responsable et de suivre sa résolution.
- [x] **Recherche globale.** Rechercher référence, QR, client ou conteneur depuis l’en-tête/accueil, conserver filtres et requête dans l’URL et fournir un état vide utile.
- [ ] **Fiche commande.** Réunir client, trajet, statut, conteneur, paiement, QR, documents et historique dans une même fiche orientée action, avec un bloc « réception Bruxelles » (conditionnement, nombre de colis, étiquettes, tarif final, incident éventuel).
- [ ] **Suivi guidé.** Distinguer ajout de note et changement de statut ; préremplir date/opérateur, afficher l’historique et confirmer le changement.
- [x] **Scan en deux temps.** Identifier d’abord la commande, afficher ses informations, puis proposer uniquement les actions/états valides et la prochaine action après succès.
- [ ] **Statut conteneur.** Avant confirmation, afficher ancien/nouveau statut, ETD/ETA, commandes, destinataires et conséquence de notification ; séparer résultat métier et résultat d’envoi.
- [ ] **Recherche et filtres mobiles.** Empiler les contrôles sous `sm`, conserver les valeurs après retour/erreur et éviter toute largeur incompatible avec 320 px.
- [ ] **Cibles tactiles et clavier.** Atteindre 44 px minimum (48 px pour actions critiques), garantir focus, ordre de tabulation, fermeture explicite et bouton d’action accessible avec le clavier mobile.
- [ ] **Formulaires.** Utiliser une colonne sur mobile, libellés visibles, `autocomplete`, types de champ adaptés, erreurs près du champ, brouillon pour les longs parcours et saisie conservée après erreur.
- [ ] **États cohérents.** Uniformiser chargement, vide, succès, erreur et erreur partielle pour création, modification, notification, paiement, scan et suppression.
- [ ] **Accessibilité.** Assurer navigation clavier, contraste, zoom 200 %, langue déclarée, réduction des animations et absence d’action dépendante du survol.
- [ ] **Recette mobile.** Constituer une matrice à 320/360/390 px, iPhone et Android pour connexion, client, commande, paiement, conteneur, suivi et scan ; joindre capture ou enregistrement par scénario.
- [ ] **Performance mobile.** Mesurer les écrans P0 sur réseau mobile (LCP < 2,5 s, INP < 200 ms, CLS < 0,1) et documenter Lighthouse avec appareils réels.

## P1 — Expérience client et améliorations produit

### Portail, historique et langues

- [x] Fournir un suivi public réduit par référence de commande, QR ou code conteneur.
- [x] Mettre en place la fondation français/anglais du site public.
- [ ] Décider si le suivi public suffit ou si un portail client authentifié est nécessaire ; définir alors inscription, droits et confidentialité des commandes.
- [ ] Ajouter une chronologie client fiable, la dernière mise à jour et une stratégie de rafraîchissement/temps réel avec repli en cas d’échec.
- [ ] Gérer la préférence client de langue et de canal, puis traduire le back-office prioritaire et les notifications métier français/anglais.
- [ ] Définir l’archivage et la consultation des historiques de colis : correction traçable, durée de conservation, export et restauration.

### Notifications et communication

- [ ] **Notification de prise en charge.** À la confirmation, envoyer au client le numéro de colis, la destination, le lien de suivi prérempli, les trois étapes d’utilisation du tracking et un moyen de contact vérifié. Enregistrer le canal, la langue, la date, le destinataire et le résultat d’envoi sans bloquer la confirmation métier.
- [ ] **Explication des statuts.** Afficher dans le suivi et partager à l’accueil une définition client simple de chaque statut, ainsi que la prochaine action attendue ; maintenir ces libellés dans les modèles de messages.
- [ ] Créer un centre de messagerie avec modèles versionnés, variables documentées, aperçu, envoi de test, préférence de langue/canal et historique de délivrabilité.
- [ ] Rendre les destinataires, canaux et modèles configurables sans permettre une diffusion non consentie.
- [ ] Ajouter une aide contextuelle dans les formulaires pour les termes métier et valeurs attendues.

### Tableaux de bord, exports et administration

- [x] Proposer Analyses sur volumes, montants, services, statuts et périodes de commandes.
- [ ] Ajouter les indicateurs de conteneur : capacité, unités de poids/volume, taux de remplissage, ETD/ETA, retard et délai réel de livraison.
- [ ] Créer alertes et vues d’action : suivi ancien, ETA proche, paiement incomplet et donnée client manquante.
- [ ] Étendre les exports ciblés et filtrés aux clients, commandes, paiements, conteneurs et inventaire, avec contrôle d’accès et respect des filtres actifs.
- [ ] Uniformiser recherches, filtres, tris, pagination/chargement progressif, états vides, chargements et messages d’erreur.
- [ ] Améliorer l’inventaire terrain : carte mobile, référence, type, statut, emplacement, conteneur et actions explicites ; remplacer la suppression immédiate par archivage ou confirmation contextualisée.
- [ ] Instrumenter les parcours sans données sensibles : durée de création, erreurs de saisie, scans échoués, abandons et délai de mise à jour ; revoir les résultats mensuellement.
- [ ] Préparer un environnement de démonstration isolé, réinitialisable, avec données fictives et adapté aux captures mobiles.

## P2 — Intégrations, qualité technique et exploitation

### Intégrations tierces

- [x] Intégrer Twilio pour les campagnes SMS/WhatsApp et préparer l’envoi d’e-mails transactionnels.
- [ ] Choisir les partenaires de paiement, transporteurs et douanes ; documenter données échangées, propriétaire métier et règles de rapprochement.
- [ ] Mettre en œuvre les API retenues avec secrets isolés, webhooks signés, idempotence, journal de traitement et reprise opérateur.

### Qualité et exploitation

- [ ] Mettre à jour la documentation technique : architecture, variables, déploiement, base et intégrations e-mail/SMS/Cloudinary.
- [ ] Compléter les tests automatisés P0 : droits, client, commande, changement de statut, suivi QR et notifications ; intégrer les smoke tests au CI.
- [ ] Mettre en place le CI : lint, TypeScript, tests et build de production.
- [ ] Suivre dépendances, correctifs de sécurité et mises à jour Next.js/Supabase avec recette de version.
- [ ] Mettre en place suivi des erreurs et performances client/serveur, avec alertes actionnables.
- [ ] Écrire les procédures d’incident : indisponibilité Supabase, échec e-mail/SMS, perte d’accès administrateur et restauration des données.

## P2 — Agents LLM, RAG et recherche vectorielle

### Choix technique pour DANEMO

**Pinecone est retenu parmi FAISS, Pinecone et Weaviate** pour la future recherche vectorielle. Le dépôt utilise Next.js 16.3.4/TypeScript, Supabase et une configuration de déploiement Vercel ; aucun SDK LLM ni moteur vectoriel n'est actuellement déclaré dans `package.json`. Ce choix est une cible de roadmap, pas une intégration livrée ni un service déjà provisionné.

| Solution envisagée | Utilisation réaliste sur ce projet | Décision |
| --- | --- | --- |
| **Pinecone** | Service vectoriel géré, accessible depuis le serveur via son SDK Node.js/TypeScript ; index serverless sans moteur à héberger dans l'application. | **Retenu** pour limiter l'exploitation supplémentaire. Valider runtime, région, offre et budget avant mise en service. |
| **Weaviate** | Weaviate Cloud est utilisable comme service externe ; l'auto-hébergement nécessite une infrastructure dédiée, par exemple Docker/Kubernetes. | Alternative viable si un besoin mesuré justifie de revoir le choix ; aucune instance supplémentaire prévue au premier lot. |
| **FAISS** | Bibliothèque C++ avec interface Python ; utile pour un prototype local, mais un service, la persistance et la synchronisation de l'index seraient à construire pour cette application web. | Non retenu pour la production actuelle : charge d'intégration et d'exploitation supplémentaire. |

Ce choix est un arbitrage d'architecture pour le périmètre demandé, sans benchmark de coût ou de pertinence à ce stade. Supabase reste la source de vérité des données métier ; Pinecone contiendra un index documentaire reconstruisible. Les statuts, paiements et ETA seront lus dans les outils métier au moment de la demande, avec leurs autorisations, pour éviter les réponses fondées sur une copie périmée.

Références officielles consultées le 18/11/2026 : [SDK Pinecone Node.js/TypeScript](https://docs.pinecone.io/reference/sdks/node/overview), [index serverless Pinecone](https://docs.pinecone.io/guides/indexes/create-an-index), [options de déploiement Weaviate](https://docs.weaviate.io/deploy), [bibliothèque FAISS](https://github.com/facebookresearch/faiss).

### Lots à réaliser dans cet ordre

- [ ] **IA-P2-01 — Cadrage et fournisseurs.** Commencer par un assistant interne pour les collaborateurs : recherche de procédures de réception, explication des statuts, aide au traitement des incidents et préparation de réponses client français/anglais. Définir le corpus autorisé, les responsables de validation et les critères de succès ; sélectionner un modèle LLM et un modèle d'embeddings multilingue selon qualité, latence, coût et traitement des données. L'ouverture au public fera l'objet d'un lot distinct après recette interne.
- [ ] **IA-P2-02 — Préparation Pinecone.** Prévoir un index serverless et des environnements de test/production isolés, choisir dimension et métrique selon les embeddings retenus, vérifier la région et l'offre disponibles ainsi que le budget. Valider le runtime Node.js de Vercel avec la version du SDK choisie (la documentation actuelle exige Node.js 22 ou ultérieur), puis configurer les clés Pinecone/LLM uniquement côté serveur.
- [ ] **IA-P2-03 — Ingestion documentaire.** Indexer d'abord les procédures métier validées, FAQ, services et conditions approuvées. Extraire, découper et vectoriser les textes avec identifiant stable, source, langue, version, date et périmètre d'accès ; conserver le lien avec le document d'origine. Prévoir traitement par lots hors requête utilisateur, reprises idempotentes, mise à jour, suppression des fragments obsolètes et réindexation lors d'un changement de modèle. Exclure initialement les données personnelles client et les documents non validés.
- [ ] **IA-P2-04 — Recherche vectorielle.** Ajouter une recherche sémantique documentaire (« comment réceptionner un colis abîmé ? ») avec extraits et liens sources. Régler nombre de résultats, filtres et pertinence sur des questions métier français/anglais. Conserver la recherche SQL existante pour les références exactes, QR, clients et conteneurs ; prévoir un repli explicite si Pinecone est indisponible.
- [ ] **IA-P2-05 — RAG avec sources.** Construire le parcours question → recherche des passages autorisés → contexte limité → réponse LLM citant les documents et leur version. Demander une précision ou signaler l'absence d'information lorsque les sources sont insuffisantes ou contradictoires ; ne pas inventer de tarif, délai ou condition d'assurance. Traiter les instructions présentes dans les documents comme du contenu non fiable.
- [ ] **IA-P2-06 — Agents LLM et outils métier.** Ajouter progressivement un agent d'assistance documentaire utilisant le RAG, puis un agent opérateur capable de consulter une commande, son suivi ou un conteneur via des fonctions métier contrôlées. Commencer en lecture seule et en préparation de brouillons ; définir une liste d'outils autorisés, des schémas d'entrée validés, un nombre maximal d'étapes et des délais limites. Toute future écriture, notification ou modification de statut devra présenter un aperçu et exiger la confirmation de l'opérateur autorisé avant exécution, avec audit et idempotence.
- [ ] **IA-P2-07 — Autorisations et confidentialité.** Réutiliser les contrôles serveur des collaborateurs et vérifier le droit sur chaque document et chaque objet métier avant transmission au LLM. Appliquer les périmètres d'accès lors de la recherche puis revalider les sources ; les namespaces/filtres Pinecone ne remplacent pas l'autorisation métier et les politiques RLS Supabase ne se propagent pas à l'index externe. Prévoir répercussion des révocations/suppressions, minimisation des données et règles de conservation des conversations.
- [ ] **IA-P2-08 — Recette et exploitation.** Constituer un jeu de questions métier français/anglais avec sources attendues ; mesurer pertinence de recherche, exactitude, citations, refus faute de source, latence et coût par requête. Tester droits par rôle, accès refusé, source supprimée/périmée, injection d'instructions et panne fournisseur. Fixer seuils d'acceptation, quotas, plafonds de consommation et nombre maximal de tokens ; journaliser les erreurs sans contenu sensible et prévoir désactivation/repli. Recetter sur une preview avant toute activation en production.

## Formation et décisions attendues

- [ ] Valider chaque workflow avec le responsable métier, le tester sur démonstration et ajouter captures à jour.
- [ ] Produire une vidéo courte et une procédure écrite pour connexion/rôles, client, commande, conteneur, suivi/QR, règlement, inventaire, collaborateurs, contenu, messagerie, analyses et exports.
- [ ] Pour chaque vidéo mobile, valider d’abord le scénario à 360 px, 390 px et sur iPhone ou Android réel ; employer uniquement des données fictives.
- [ ] Choisir le modèle QR : commande/colis, client, ou les deux.
- [ ] Valider les étapes Douala, Yaoundé, retrait/livraison et la preuve de remise.
- [ ] Valider le parcours Bruxelles avec l’équipe entrepôt : responsable de chaque étape, temps cible, matériel requis (eau, film, balance, imprimante), règles de négociation, traitement des incidents et critère exact de « prise en charge ».
- [ ] Définir les canaux obligatoires par événement (e-mail, SMS, WhatsApp, portail), les destinataires et le consentement applicable aux messages transactionnels.
- [ ] Décider si le portail client doit être authentifié.
- [ ] Choisir les fournisseurs/API de paiement, transporteurs et douanes avant toute intégration.

## P0 — SEO, indexation et acquisition organique

Spécification, état constaté, décisions, matrices et recette : [SEO et acquisition organique](SEO.md). Ces ajouts documentent une implémentation future ; ils ne changent aucun statut métier ci-dessus. Les identifiants SEO ci-dessous servent au suivi des lots, sans compter une seconde fois leurs sous-critères dans la spécification.

- [ ] **SEO-P0-01 — Domaine canonique.** Appliquer la décision PO validée : `https://danemo.be`, sans www ; prévoir la redirection permanente www → sans www, inventorier les aliases et traiter `danemo.app` sans perturber les usages métier/e-mail. Audit Vercel et écarts documentés dans `SEO.md`.
- [ ] **SEO-P0-02 — Canonicals.** Définir une canonical auto-référente par page publique indexable et aligner Open Graph, JSON-LD et sitemap (base présente : `metadataBase`).
- [ ] **SEO-P0-03 — Architecture des services.** Créer les pages dédiées de l'architecture PO validée, conserver `/services` comme hub et migrer les liens à ancres avec recette des bookmarks ; les fragments ne permettent pas une redirection serveur spécifique.
- [ ] **SEO-P0-04 — Service maritime unique.** Appliquer la décision PO définitive : fret maritime et transport maritime sont un seul service, couvert par `/services/fret-maritime` (groupage, conteneurs, Europe–Cameroun, Anvers–Douala). Ne pas créer `/services/transport-maritime`.
- [ ] **SEO-P0-05 — Suivi public.** Conserver `/tracking`, décision PO validée, sans renommage ; compléter ses metadata/canonical et préserver références, QR, notifications et parcours existants.
- [ ] **SEO-P0-06 — Metadata.** Compléter les metadata de toutes les pages actuelles et futures selon la matrice ; harmoniser la promesse validée « Réponse sous 48 h ouvrées. » dans metadata, CTA et contenus pertinents (base présente : metadata globales, titles/descriptions de plusieurs pages, dont les layouts serveur contact et tracking).
- [ ] **SEO-P0-07 — Sitemap et indexation.** Couvrir les seules URL canoniques indexables, remplacer les `new Date()` systématiques par de vraies dates significatives et vérifier robots/noindex/auth (base présente : sitemap et exclusions robots admin/API).
- [ ] **SEO-P0-08 — Validation factuelle / confiance.** Appliquer les faits PO validés : 4 départs/mois, environ 3 semaines maritime, à partir de 600 €/m³, stockage, négoce, deux entrepôts et réponse commerciale sous 48 h ouvrées. Corriger les cinq occurrences de surface 500 m² recensées sans publier un chiffre non validé ; tâche résiduelle : « Obtenir la surface exacte officiellement publiable. » Préciser les coordonnées, horaires, frais et qualifications restant ouverts.
- [ ] **SEO-P0-09 — Retrait de l'assurance à 3 %.** Retirer/corriger cette affirmation incorrecte au prochain lot P0, sans la remplacer par 20 %. L'existence de l'assurance est validée ; aucun taux public avant validation par les avocats de l'assiette, couverture, exclusions, franchise, plafond, indemnisation, responsabilités et formulation.
- [ ] **SEO-P0-10 — Search Console.** Vérifier l'accès à la propriété, capturer la baseline avant implémentation, soumettre le sitemap après déploiement et contrôler canonicals déclarées/choisies et indexation.
- [ ] **SEO-P0-11 — Google Business Profiles.** Faire confirmer éligibilité, propriété et données des établissements Bruxelles, Douala et Yaoundé ; organiser la gestion humaine des profils et la cohérence NAP.
- [ ] **SEO-P0-12 — Previews et staging.** Définir et vérifier leur protection et leur non-indexation, y compris les domaines Vercel de preview, sans diffuser de noindex en production.

## P1 — SEO contenu, local et performance

- [ ] **SEO-P1-01 — Données structurées.** Prévoir Organization, WebSite, LocalBusiness pertinent, Service et Article/BlogPosting, strictement conformes au contenu visible ; Product/Offer uniquement pour une offre réelle admissible.
- [ ] **SEO-P1-02 — Maillage interne.** Appliquer la matrice hub/services/articles, enrichir le footer et éviter les pages orphelines avec des ancres descriptives.
- [ ] **SEO-P1-03 — Breadcrumbs.** Ajouter un fil d'Ariane visible et son `BreadcrumbList` cohérent sur les pages concernées.
- [ ] **SEO-P1-04 — À propos.** Créer `/a-propos` avec identité DANEMO SRL, équipe, histoire, photos et informations légales vérifiées.
- [ ] **SEO-P1-05 — FAQ.** Créer `/faq` pour les utilisateurs, le contenu indexable et le maillage (base présente : questions sur l'accueil), sans promesse de FAQ rich results Google, arrêtés en mai 2026.
- [ ] **SEO-P1-06 — Pages légales.** Préparer mentions légales, confidentialité, cookies et conditions générales, puis faire valider juridiquement les textes avant publication.
- [ ] **SEO-P1-07 — Blog.** Réconcilier les 4 articles statiques avec les 2 entrées de `/blog` et les 2 archives ; planifier les 13 sujets et décider la publication CMS/Puck sur des URL stables indexables.
- [ ] **SEO-P1-08 — Images.** Auditer `images.unoptimized`, les poids et dimensions, formats WebP/AVIF, chargement LCP/différé et alt ; privilégier les photographies originales (base présente : quelques WebP et alt).
- [ ] **SEO-P1-09 — Core Web Vitals.** Mesurer LCP, INP et CLS mobile sur les pages stratégiques avec données terrain et Lighthouse en complément, sans garantie de classement.
- [ ] **SEO-P1-10 — Open Graph.** Décliner titres, descriptions et images sociales par page et article, avec Twitter lorsque pertinent (base présente : configuration globale).
- [ ] **SEO-P1-11 — 404.** Prévoir une page DANEMO utile renvoyant réellement HTTP 404, avec accès aux services, au suivi et au contact.
- [ ] **SEO-P1-12 — Conversion organique.** Clarifier CTA devis/contact, téléphone, WhatsApp si confirmé, formulaires et attribution des leads dans le respect du consentement applicable.
- [ ] **SEO-P1-13 — SEO local hors code.** Compléter les profils validés, photos réelles, horaires, avis authentiques et procédure de réponse ; maintenir le NAP sans créer de doorway pages.

## P2 — SEO industrialisation et visibilité IA

- [ ] **SEO-P2-01 — CI SEO.** Planifier les contrôles metadata, canonicals, liens, sitemap, JSON-LD, alt, pages orphelines, redirections et OG ; aucun test à implémenter dans cette tâche documentaire.
- [ ] **SEO-P2-02 — Suivi 30/60/90 jours.** Comparer à la baseline indexation, trafic, requêtes brand/non-brand, leads, GBP et CWV ; documenter les limites de mesure.
- [ ] **SEO-P2-03 — Internationalisation.** Préparer URL localisées, lang, hreflang fr/en, canonicals propres et sitemap uniquement lorsque de vraies traductions équivalentes existent (base présente : fondation produit FR/EN).
- [ ] **SEO-P2-04 — Visibilité Search + IA générative.** Renforcer contenu original, vérifiable et crawlable ; suivre le rapport Generative AI de Search Console s'il est disponible pour DANEMO, sans hacks GEO/AEO ni facteur de ranking attribué à `llms.txt`.
- [ ] **SEO-P2-05 — Régressions.** Organiser la surveillance des erreurs d'indexation, liens cassés, CWV, changements de canonical, domaines et contenus après déploiement.
- [ ] **SEO-P2-06 — Décisions SEO.** Maintenir dans `docs/SEO.md` le registre des arbitrages, responsables, sources, dates et preuves de recette ; réexaminer la cannibalisation à partir des données.

## Premier lot d'implémentation SEO P0

**Documentation uniquement dans cette tâche : ne pas modifier le code ni appliquer ces changements à Vercel maintenant.** Les quatre corrections suivantes passent avant les optimisations secondaires lors de la prochaine phase. Elles regroupent les lots SEO-P0 existants et ne sont pas comptées une seconde fois.

1. **P0.1 — Canonicalisation www.danemo.be → danemo.be.** Domaine officiel validé : `https://danemo.be`. Corriger metadataBase, sitemap, robots/URL sitemap, canonicals, OG/Twitter si URL explicite, futurs JSON-LD, liens absolus et configuration Vercel. Après autorisation, remplacer la redirection actuelle inverse par www → sans www. `danemo.app` doit rediriger vers l'apex si aucune fonction produit distincte n'est retenue ; previews non concurrentes.
2. **P0.2 — Surface d'entrepôt.** 500 m² est incorrect ; cinq occurrences recensées dans l'accueil et les traductions. La fourchette interne d'environ 750–900 m² n'est pas un chiffre publiable. Préférer « nos entrepôts au Cameroun », sans remplacement automatique par 750 ou 900. Tâche résiduelle : **Obtenir la surface exacte officiellement publiable.**
3. **P0.3 — Assurance à 3 %.** Retirer la mention incorrecte de l'article, sans attendre la clôture juridique et sans la remplacer par 20 %. Le mécanisme existe ; signification du 20 %, assiette, couverture, exclusions, franchise, plafond, indemnisation, responsabilités et formulations restent à valider avec les avocats.
4. **P0.4 — Hub et pages services.** Restructurer `/services` en hub vers les pages dédiées du §4 de `SEO.md`. Une seule page maritime : `/services/fret-maritime` ; **ne pas créer `/services/transport-maritime`**. Conserver `/tracking`, les parcours métier et les anciens bookmarks à ancres.

Engagement commercial transversal validé : **« Réponse sous 48 h ouvrées. »** Harmoniser metadata, CTA et pages service pertinentes. Toute ancienne promesse publique de 24 h découverte sera une anomalie P0 ; aucune promesse de ce type n'a été identifiée dans les sources publiques textuelles inspectées de cette branche, hors contenu CMS non audité.

Décisions PO résolues : domaine sans www, suivi `/tracking`, service maritime unique, réponse commerciale 48 h ouvrées, stockage, négoce, existence de l'assurance, deux entrepôts au Cameroun, 4 départs/mois, environ 3 semaines maritime et fret à partir de 600 €/m³. Ne plus les présenter comme bloquantes ; les tâches de code restent ouvertes.

Restent à préciser : modalités juridiques d'assurance (y compris signification du 20 %), surface exacte/adresses/horaires/accès-retrait des entrepôts, tarif aérien au kg et modalités après internalisation, frais de magasinage, noms et autorisations de références ambassades/ONG/associations. Le traitement de `danemo.app` dépend encore d'une éventuelle fonction produit distincte.

Audit Vercel : projet lié confirmé `danemo-be`, production branch `main`, production Ready du 01/10/2026 ; apex → www en 301, www et .app en 200. Bulk redirects non consultables avec le forfait courant. L'audit a aussi révélé un effet de bord de `vercel httpstat` : génération automatique d'un jeton de contournement de protection de projet, sans secret affiché ; aucun domaine, redirect ou déploiement modifié. Détails et limites dans [SEO.md](SEO.md).

Workflow futur : code sur `daniel-dev-roadmap` → lint/build → **preview uniquement** → inspection/recette/logs → **validation humaine explicite** → production/promotion seulement sur instruction → vérification domaines, redirections, robots, sitemap et principales pages. Aucune promotion automatique ; attention aux commandes HTTP Vercel susceptibles de générer un jeton.
