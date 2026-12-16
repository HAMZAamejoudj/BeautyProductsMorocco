# Owner Verification Required

Before switching `NEXT_PUBLIC_ALLOW_INDEXING=true` and deploying to production, please verify and provide:

1. **Missing Authentic Studio Photography (2 Products):**
   - `Moroccan Saffron Threads` (`/products/moroccan-saffron`) — currently displaying an honest specification placeholder.
   - `Argan Oil Lip Balm` (`/products/argan-oil-lip-balm`) — currently displaying an honest specification placeholder.
2. **SMTP Email Credentials:**
   - Configure `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, and `QUOTE_RECIPIENT_EMAIL` in `.env.local` / hosting environment to enable automated server-side delivery from `/api/quote`. (Without SMTP credentials, `/api/quote` honestly returns `503` and offers pre-filled WhatsApp / `mailto:` dispatch.)
3. **Batch Certificates & Specifications:**
   - Confirm exact *Boswellia* species (`carterii` vs `sacra`) for Frankincense Essential Oil.
   - Confirm exact wax/butter INCI formula for Argan Oil Lip Balm.
   - Confirm whether ISO 3632 lab reports are available for Moroccan Saffron Threads.
4. **Cross-Domain Consolidation Decision:**
   - Review `docs/seo/CROSS-DOMAIN-OVERLAP-AUDIT.md` and `docs/seo/DOORWAY-RISK-REMEDIATION.md` before enabling search engine indexing.
