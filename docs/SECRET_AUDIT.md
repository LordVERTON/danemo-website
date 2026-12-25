# Audit des secrets DANEMO

Audit local du 24/12/2026, sur la base de `749328f` (`main`).
Mise à jour du 25/12/2026 : rotation du mot de passe du compte historique existant.
L'audit et la prévention dans le dépôt sont réalisés. La clôture de la tâche P0
reste conditionnée à la vérification des anciens accès et à la décision sur la
purge de l'historique. Aucune valeur sensible n'est reproduite ici.

## Résultats

| Périmètre | Constat | Suite à donner |
| --- | --- | --- |
| Fichiers actuels suivis et nouveaux fichiers non ignorés | Aucune détection non résolue par le contrôle ciblé ajouté au dépôt. | Exécuter ce contrôle avant chaque livraison. |
| Historique disponible localement | 306 commits et 1 139 blobs examinés, avec les métadonnées des commits et les références locales disponibles. Deux mots de passe distincts codés en dur dans trois versions de `app/api/admin/seed-users/route.ts` : six occurrences au total. | Mot de passe du compte existant changé le 25/12/2026, ancien mot de passe refusé et sessions Supabase révoquées. Le second compte est absent du projet examiné. Autres environnements et décision sur la purge à confirmer. |
| Exemples historiques | Huit détections supplémentaires correspondent aux exemples documentaires : six dans `docs/TESTS_WORKFLOWS.md` et deux dans l'aide du script smoke. | Les exemples actuels utilisent des paramètres explicites entre chevrons. Les exemples historiques ne sont pas assimilés à des accès réels. |
| Variables locales | Les quatre fichiers `.env`, `.env.local`, `.env.development.local` et `.env.production.local` sont ignorés et non suivis. Une comparaison ponctuelle en mémoire des valeurs sensibles locales avec les blobs historiques n'a trouvé aucune correspondance exacte. | Vérifier séparément l'inventaire et l'état des accès auprès des fournisseurs ; ce contrôle local ne prouve pas leur révocation. |
| Clé PEM mentionnée dans la roadmap | Aucun fichier PEM/KEY/P12/PFX retrouvé dans l'espace de travail examiné, hors dépendances et sorties de build ; aucun chemin de ce type signalé dans les objets historiques accessibles. | Retrouver l'origine et l'usage de la clé précédemment signalée. Son absence locale ne prouve pas sa révocation ni l'absence de copies externes. |

Les trois blobs historiques contenant les anciens mots de passe sont
`9fde81c31f72`, `5f6ad319ab5b` et `707898a4ca74`.
Le code actuel de création des comptes utilise déjà
`DANEMO_DEMO_ADMIN_PASSWORD` et `DANEMO_DEMO_OPERATOR_PASSWORD` ; l'audit n'exécute
pas cette route. Le contrôle initial n'a tenté aucune connexion ; une vérification
ciblée de l'ancien mot de passe a ensuite été faite après la rotation autorisée.

## Vérification des comptes et des sessions

Le propriétaire a confirmé le 24/12/2026 que les anciens comptes n'avaient pas
été désactivés et que leurs mots de passe n'avaient pas été changés.
Une lecture de Supabase Auth et des collaborateurs du projet configuré pour
DANEMO a ensuite établi les points suivants, sans tentative de connexion avec
les anciens mots de passe :

- Le compte historique `admin@danemo.be` existe, n'est pas banni et possède un
  collaborateur actif. Son rôle actuel est **opérateur**, malgré son adresse.
  Sa dernière connexion enregistrée date du 25/11/2026.
- Le compte historique `operator@danemo.be` n'est pas présent dans la liste des
  utilisateurs Auth de ce projet.
- Trois autres comptes possèdent un rôle administrateur cohérent et un
  collaborateur actif.

Le propriétaire a choisi le 25/12/2026 de conserver le compte et de changer son
mot de passe. Cette opération est réalisée et vérifiée ci-dessous.

### Rotation autorisée du 25/12/2026

Le mot de passe de `admin@danemo.be` a été remplacé à **11:34 UTC** sur le projet
DANEMO `vuaytmaywwfpgttxoifx`. La lecture après modification confirme que le compte
reste actif et conserve son rôle opérateur, sans modification de la fiche
collaborateur ni des autres utilisateurs.

- Nouveau mot de passe généré aléatoirement, sauvegardé avant modification sous
  forme chiffrée Windows DPAPI, dans un dossier ignoré `.security-local/` dont
  les permissions sont limitées à l'utilisateur Windows propriétaire.
- Récupération du fichier chiffré vérifiée avant modification distante.
- Connexion Supabase avec le nouveau mot de passe réussie pour l'identifiant
  utilisateur attendu.
- Une valeur historique distincte associée à ce compte testée après rotation :
  refus `invalid_credentials`. Aucune connexion au second compte absent tentée.
- Déconnexion Supabase globale confirmée ; le jeton de rafraîchissement de la
  session de vérification est ensuite refusé, ce qui vérifie sa révocation.
- Justificatif sans secret dans `rotation-receipt.json` et instructions locales
  dans `RECUPERATION.md`, à côté du fichier chiffré sous `.security-local/`.

Le mot de passe n'est enregistré ni dans les messages, ni dans les fichiers
versionnés, ni dans les arguments de commande. Le fichier chiffré doit être
ouvert sous le même compte Windows, sur cette machine. La révocation Supabase
ne doit pas être présentée comme une invalidation immédiate des JWT d'accès
déjà émis ou des cookies NextAuth indépendants. La révocation par utilisateur
des cookies NextAuth reste à traiter ; aucun déploiement n'a été exécuté.

L'examen de la révocation a aussi révélé que `lib/auth-middleware.ts`, utilisé
notamment par les API de contenu et médias, n'examinait que le rôle du JWT.
La correction lui fait vérifier le rôle courant et l'activation dans
`getActiveStaffUser`, comme les autres API métier. Une ancienne session ne suffit
donc plus à passer ce contrôle après désactivation ou changement de rôle. Les
erreurs de vérification refusent l'accès sans journaliser le détail fournisseur.

Sept tests isolés exercent le véritable middleware : session absente/invalide,
autorisation révoquée malgré un cookie valide, rôle rétrogradé, refus du handler,
accès actif autorisé et indisponibilité de la vérification. Ils se lancent avec
`npm.cmd run test:auth` et n'accèdent à aucun service distant.
**Cette correction doit être déployée pour protéger les sessions de l'application
en ligne.** Une suspension Supabase seule ne doit pas être présentée comme une
invalidation immédiate de tous les cookies NextAuth déjà émis.

## Validation locale réalisée

- `npm.cmd run test:secrets` : sept tests réussis.
- `npm.cmd run test:auth` : sept tests réussis.
- ESLint sur les scripts concernés et le middleware modifié : réussi.
- `tsc --noEmit --incremental false` : réussi.
- `npm.cmd run build` : réussi, 62 pages générées.
- `npm.cmd run audit:secrets` : aucune détection dans les fichiers actuels.
- Audit historique : 14 détections conservées et classifiées ci-dessus, code `1`
  attendu ; aucune purge exécutée.
- Syntaxe YAML du workflow et `git diff --check` : valides.

## Contrôle reproductible

Node.js et Git suffisent ; aucun service externe, fichier `.env` ou paquet npm
n'est chargé par le contrôle.

```powershell
npm.cmd run audit:secrets
npm.cmd run audit:secrets:history
npm.cmd run test:secrets
```

Sous un shell qui autorise la commande `npm`, le suffixe `.cmd` est facultatif.
Pour un rapport structuré sans valeurs :

```powershell
node scripts/audit-secrets.mjs --history --json
```

Codes de sortie : `0` pour aucune détection, `1` pour des détections à examiner,
`2` pour un échec technique rendant le contrôle incomplet. **Le contrôle de
l'historique doit actuellement sortir avec le code `1` et 14 détections** : six
occurrences de mots de passe et huit exemples. Aucune exception globale ne masque
ces occurrences.

Le contrôle examine les fichiers actuels suivis et nouveaux non ignorés. Avec
`--history`, il examine les blobs textuels et les messages de commits/tags
accessibles depuis toutes les références disponibles localement. Les fichiers
sensibles ignorés sont inventoriés sans lire leurs valeurs. Les détections ne
contiennent que le chemin, la ligne, le type et l'identifiant de l'objet Git.

Les règles couvrent les clés privées PEM, plusieurs formats de jetons fournisseurs,
les JWT Supabase privilégiés, les URL de connexion avec mot de passe et les
affectations littérales entre guillemets portant un nom de secret. Les fichiers
d'environnement et les conteneurs de clés suivis sont également signalés.
Les clés publiques Supabase `anon` ne sont pas des clés `service_role`.

Ce contrôle ciblé ne prouve pas l'absence de tout secret : secrets obfusqués,
affectations non reconnues, données binaires, objets inaccessibles/reflogs, autres
clones, refs distantes non récupérées, caches, artefacts et état des fournisseurs
restent hors garantie. Une erreur de lecture ou un dépassement de capacité échoue
avec le code `2`, sans conclure que le dépôt est sain.

## Prévention livrée

Les extensions de clés privées et le répertoire temporaire `.security-local/`
sont ignorés. Cela ne remplace pas le contrôle : un ajout Git forcé d'un fichier
sensible reste détecté, y compris tout fichier du répertoire `.security-local/`.
Aucun fichier local de configuration n'a été modifié.

Le workflow `.github/workflows/secret-audit.yml` exécute les tests du détecteur
et le contrôle des fichiers actuels sur `push` et `pull_request`. Il utilise des
droits de lecture, ne conserve pas les identifiants Git et n'installe aucune
dépendance de l'application. L'action checkout est figée sur le commit de la
[version v7.0.1](https://github.com/actions/checkout/releases/tag/v7.0.1).
Le workflow sera actif après publication de ces changements ; son exécution
distante et l'obligation de réussite dans les règles de branche restent à vérifier.
Il ne contrôle pas les commits intermédiaires d'une contribution : l'audit
historique reste nécessaire et conserve volontairement les alertes existantes.

## Plan de clôture à valider

1. Confirmer les éventuels autres environnements où les anciens comptes de
   démonstration ont été créés. Sur le projet DANEMO examiné, le compte existant
   est conservé avec nouveau mot de passe vérifié et sessions Supabase révoquées
   le 25/12/2026 ; le second compte est absent. Finaliser la révocation des
   cookies NextAuth indépendants, sans conserver d'ancienne ou de nouvelle valeur
   dans les tickets, messages ou rapports. Ne pas supprimer un compte métier actif
   en supposant qu'il s'agit d'un compte de démonstration.
2. Identifier l'émetteur et l'usage de l'ancienne clé PEM. Si elle a été exposée,
   remplacer/révoquer l'accès correspondant auprès de l'émetteur et supprimer les
   copies devenues inutiles après validation. Compléter l'inventaire des accès
   Supabase, messagerie, médias et autres intégrations utilisés par l'application,
   avec responsable, environnement et preuve de rotation lorsque nécessaire.
3. Après révocation, décider si une purge reste nécessaire. La procédure
   [officielle GitHub](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
   recommande de révoquer les secrets avant toute réécriture et décrit les
   conséquences sur les clones, branches et pull requests.
4. Si la purge est validée, figer les contributions, inventorier les références
   distantes et préparer une copie isolée à accès restreint. Remplacer les deux
   valeurs historiques avec `git-filter-repo`, y compris dans les messages si
   nécessaire, plutôt que supprimer entièrement la route fonctionnelle actuelle.
   Les règles de remplacement contenant les anciennes valeurs restent hors Git.
   Auditer la copie, vérifier les branches/tags et présenter le résultat avant
   publication forcée. Coordonner ensuite nouveaux clones, forks et caches GitHub.
5. Consigner la preuve de révocation, le traitement de la clé PEM et la décision
   sur la purge avec date, environnement et responsable. Si la purge est retenue,
   vérifier sa réalisation sur les références publiées et nettoyer les copies
   temporaires à accès restreint. Cocher la tâche P0 uniquement après ces étapes.

La rotation distante du compte existant et sa déconnexion Supabase globale ont
été effectuées après le choix du propriétaire. Aucune suppression de clé,
réécriture Git ou publication forcée n'a été effectuée.
