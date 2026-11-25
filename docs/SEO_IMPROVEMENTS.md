# DANEMO — Script propre des améliorations SEO en cours

> Mise à jour : 25/11/2026. Source : historique Git (`6430b46`, `7afd17d`) et état du dépôt.  
> Référence détaillée : [docs/SEO.md](SEO.md) · Suivi lots : [docs/ROADMAP.md](ROADMAP.md).

## 1. Ce qui a déjà été fait (réalisé)

Travaux **documentaires uniquement** — aucun changement de code SEO appliqué pour l’instant.

| Commit | Date | Livrable |
| --- | --- | --- |
| `6430b46` | 06/10/2026 | `docs/SEO.md` : audit technique et documentaire, architecture URL cible, décisions PO, matrices metadata/sitemap/JSON-LD/maillage, plan P0/P1/P2, recette. |
| `7afd17d` | 06/10/2026 | `docs/ROADMAP.md` : 31 lots SEO (12 P0, 13 P1, 6 P2) + premier lot P0.1–P0.4. |

Prestation facturée associée : « SEO : audit, stratégie et feuille de route » (2 h, octobre 2026).

## 2. Bases déjà présentes dans le code (constats)

- Next.js App Router, `html lang="fr"`.
- `metadataBase = https://www.danemo.be` + title template + OG/Twitter globaux (`app/layout.tsx`).
- `robots.ts` : autorise `/`, bloque `/admin` et `/api`, sitemap déclaré.
- `sitemap.ts` : 11 URL manuelles, `lastModified: new Date()` pour toutes.
- Un H1 par page publique principale ; contenu textuel côté serveur.
- Titles/descriptions spécifiques pour services, tarifs, blog, archives, articles ; layouts serveur pour contact et tracking.
- Blog : 4 articles statiques + archive ; 2 cartes sur `/blog`, 2 sur `/blog/anciens`.

## 3. Ce qui reste à faire (tous les lots sont ouverts)

### P0 — Bloquant / premier lot

1. **P0.1 Domaine canonique** — passer à `https://danemo.be` (sans www) : metadataBase, sitemap, robots, canonicals, OG/Twitter, liens absolus, config Vercel ; redirection www → apex.
2. **P0.2 Surface d’entrepôt** — retirer les 5 occurrences « 500 m² » (accueil + traductions FR/EN) ; utiliser « nos entrepôts au Cameroun » sans publier de chiffre non validé. Tâche résiduelle : obtenir la surface officiellement publiable.
3. **P0.3 Assurance 3 %** — retirer la mention incorrecte dans `app/blog/envoi-conteneur-erreurs/page.tsx:156` ; ne pas la remplacer par 20 %.
4. **P0.4 Hub et pages services** — restructurer `/services` en hub vers pages dédiées (§4 SEO.md) ; une seule page maritime `/services/fret-maritime` ; **ne pas créer `/services/transport-maritime`** ; conserver `/tracking` et les bookmarks à ancres.
5. **P0.5 Suivi public** — conserver `/tracking`, compléter metadata/canonical, préserver références, QR, notifications.
6. **P0.6 Metadata** — appliquer la matrice §8 à toutes les pages ; harmoniser « Réponse sous 48 h ouvrées. »
7. **P0.7 Sitemap/indexation** — URL canoniques indexables uniquement, vraies dates significatives, vérifier robots/noindex/auth.
8. **P0.8 Validation factuelle** — appliquer les faits PO validés (4 départs/mois, ~3 semaines, à partir de 600 €/m³, stockage, négoce, 2 entrepôts, 48 h ouvrées) ; corriger 500 m².
9. **P0.9 Retrait assurance 3 %** — (voir P0.3).
10. **P0.10 Search Console** — vérifier accès propriété, baseline avant implémentation, soumettre sitemap après déploiement.
11. **P0.11 Google Business Profiles** — confirmer éligibilité, propriété, NAP pour Bruxelles, Douala, Yaoundé.
12. **P0.12 Previews/staging** — protection et non-indexation vérifiées.

### P1 — Contenu, local, performance

- Données structurées (Organization, WebSite, LocalBusiness, Service, Article/BlogPosting).
- Maillage interne (hub/services/articles, footer, ancres descriptives).
- Breadcrumbs visibles + `BreadcrumbList`.
- Créer `/a-propos`, `/faq`, 4 pages légales (validation juridique).
- Réconcilier les 4 articles statiques avec `/blog` et `/blog/anciens` ; planifier les 13 sujets ; décider publication CMS/Puck.
- Images : audit `images.unoptimized`, poids/dimensions, WebP/AVIF, LCP/différé, alt.
- Core Web Vitals mobile (LCP, INP, CLS) avec données terrain + Lighthouse.
- Open Graph par page/article (images OG dédiées).
- Page 404 DANEMO réelle.
- Conversion organique (CTA devis/contact/tél/WhatsApp, attribution consentie).
- SEO local hors code (profils, photos, horaires, avis authentiques).

### P2 — Industrialisation et visibilité IA

- CI SEO (metadata, canonicals, liens, sitemap, JSON-LD, alt, orphelines, redirections, OG).
- Suivi 30/60/90 jours vs baseline.
- Internationalisation (URL localisées, lang, hreflang fr/en, canonicals propres) quand vraies traductions existent.
- Visibilité Search + IA générative (contenu original vérifiable ; rapport Generative AI SC si disponible ; pas de hacks GEO/AEO ni facteur ranking pour `llms.txt`).
- Surveillance des régressions (indexation, liens, CWV, canonicals, domaines, contenus).
- Registre des décisions SEO maintenu dans `docs/SEO.md`.

## 4. Occurrences exactes à corriger (P0.1–P0.3)

| Fichier | Ligne(s) | Action |
| --- | --- | --- |
| `app/layout.tsx` | 14 | `metadataBase` www → sans www. |
| `app/sitemap.ts` | 3 | `BASE_URL` www → sans www. |
| `app/robots.ts` | 10 | URL sitemap www → sans www. |
| `lib/qr-print-utils.ts` | 155 | Domaine imprimé www → harmoniser sans casser les QR existants. |
| `lib/invoice-utils.ts` | 1243 | Champ website www → harmoniser. |
| `app/page.tsx` | 88, 222, 253 | Retirer « 500 m² » / « Un entrepôt de 500 m² ». |
| `lib/translations.ts` | 354, 786 | Retirer « 500 m² » (FR/EN). |
| `app/blog/envoi-conteneur-erreurs/page.tsx` | 156 | Retirer assurance « à partir de 3 % » ; ne pas remplacer par 20 %. |

## 5. Vérification avant production (rappel)

- Lint + build locaux : `npm run lint`, `npm run build`.
- Preview uniquement (`vercel deploy`), puis inspection/recette/logs.
- Validation humaine explicite avant toute promotion en production.
- Ne jamais utiliser les aliases/previews comme URL canonique.

## 6. État actuel

**Aucune implémentation SEO appliquée.** Le travail SEO à ce jour est un audit/stratégie documentés. Tous les lots ci-dessus sont ouverts et non cochés.
