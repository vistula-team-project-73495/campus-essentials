# Architecture

Campus Essentials is a small layered Spring Boot API backed by PostgreSQL and a
React single-page storefront. The API owns all local-product writes. The partner
client is read-only, uses configured timeouts, and degrades to an unavailable
status without affecting local inventory or CRUD.

```mermaid
flowchart LR
  subgraph Campus_Essentials
    CF[Our React Frontend]
    CB[Our Spring Boot Backend]
    DB[(Our PostgreSQL Database)]
    CF -->|JSON REST API| CB
    CB -->|JPA| DB
  end
  subgraph Partner_Application
    PB[Partner Spring Boot REST API]
    PDB[(Partner Database)]
    PB -->|Own product data| PDB
  end
  CB -->|GET /api/v1/products - partner catalog| PB
  PB -->|GET /api/v1/products - reverse integration| CB
```

## Backend layers

- `controller`: REST endpoints and HTTP semantics.
- `service`: local CRUD and partner availability behavior.
- `repository`: Spring Data JPA persistence.
- `entity`: PostgreSQL product model.
- `dto` / `mapper`: request/response boundaries.
- `integration`: partner client, partner DTOs, status and unified catalogue.
- `exception`: consistent API error responses.

## Data ownership

The `products` table stores only Campus Essentials products. Combined catalogue
items use source-qualified string IDs and are assembled at request time; external
partner products are not persisted.
