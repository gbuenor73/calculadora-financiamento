## Context

Após a migração para BrowserRouter e domínio `lucidusapp.com.br`, o `sitemap.xml` e `robots.txt` ficaram desatualizados. O `.gitignore` não exclui `.agent/`, que é diretório local de ferramenta.

## Goals / Non-Goals

**Goals:**
- Impedir que `.agent/` seja commitado acidentalmente
- Sitemap e robots.txt refletirem o domínio e rotas corretas

**Non-Goals:**
- Não alterar estrutura de URLs ou adicionar novas páginas ao sitemap

## Decisions

- **`.agent/` no `.gitignore`**: Diretório de agente local, sem necessidade de versionamento
- **Sitemap sem `#/`**: As URLs agora são reais (ex: `/guia-financiamento` em vez de `/#/guia-financiamento`)

## Risks / Trade-offs

- [Baixo] Sitemap desatualizado não impede o funcionamento do site, apenas atrasa indexação
