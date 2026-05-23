## Why

The site `lucidusapp.com.br` is deployed on Vercel but still configured for GitHub Pages (HashRouter, URLs canônicas erradas, dependência legada). Isso impede o Google de rastrear as páginas de conteúdo rico (guias, sobre, contato), bloqueia a aprovação do AdSense e mantém o componente de anúncios desativado.

## What Changes

- **BREAKING**: Trocar `HashRouter` por `BrowserRouter` — URLs limpas para SEO
- Atualizar `index.html`: canonical, og:url, structured data → `lucidusapp.com.br`
- Remover `base: './'` do Vite (não necessário na Vercel)
- Remover `gh-pages` e scripts de deploy legados do `package.json`
- Criar `vercel.json` com rewrites SPA (fallback para index.html)
- Ativar o componente AdBanner: descomentar `<ins>`, adicionar `adsbygoogle.push()`, passar props reais

## Capabilities

### New Capabilities
- `adsense-monetization`: Exibição de anúncios Google AdSense nas páginas da calculadora

### Modified Capabilities

No existing capability specs to modify.

## Impact

- `src/main.tsx`: HashRouter → BrowserRouter
- `vite.config.ts`: remover `base: './'`
- `index.html`: 3 URLs atualizadas
- `package.json`: homepage removido, scripts deploy removidos, gh-pages removido
- `src/components/ui/AdBanner.tsx`: ativar renderização real do AdSense
- `src/App.tsx`: passar slot/client para AdBanner
- Criar `vercel.json` na raiz
