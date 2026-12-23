# Barofy

E-commerce platform for tech and smart accessories, organized as a monorepo with a Spring Boot backend, a mobile app, and a planned web admin dashboard.

It brings together a modern backend, a mobile app, and an AI shopping assistant under one roof.

Instead of overcomplicating things, it focuses on the core features an online store actually needs: fast search, safe payments, and reliable order tracking.

Feel free to explore the folders below to see how everything fits together.

## Repository Structure

```text
.
├── backend/              # Spring Boot REST API (Java 21, PostgreSQL/pgvector, Redis, Stripe, R2, LangChain4j)
└── frontend/
    ├── mobile/           # Mobile shopping app
    └── admin/            # Web admin dashboard (planned)
```

## Quick Overview

- **Backend (`backend/`):** Handles auth (JWT + Redis revocation), product catalog, cart/wishlist/addresses, order lifecycle with optimistic locking and Stripe webhooks, Cloudflare R2 uploads, and a LangChain4j AI shopping assistant (policy RAG + tool calling). See [backend/README.md](backend/README.md) for setup and details.
- **Mobile (`frontend/mobile/`):** Customer-facing mobile app integrated with the backend API, including checkout and the floating AI chat assistant.
- **Admin (`frontend/admin/`):** Planned web interface for managing products and orders.

## Getting Started

Check each app's folder for its own environment config and run instructions:

- Backend setup: [backend/README.md](backend/README.md)

## Status

The backend core and main mobile shopping flows are up and running. Remaining UI refinements and the web admin dashboard are in progress.

---

© 2026 Barofy. All rights reserved.
