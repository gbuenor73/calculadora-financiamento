## Why

O formulário de contato ("Fale Conosco") não envia email — apenas simula o envio com `setSubmitted(true)`. Usuários preenchem o formulário e os dados são descartados.

## What Changes

- Criar Vercel Function em `api/contact.ts` que recebe os dados do form e envia via Resend
- Atualizar `Contact.tsx` para fazer POST real à API `/api/contact`
- Ajustar `vercel.json` para não interceptar rotas `/api/*`
- Adicionar instruções de configuração da chave Resend no Vercel

## Capabilities

### New Capabilities

- `contact-form`: Formulário de contato funcional com envio de email via Resend

### Modified Capabilities

Nenhuma.

## Impact

- `src/pages/Contact.tsx`: enviar POST real em vez de simular
- `api/contact.ts`: novo arquivo (Vercel Function)
- `vercel.json`: adicionar exceção para `/api/*`
- `package.json`: adicionar `resend` como dependência
