## ADDED Requirements

### Requirement: AdSense ad display
The system SHALL display Google AdSense advertisements on the main calculator page and content pages, integrated as a SPA React component.

#### Scenario: Ad renders on calculator page
- **WHEN** user visits the main calculator page
- **THEN** the AdBanner component SHALL render an `<ins>` tag with the AdSense client ID and slot ID
- **THEN** the component SHALL call `(adsbygoogle = window.adsbygoogle || []).push({})` after mount

#### Scenario: Ad renders on content pages
- **WHEN** user visits a content page (guia, sobre, contato)
- **THEN** the PageLayout SHALL include at least one AdBanner component

#### Scenario: Multiple ad slots on main page
- **WHEN** user scrolls the calculator page
- **THEN** up to 3 AdBanner instances SHALL be visible in the sidebar, main content, and footer area

### Requirement: Cookie consent gates ads
Advertisements SHALL only load after user has accepted cookies via the CookieConsent component.

#### Scenario: Ads blocked before consent
- **WHEN** user has not yet accepted cookies
- **THEN** the AdBanner SHALL remain as a placeholder (no AdSense tag rendered)
- **THEN** the CookieConsent banner SHALL be displayed

#### Scenario: Ads load after consent
- **WHEN** user clicks "Aceitar Cookies" on the CookieConsent banner
- **THEN** subsequent AdBanner instances SHALL render the AdSense tag

### Requirement: SPA-compatible routing
The system SHALL use BrowserRouter with Vercel SPA rewrites to enable real URLs for all pages.

#### Scenario: Direct URL access loads correct page
- **WHEN** user accesses `lucidusapp.com.br/guia-financiamento` directly
- **THEN** the server SHALL serve index.html (via Vercel rewrite)
- **THEN** React Router SHALL render the FinancingGuide page
- **THEN** the browser URL SHALL remain `/guia-financiamento`

#### Scenario: Internal navigation uses real URLs
- **WHEN** user clicks a link to `/guia-amortizacao`
- **THEN** React Router SHALL navigate without full page reload
- **THEN** the browser URL SHALL update to `/guia-amortizacao`
