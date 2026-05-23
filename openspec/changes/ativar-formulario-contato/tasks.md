## 1. Setup API

- [x] 1.1 Install `resend` package (`npm install resend`)
- [x] 1.2 Create `api/contact.ts` — Vercel Function that validates input and sends email via Resend
- [x] 1.3 `vercel.json` — API routes são nativas da Vercel, não precisa ajuste
- [x] 2.1 Update `Contact.tsx` — replace simulated submit with real fetch POST to `/api/contact`
- [x] 2.2 Add loading state and error handling in Contact.tsx
- [x] 3.1 Run `npm run build` to confirm no compilation errors
- [ ] 3.2 Add `RESEND_API_KEY` to Vercel environment variables (manual)
- [ ] 3.3 Commit, push, and test the form in production
