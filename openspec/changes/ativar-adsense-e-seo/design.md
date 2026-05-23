## Context

O site `lucidusapp.com.br` está rodando na Vercel com deploy automático, mas o código ainda mantém configurações do GitHub Pages: HashRouter (em vez de BrowserRouter), base relativo, URLs canônicas apontando para `gbuenor73.github.io`, e dependência `gh-pages`. O AdSense está com o componente criado mas desativado (código comentado, sem inicialização SPA).

## Goals / Non-Goals

**Goals:**
- Migrar de HashRouter para BrowserRouter (URLs limpas e rastreáveis)
- Atualizar todas as URLs de referência para `lucidusapp.com.br`
- Remover configurações e dependências do GitHub Pages
- Ativar a exibição de anúncios Google AdSense

**Non-Goals:**
- Não migrar de plataforma (Vercel já está em uso)
- Não adicionar novas páginas ou conteúdo
- Não implementar recursos premium ou paywall

## Decisions

- **BrowserRouter em vez de HashRouter**: Como a Vercel já faz o SPA rewrite (ou será configurado via vercel.json), o BrowserRouter funciona sem 404s. Isso expõe todas as 6 páginas de conteúdo para o Googlebot.
- **AdSense com useEffect + push()**: O padrão SPA do AdSense requer chamar `(adsbygoogle = window.adsbygoogle || []).push({})` após cada `<ins>` ser montado. Será feito via useEffect no AdBanner.
- **Props reais no AdBanner**: O client ID (`ca-pub-4203013113910059`) já está no index.html, mas o componente precisa receber slot IDs para renderizar anúncios de tamanhos diferentes.
- **vercel.json explícito**: Garantia de que qualquer rota não encontrada serve o index.html (SPA fallback).

## Risks / Trade-offs

- [Baixo] HashRouter para BrowserRouter pode quebrar links salvos com `#/...` → Mitigação: redirect manual ou aceitar que são links antigos
- [Baixo] AdSense pode não aprovar imediatamente → Mitigação: as URLs rastreáveis + conteúdo rico aumentam significativamente a chance
- [Médio] Chunk de 744KB sem code-split → Mitigação: fora do escopo, mas identificado como melhoria futura
