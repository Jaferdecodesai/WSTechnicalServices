# Wadi Al Shrouq Technical Services Website

Responsive React website for Wadi Al Shrouq Technical Services Co. L.L.C, a Dubai-licensed single-owner company operating from Hor Al Anz.

The website includes:

- Five routes: Home, Services, Work Method, About and Contact
- The seven active activities listed on Dubai trade licence 1482760
- Founder profile and supplied headshot with sensitive identity details excluded
- Original technical SVG diagrams instead of borrowed project photography
- Wadi Al Shrouq branding, navy grid surfaces and the supplied typography system
- Phone, WhatsApp and company-knowledge chatbot widgets
- Contact-form and chatbot lead capture through the included Node server

## Run locally

```bash
npm install
npm run dev
```

The website runs at `http://127.0.0.1:5173` and the lead API runs at `http://127.0.0.1:8787`.

For a production-style local demo:

```bash
npm run demo
```

This builds and serves the complete site at `http://127.0.0.1:4173`.

## Email delivery

Copy `.env.example` to `.env` and add credentials for an authenticated TLS SMTP provider. The server sends contact-form and chatbot leads to `ADMIN_EMAIL`, which defaults to `habibali2751@gmail.com`.

Without SMTP, valid requests are recorded in `data/leads.ndjson`. The interface also offers a prefilled email fallback and direct WhatsApp contact.

## Verification

```bash
npm run build
npm audit --omit=dev --audit-level=high
```
