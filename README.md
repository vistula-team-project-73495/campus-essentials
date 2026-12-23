# Campus Essentials

Campus Essentials is a responsive stationery and study-supplies marketplace for
university life. It combines a locally managed product catalogue with a
read-only external partner catalogue, without copying partner data into the
local database.

## Project information

- **Student ID:** [MY_STUDENT_ID]
- **Partner Student ID:** [PARTNER_STUDENT_ID]
- **Our deployed application URL:** [OUR_DEPLOYED_URL]
- **Partner deployed application URL:** [PARTNER_DEPLOYED_URL]
- **Partner GitHub repository:** [PARTNER_GITHUB_REPOSITORY]

Replace these placeholders only with confirmed details.

## Features

- Responsive storefront with home, local products, partner products, combined
  catalogue, product detail, and admin pages.
- Search, category filtering, and price/name sorting.
- PLN prices, stock display, product-image fallback, loading/error/empty states.
- Local product CRUD with server-side validation and delete confirmation.
- Partner API integration through the Spring Boot backend only.
- Combined catalogue with source-qualified IDs and partner availability status.
- SpringDoc OpenAPI, Actuator health endpoint, PostgreSQL, and Docker Compose.

## Technology

- Java 21, Spring Boot 3, Spring Web, Spring Data JPA, Bean Validation,
  Spring Boot Actuator, SpringDoc OpenAPI, Maven.
- PostgreSQL 16.
- React 18, Vite, JavaScript, React Router, Axios, Lucide.
- Docker, Docker Compose, Nginx.

## Architecture

```mermaid
flowchart LR
  subgraph Campus_Essentials
    CF[Our React Frontend]
    CB[Our Spring Boot Backend]
    DB[(Our PostgreSQL Database)]
    CF -->|REST JSON| CB
    CB -->|JPA| DB
  end
  subgraph Partner_Application
    PF[Partner Frontend]
    PB[Partner Spring Boot REST API]
    PDB[(Partner Database)]
    PF --> PB
    PB --> PDB
  end
  CB -->|GET /api/v1/products| PB
  PB -->|GET /api/v1/products| CB
```

Each database owns its application's products. The combined catalogue is
assembled at request time; partner products are never persisted locally.

## Database and sample data

The `products` table contains a generated `Long` ID, required name and decimal
price, optional description/category/image URL, non-negative stock quantity, and
creation/update timestamps. The idempotent application initializer seeds 15
realistic products when their names are not already present. PostgreSQL is
configured by environment variables. Local development defaults are provided
for convenience; change credentials before any public deployment.

## REST API

Base path: `/api/v1`.

| Method | Path | Description |
| --- | --- | --- |
| GET | `/products` | List locally owned products |
| GET | `/products/{id}` | Get one local product |
| GET | `/products/search?name=notebook` | Search local product names |
| GET | `/products/category/{category}` | Filter local products by category |
| POST | `/products` | Create a local product (`201`) |
| PUT | `/products/{id}` | Update a local product |
| DELETE | `/products/{id}` | Delete a local product (`204`) |
| GET | `/partner/products` | Partner product list and availability |
| GET | `/partner/status` | Current partner connectivity status |
| GET | `/catalog` | Combined local and partner catalogue |

Swagger UI: `/swagger-ui/index.html`  
OpenAPI JSON: `/v3/api-docs`  
Health: `/actuator/health`

The Docker frontend proxies those documentation and health paths to the backend.
For local Vite development, open them on the backend origin (normally
`http://localhost:8080`).

Example create request:

```bash
curl -X POST http://localhost:8080/api/v1/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Lecture notebook","description":"A5 ruled pages","price":19.90,"category":"Notebooks","imageUrl":"","stockQuantity":25}'
```

Example partner/unified product:

```json
{
  "id": "PARTNER-41",
  "name": "Scientific Calculator",
  "price": 89.99,
  "category": "Calculators",
  "source": "PARTNER",
  "sourceName": "External supplier"
}
```

## Run locally

Requirements: JDK 21, Maven 3.9+, Node.js 20+, npm, and PostgreSQL 16 (or use
Docker Compose for the database).

1. Start PostgreSQL:

   ```bash
   docker compose up -d db
   ```

   For a locally installed PostgreSQL instead, create database
   `campus_essentials` and set `SPRING_DATASOURCE_URL`,
   `SPRING_DATASOURCE_USERNAME`, and `SPRING_DATASOURCE_PASSWORD`.

2. Start the backend:

   ```bash
   cd backend
   mvn spring-boot:run
   ```

3. In another terminal start the frontend:

   ```bash
   cd frontend
   npm ci
   npm run dev
   ```

4. Open the Vite URL printed in the terminal (normally
   `http://localhost:5173`). Vite proxies API requests to the backend.

## Docker

Copy `.env.example` to `.env`, replace the sample database password, and run:

```bash
docker compose up --build
```

The frontend is available at `http://localhost:3000`, the PostgreSQL data is
persisted in the `postgres_data` volume, and backend health is available at
`http://localhost:3000/actuator/health` through the frontend proxy. To expose the
API directly during local development, add
`ports: ["8080:8080"]` to the backend service in `docker-compose.yml`; in normal
Compose operation, the frontend reverse-proxies `/api` to the backend.

To stop the services, run `docker compose down`. To also remove persisted local
database contents, explicitly remove the `postgres_data` volume with
`docker compose down -v`.

## Admin and CRUD

Open **Manage store** in the header. Create and edit forms validate required
name, positive price, and non-negative stock in both frontend and backend.
Deletion requires confirmation. The admin interface calls only `/products`;
partner products are read-only.

## Partner integration

Set `PARTNER_API_BASE_URL` to the partner backend origin, for example
`https://partner.example.edu`. The backend calls
`GET {PARTNER_API_BASE_URL}/api/v1/products` with connection and response
timeouts. No partner URL means partner content is unavailable; local browsing
and CRUD continue to work.

To test the outgoing direction, call `/api/v1/partner/status` and
`/api/v1/catalog` after configuring the partner URL. The reverse direction
requires the partner to implement its own consumer and set `OUR_API_BASE_URL`
to this application's backend origin. The contract and verification checklist
are in [docs/PARTNER_API_CONTRACT.md](docs/PARTNER_API_CONTRACT.md).

## Deployment

One suitable option is Render using two Docker web services and a managed
PostgreSQL database:

1. Create a managed PostgreSQL database. Before starting the backend, apply
   `backend/src/main/resources/db/schema.sql` to the new database. For example,
   from the project root:

   ```bash
   psql "$DATABASE_URL" -f backend/src/main/resources/db/schema.sql
   ```

   Configure Spring with a `jdbc:postgresql://...` JDBC URL built from the
   provider's database connection details. The production profile validates
   this schema rather than altering production tables.
2. Create a backend Docker service with `backend` as its root directory and
   `Dockerfile` as its Dockerfile. Set
   `SPRING_PROFILES_ACTIVE=prod`,
   `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`,
   `SPRING_DATASOURCE_PASSWORD`, and `FRONTEND_ORIGIN` using the managed
   database connection details and frontend's public URL. Keep credentials in
   the provider's secret manager.
3. Create a frontend Docker service with `frontend` as its root directory.
   Configure `BACKEND_ORIGIN` as the backend's reachable HTTPS origin; the
   Nginx container proxies API, health, and Swagger requests through it.
4. Add `PARTNER_API_BASE_URL` to the backend only after the partner backend has
   a reachable URL. For local compose, the default `BACKEND_ORIGIN` is the
   `backend` service name; for separate public services, use the provider's
   reachable backend URL.
5. Verify `/actuator/health`, `/swagger-ui/index.html`, `/api/v1/products`, and
   `/api/v1/catalog` on the deployed host. Then perform the reverse-direction
   partner test documented in
   [docs/PARTNER_API_CONTRACT.md](docs/PARTNER_API_CONTRACT.md).

The same images can be used on other container hosts; configure the equivalent
service URL, database connection, secrets, and HTTPS origins for that host.

No public deployment has been performed by this project scaffold.

## Screenshots

Add verified screenshots of the home, product catalogue, product details, and
admin pages here after running the application.

## Tests and build

Backend unit tests are in `backend/src/test`. Run:

```bash
cd backend
mvn test
mvn package
```

Frontend production build:

```bash
cd frontend
npm ci
npm run build
```
