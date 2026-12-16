# Doorway Risk Remediation Plan

## 1. Google Search Central Policy Alignment
Per Google Search Central's Spam Policies (`doorway-abuse`, `scaled-content-abuse`, `creating-helpful-content`), operating multiple near-identical domains targeting the same commercial queries without distinct independent value poses a doorway-abuse risk.

## 2. Safeguards Implemented on BeautyProductsMorocco.com
1. **Staging Index Protection:** `NEXT_PUBLIC_ALLOW_INDEXING=false` by default in `.env.example`, setting `noindex, nofollow` and `Disallow: /` in `robots.ts` until owner review.
2. **Transparent Ownership:** Explicitly states affiliation with **Moroccan Organica** and verified Marrakesh/Agadir addresses rather than inventing separate shell identities.
3. **Catalog Differentiation:** Removed `aker-fassi-clay-pot` (Matliya) and expanded to 16 distinct product families including Moroccan Saffron, Moroccan Olive Oil, Argan Oil Lip Balm, Frankincense Essential Oil, and Black Seed Oil.
4. **No Artificial Link Network:** Zero sitewide footer/sidebar cross-domain link schemes.

## 3. Recommended Owner Consolidation Actions
- Consolidate redundant single-ingredient pairs (`pricklypearoilwholesale.com` + `pricklypearseedsoil.com`, and `arganoilinbulk.com` + `wholesalearganoil.com`).
- Decide on clear role separation between `beautyproductsmorocco.com`, `moroccanbeautywholesale.com`, `moroccanproductsonline.com`, and `moroccanorganicproducts.com` prior to enabling production indexing.
