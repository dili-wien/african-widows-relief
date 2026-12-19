# African Widows Relief Foundation (AWRF) Website

Official website for **African Widows Relief Foundation (AWRF)** — founded in 2010 and registered with the Corporate Affairs Commission (`CAC/IT/NO.130862`) on 20th June, 2019.

- **Live Domain:** https://africanwidowsrelief.org
- **Email:** contact@africanwidowsrelief.org
- **Phone / WhatsApp:** +234 808 146 7724

## Project Structure

```text
african-widows-relief/
├── index.html          # Main website (responsive single-page experience)
├── styles.css          # Warm editorial design system & responsive layouts
├── script.js           # Dynamic 2026 events calendar, copy bank details, pledge builder
├── CNAME               # Custom domain for GitHub Pages (africanwidowsrelief.org)
├── .nojekyll           # Disables Jekyll processing on GitHub Pages
├── robots.txt          # Search engine crawling instructions
├── sitemap.xml         # Search engine sitemap
└── assets/
    ├── favicon.svg
    └── official-flyer.jpg
```

## Adding Photos & Videos (For Peace)

Place real foundation photos and short videos inside the `assets/` folder (for example, `assets/outreach-2026.jpg`, `assets/widows-day.jpg`). For fast loading on mobile networks, compress landscape photos under ~500 KB and use descriptive `alt` text when adding them to the **Media & Stories** section in `index.html`.

## Deploying to GitHub Pages

1. Push this folder to a GitHub repository (`main` branch).
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch** → Branch: `main` / Folder: `/ (root)` → **Save**.
4. Confirm **Custom domain** displays `africanwidowsrelief.org` (read from `CNAME`).
5. At your domain registrar DNS settings, add:
   - Four **A records** for `@` pointing to:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - One **CNAME record** for `www` pointing to `<your-github-username>.github.io`
6. After DNS propagates, turn on **Enforce HTTPS** in GitHub Pages settings.
