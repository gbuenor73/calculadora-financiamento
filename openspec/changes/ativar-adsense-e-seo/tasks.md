## 1. Migrate routing and clean up GitHub Pages legacy

- [x] 1.1 Update `src/main.tsx` — replace `HashRouter` with `BrowserRouter`
- [x] 1.2 Update `vite.config.ts` — remove `base: './'`
- [x] 1.3 Update `index.html` — fix canonical URL, og:url, and structured data URL to `https://www.lucidusapp.com.br/`
- [x] 1.4 Update `package.json` — remove `homepage`, `predeploy`, `deploy` scripts, and `gh-pages` devDependency
- [x] 1.5 Create `vercel.json` at project root with SPA rewrites

## 2. Activate Google AdSense

- [x] 2.1 Update `AdBanner.tsx` — uncomment the `<ins>` tag and add `useEffect` with `adsbygoogle.push({})`
- [x] 2.2 Update `AdBanner.tsx` — add cookie consent gating (only render AdSense tag if consent accepted)
- [x] 2.3 Update `App.tsx` — pass real `slot` and `client` props to all 3 AdBanner instances

## 3. Verify

- [x] 3.1 Run `npm run build` to ensure no compilation errors
- [ ] 3.2 Test routes locally: `npm run dev` then visit `localhost:5173/guia-financiamento`, `/guia-amortizacao`, `/privacidade`
- [ ] 3.3 Push to GitHub and confirm Vercel deploy succeeds with new URLs

