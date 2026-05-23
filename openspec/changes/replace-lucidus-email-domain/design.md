## Context

The contact email domain `@lucidusapp.com.br` is displayed in 4 static pages (Contact, About, Terms of Service, Privacy Policy). These are hardcoded strings in React TSX components. No backend or API changes are involved.

## Goals / Non-Goals

**Goals:**
- Update all occurrences of `contato@lucidusapp.com.br` to `contato@lucidusapp.com.br`
- Ensure consistency across all public-facing pages

**Non-Goals:**
- No structural or architectural changes
- No dynamic email configuration — all changes are static text replacements

## Decisions

- **Simple find-and-replace**: Since the email is a static string with no dynamic generation or complex logic, a direct text replacement across all source files is the simplest and most reliable approach.
- **No centralized constant**: While extracting the email to a shared constant would be an improvement, it is out of scope for this change. The task is purely a domain migration.

## Risks / Trade-offs

- [Low risk] Missed occurrences → Mitigation: a thorough grep of the entire codebase before and after.
