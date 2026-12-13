# Google Search Console & Indexing Setup Guide — SRYN Media

**Website:** https://www.sryn.online/  
**Company:** SRYN MANAGEMENT PVT LTD (SRYN Media)  
**Status:** **OWNER ACTION REQUIRED** — Do not assume the website is indexed until verified inside Google Search Console.

---

## Step 1: Deploy Latest Code Before Submitting
Ensure the updated repository (containing `https://www.sryn.online/` canonicals, `robots.txt`, `sitemap.xml`, `404.html`, and updated `vercel.json`) is live on `https://www.sryn.online/` first.

Verify these two URLs open cleanly in your browser after deployment:
- `https://www.sryn.online/robots.txt` (should reference `Sitemap: https://www.sryn.online/sitemap.xml`)
- `https://www.sryn.online/sitemap.xml` (all `<loc>` entries should begin with `https://www.sryn.online/`)

---

## Step 2: Create & Verify a Domain Property (Recommended)
1. Go to [Google Search Console](https://search.google.com/search-console/) and sign in with the official Google account owned by SRYN MANAGEMENT PVT LTD.
2. Click **Add property**.
3. Choose **Domain** (left card) and enter:
   ```text
   sryn.online
   ```
   *(A Domain property tracks `www`, non-`www`, `http`, and `https` together.)*
4. Copy the **TXT verification record** provided by Google (e.g., `google-site-verification=...`).
5. Log in to your domain DNS provider (where `sryn.online` DNS records are hosted — e.g., GoDaddy, Hostinger, Cloudflare, or Vercel DNS):
   - Add a **TXT** record for host `@` (root) with the exact Google verification value.
   - Wait 5–30 minutes for DNS propagation, then click **Verify** in Search Console.

---

## Step 3: Submit Your XML Sitemap
1. Inside your verified `sryn.online` property, open **Indexing → Sitemaps** in the left sidebar.
2. Under **Add a new sitemap**, enter:
   ```text
   https://www.sryn.online/sitemap.xml
   ```
3. Click **Submit**.
4. Confirm status changes to **Success** and **Discovered pages: 10** (Homepage, About, Contact, 5 Service pages, Privacy Policy, Terms).

---

## Step 4: Inspect Key URLs & Request Indexing
Use the top **URL Inspection** bar for your highest-priority URLs:
1. `https://www.sryn.online/`
2. `https://www.sryn.online/services/social-media-management`
3. `https://www.sryn.online/services/paid-ads-management`
4. `https://www.sryn.online/services/seo-service`
5. `https://www.sryn.online/services/website-development`
6. `https://www.sryn.online/services/business-setup-with-ai`
7. `https://www.sryn.online/about`
8. `https://www.sryn.online/contact`

For each URL:
- Click **Test Live URL** to confirm Googlebot sees **URL is available to Google**, valid mobile rendering, and canonical `https://www.sryn.online/...`.
- Click **Request Indexing** (note: Google enforces a daily quota on manual requests; submitting the sitemap already queues all pages automatically).

---

## Step 5: Verify Structured Data & Rich/Search Eligibility
1. Visit [Google Rich Results Test](https://search.google.com/test/rich-results) and [Schema Markup Validator](https://validator.schema.org/).
2. Test:
   - `https://www.sryn.online/` → verify `Organization`, `ProfessionalService`, and `WebSite` parse with 0 errors.
   - `https://www.sryn.online/services/social-media-management` → verify `BreadcrumbList` and `Service` parse with 0 errors.

---

## Step 6: Performance & Coverage Monitoring (Monthly Routine)
- **Performance → Search results:** Monitor impressions, clicks, CTR, and average positions for Agra & India queries (e.g., *digital marketing agency in Agra*, *social media management Agra*, *website development Agra*, *SEO services Agra*).
- **Indexing → Pages:** Check which URLs are indexed vs. excluded.
- **Experience → Core Web Vitals:** Monitor real-user LCP, INP, and CLS once sufficient traffic accumulates.

---

## Step 7: Common Indexing Issues & How to Troubleshoot

| Search Console Status | Likely Cause | Action |
|---|---|---|
| **Alternate page with proper canonical tag** | `https://sryn.online/` (non-www) or query URLs like `?intent=free-consultation` | Expected & healthy — confirms Google respects `https://www.sryn.online/` canonicals. |
| **Discovered – currently not indexed** | New domain with few external links yet | Ensure sitemap is submitted, build genuine Google Business Profile & social/directory links (`OFF_PAGE_SEO_PLAN.md`), and avoid thin duplicate pages. |
| **Soft 404** | Unknown URL returning HTTP 200 | Already fixed in updated `vercel.json` + `public/404.html`; redeploy and click **Validate Fix**. |
| **Page with redirect** | `https://sryn.online/` or `/terms-and-conditions` redirecting to preferred URL | Expected — do not include redirected URLs in `sitemap.xml` (already excluded). |
| **Blocked by robots.txt** | Accidental `Disallow` rule | Check `https://www.sryn.online/robots.txt` shows `Allow: /`. |
