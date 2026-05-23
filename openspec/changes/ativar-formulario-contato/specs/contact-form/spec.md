## ADDED Requirements

### Requirement: Submit contact form data
The system SHALL accept POST requests to `/api/contact` with name, email, subject, and message fields, and forward them as email via Resend to `contato@lucidusapp.com.br`.

#### Scenario: Successful submission
- **WHEN** user fills all fields and clicks "Enviar"
- **THEN** a POST request is sent to `/api/contact` with `{ name, email, subject, message }`
- **THEN** the server SHALL send an email via Resend API
- **THEN** the frontend SHALL display a success message

#### Scenario: API returns error
- **WHEN** the POST request to `/api/contact` fails
- **THEN** the frontend SHALL display an error message

#### Scenario: Loading state
- **WHEN** the form is being submitted
- **THEN** the submit button SHALL be disabled and show a loading indicator

### Requirement: SPA routing does not block API
The `vercel.json` SPA rewrite rule SHALL NOT intercept requests to `/api/*`.

#### Scenario: API route is accessible
- **WHEN** a POST request is sent to `/api/contact`
- **THEN** Vercel SHALL route it to the serverless function, not to `index.html`
