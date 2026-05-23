## Why

O `.gitignore` não cobre `.agent/`, e arquivos públicos (`sitemap.xml`, `robots.txt`) ainda apontam para o domínio antigo `gbuenor73.github.io` com URLs de HashRouter (`#/...`) que não existem mais após a migração para BrowserRouter.

## What Changes

- Adicionar `.agent/` ao `.gitignore`
- Adicionar `.env` ao `.gitignore` (já existe mas reforçar)
- Atualizar `public/sitemap.xml` — URLs de `gbuenor73.github.io/calculadora-financiamento/#/...` para `https://www.lucidusapp.com.br/...`
- Atualizar `public/robots.txt` — Sitemap URL para `https://www.lucidusapp.com.br/sitemap.xml`

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

Nenhuma.

## Impact

- `.gitignore`: 1 nova regra
- `public/sitemap.xml`: 7 URLs atualizadas
- `public/robots.txt`: 1 URL atualizada
