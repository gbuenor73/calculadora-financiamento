## Context

O site está na Vercel com `vercel.json` que faz SPA rewrite de todas as rotas para `/index.html`. O formulário de contato em `Contact.tsx` é apenas visual — o `handleSubmit` não envia dados.

## Goals / Non-Goals

**Goals:**
- Formulário envia email real para `contato@lucidusapp.com.br` via Resend
- Tudo no mesmo domínio (`/api/contact`)
- Tratamento de erro e loading state

**Non-Goals:**
- Não adicionar captcha (pode ser feito depois)
- Não armazenar dados em banco

## Decisions

- **Vercel Function + Resend**: A função fica em `/api/contact.ts`, a Vercel detecta automaticamente e expõe em `lucidusapp.com.br/api/contact`
- **`vercel.json` ajustado**: A regra `"/(.*)"` precisa ser `"/{src/pages/.*}"` ou adicionar `/api*` como exceção antes do rewrite
- **Resend**: SDK moderno, grátis para 100 emails/dia

## Risks / Trade-offs

- [Médio] Se a chave da Resend não for configurada nas env vars da Vercel, a API retorna 500 → Mitigação: tratar erro no frontend com mensagem amigável
