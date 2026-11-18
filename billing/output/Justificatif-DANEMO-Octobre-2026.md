# Prestations facturées en octobre 2026

Documents préparés le 20/10/2026 pour DANEMO SRL : **250,00 €**, soit **10 h à 25,00 €/h**, taxe à 0 % reprise du modèle fourni. Échéance et validité du devis : 31/10/2026, suivant la convention de fin de mois du générateur existant.

Le demandeur a confirmé l’inclusion des développements de septembre dans la facturation d’octobre, avec mention de leur période de réalisation. La période couverte par les prestations sélectionnées est le **02/09/2026–06/10/2026**. Il s’agit d’une ventilation commerciale de 10 heures ; Git ne permet pas de mesurer le temps passé.

Le devis est un récapitulatif établi après réalisation. Aucun accord client ni paiement n’a été enregistré par cette génération. Les identifiants `DEVIS-2026-10` et `FACTURE-2026-10` suivent la convention du générateur mensuel du dépôt.

## Détail et preuves

| Poste | Durée facturée | Prix unitaire | Montant | Réalisation |
| --- | ---: | ---: | ---: | --- |
| Documents et exports logistiques | 2 h | 25,00 €/h | 50,00 € | Septembre 2026 |
| Refonte backend, gestion métier et sécurité | 4 h | 25,00 €/h | 100,00 € | Septembre et octobre 2026 |
| UX/UI et parcours opérateur | 2 h | 25,00 €/h | 50,00 € | Septembre 2026 |
| SEO : audit, stratégie et feuille de route | 2 h | 25,00 €/h | 50,00 € | Octobre 2026 |
| **Total** | **10 h** | | **250,00 €** | |

### Documents et exports logistiques

- `f5665eb`, 10/09/2026 : amélioration des documents de facturation client.
- `11203cf`, 10/09/2026 : réutilisation d’une facture existante lors du téléchargement, pour éviter les doublons.
- `93fa66c`, 12/09/2026 : enrichissement des exports Word/Excel des conteneurs avec les coordonnées, commandes et colis.
- `5b40494`, 12/09/2026 : libellé des détails du colis dans les exports.

### Backend

- `bdbda76`, 02/09/2026 : onglets et API de gestion du personnel.
- `be411d7`, 03/09/2026 : durcissement Supabase, accès aux données et RLS.
- `ffc2e8c`, 03/09/2026 : journalisation des actions métier.
- `3e6a630`, 07/09/2026 : autorisation du personnel actif, rôles et réinitialisation des accès.
- `7d74d6c`, 21/09/2026 : affectation des paiements aux commandes.
- `3a62f56`, 01/10/2026 : mise à jour des dépendances de production pour la sécurité.

### UX/UI

- `c333b25`, 11/09/2026 : ordre des accès dans la navigation mobile opérateur.
- `3862df8`, 13/09/2026 : tableau de bord des actions opérateur.
- `b7b230c`, 13/09/2026 : recherche globale et parcours de réception.
- `cb0ba30`, 13/09/2026 : simplification de la préinscription publique.
- `908cb17`, 16/09/2026 : identification automatique de commande après scan caméra.

### SEO

- `6430b46`, 06/10/2026 : création de `docs/SEO.md`, audit documentaire et technique, architecture cible, décisions produit et stratégie d’acquisition.
- `7afd17d`, 06/10/2026 : priorisation des lots SEO et du premier lot P0 dans `docs/ROADMAP.md`.

Ces deux commits sont documentaires. Les corrections SEO prévues dans la roadmap, la création de nouvelles pages services, les canonicals, les données structurées et la configuration de Search Console ne sont pas présentées comme des développements livrés dans les documents.

## Branches vérifiées

Les têtes distantes GitHub ont été lues le 20/10/2026 et concordent avec les références locales. L’historique a été examiné sur les branches locales et distantes, sans double comptage des commits partagés.

- `origin/main` : `3a62f56` ; contient notamment le simulateur `fd45b31`.
- `origin/steve-dev` : `9c2a7a4` ; contient notamment le simulateur `fd45b31`.
- `origin/steve-dev-prod-backend` : `d13cedc` ; contient les travaux backend antérieurs à cette tête du 12/09.
- `origin/daniel-dev-roadmap` : `ba3dc38` ; contient les développements opérateur et les documents SEO d’octobre.

Les autres branches distantes ont également été incluses dans la lecture de l’historique. Aucun développement fonctionnel front, backend ou UX/UI supplémentaire n’a été identifié dans leurs commits d’octobre. Les commits de maintenance de l’outil Cline et d’incrément de version n’ajoutent aucun poste facturé.

## Modèle et régénération

Présentation du modèle par défaut Invoice Generator, reproduite depuis `public/Invoice-template.pdf` : format Letter, Helvetica, en-tête sombre, résumé à droite, coordonnées, virement et termes. Le logo est extrait directement de l’image intégrée au PDF source, avec son masque de transparence, et conservé dans `billing/template-logo.png`. Les coordonnées de l’émetteur, du destinataire et du compte bancaire sont reprises du même PDF. Les prestations, les dates et les identifiants sont actualisés.

Données éditables : `billing/devis/2026-10.json`. Génération locale, sans transmission de coordonnées à un service tiers :

```powershell
node billing/render-october.mjs
```

Le dossier `billing/` est déjà exclu de Git par le dépôt.
