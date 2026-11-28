# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

KaasBalans frontend (Vite + React 19, MUI, TanStack Query, axios, Formik/Yup) for the shared grocery expense tracker. All data comes from the Django REST API in the sibling repo `../django-kaasproducten` (see its `CLAUDE.md` for the domain model and balance logic). API changes usually need matching changes there.

The production site is https://balans.kaasklup.nl and holds real data. Only use read-only `GET` requests against it unless explicitly asked otherwise.

## Commands

```bash
npm install
npm run dev      # Vite dev server on :5173
npm run build
npm run lint
```

## Local development against the backend

- In dev, `VITE_KAAS_API_URL` is `/api/v2` (`.env`); `vite.config.js` proxies `/api` (API and `/api/media`) to Django on `127.0.0.1:8000`. That is the same path layout as production, so there is no CORS setup.
- Start the backend from `../django-kaasproducten` (`./run.sh`, or the `django` launch config there). That repo's `.claude/launch.json` also has a `ui` config that runs this dev server.
- Production builds use `.env.production` (`https://balans.kaasklup.nl/api/v2`).

## Structure

- `src/lib/kaasproducten` — the axios instance (base URL from `VITE_KAAS_API_URL`); `src/services/kaasproducten` — generic TanStack Query hooks (paginated queries, instance mutations/deleters) keyed by the API path.
- `src/features/<model>/api.jsx` — per-resource hooks built on those generics (e.g. `receipts`, `receipts/<id>/items`, `receipt_items`), plus the feature's list/editor components.
- `src/pages`, `src/router.jsx` — routes; `src/components` — shared UI and form components.
