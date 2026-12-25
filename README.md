# Mukerem (Mukee) — Developer Portfolio

Personal full-stack developer portfolio built with **React**, **Vite**, **Tailwind CSS (`@tailwindcss/vite`)**, and **Formspree**, hosted statically on **Vercel**. Designed for remote and local junior full-stack developer applications.

## Featured Projects & Case Studies

- **Amazon Clone (Full-Stack E-Commerce)**
  - Live Demo: https://amazon-clone-rho-sooty.vercel.app
  - Stack: React, Vite, Tailwind CSS, Node.js, Express, MySQL / TiDB Cloud
  - Highlights: Authentication, product filtering, cart state, API base URL normalization, and SPA fallback routing.

- **Inventory Master (B2B Warehouse & Stock Management)**
  - Stack: React, Vite, Tailwind CSS, Node.js, Express, MySQL Transactions
  - Highlights: Atomic SQL transaction boundaries (`BEGIN`, `COMMIT`, `ROLLBACK`) to protect stock mutations and centralized Axios configuration.

- **Early Static Portfolio (Archive)**
  - Stack: HTML5, CSS3, Bootstrap
  - Notes: Archived foundational milestone prior to full-stack deployments.

## Architecture & Scope

- **Frontend & Hosting:** Static React + Vite bundle deployed on Vercel with `vercel.json` SPA rewrite rules to prevent `404` errors on direct route reloads.
- **Contact Handling:** External Formspree endpoint configured via `VITE_FORM_ENDPOINT` (no backend cold starts for inquiry delivery).
- **Engineering Notes:** Interactive case study modal (`Esc` to close), engineering notes on SQL transactions and debugging, and one-click email copy (`mukeremnesru01@gmail.com`).

## Local Setup

```bash
npm install
```
