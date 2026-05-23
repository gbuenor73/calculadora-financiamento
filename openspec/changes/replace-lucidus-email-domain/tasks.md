## 1. Replace email domain in source files

- [x] 1.1 Update `src/pages/Contact.tsx` — replace `contato@lucidus.com.br` with `contato@lucidusapp.com.br`
- [x] 1.2 Update `src/pages/About.tsx` — replace `contato@lucidus.com.br` with `contato@lucidusapp.com.br`
- [x] 1.3 Update `src/pages/TermsOfService.tsx` — replace `contato@lucidus.com.br` with `contato@lucidusapp.com.br`
- [x] 1.4 Update `src/pages/PrivacyPolicy.tsx` — replace `contato@lucidus.com.br` with `contato@lucidusapp.com.br`

## 2. Verify

- [x] 2.1 Run `grep -r "lucidus\.com\.br" src/` to confirm no remaining occurrences
- [x] 2.2 Run `npm run build` to ensure no compilation errors
