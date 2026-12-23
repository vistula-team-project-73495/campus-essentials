# Campus Essentials

**Campus Essentials** is a web-based marketplace for university stationery and study supplies. It provides its own product catalogue and REST API, and can retrieve products from a partner application through a backend-to-backend REST API integration.

## Live Applications

| Resource | URL |
|---|---|
| Campus Essentials — Frontend | https://campus-essentials-frontend.onrender.com |
| Campus Essentials — Backend | https://campus-essentials-1.onrender.com |
| Campus Essentials — Products API | https://campus-essentials-1.onrender.com/api/products |
| Campus Tech — Partner Application | https://campus-tech-daniyar.onrender.com |
| Campus Tech — Partner Products API | https://campus-tech-daniyar.onrender.com/api/products |
| GitHub Repository | https://github.com/vistula-team-project-73495/campus-essentials |
| GitHub Repository Partner | https://github.com/DaniyarTolubaev/-ampus-tech |

## Team Members

- **Tomas Parusov** — Student ID: **73495**
- **Daniyar Tolubaev** — Student ID: **73588**

## Project Description

Campus Essentials is an online store designed for university students. It allows users to browse and manage stationery and study supplies.

The project also demonstrates cross-application REST API integration with another independent application, **Campus Tech**.

## Main Features

- Responsive storefront for stationery and study supplies.
- Product catalogue with search, category filtering, and sorting.
- Product details, prices in PLN, stock information, and image fallbacks.
- Create, update, and delete local products.
- Backend validation and API error handling.
- Retrieve products from the partner application through REST API.
- Combined catalogue containing local and partner products.
- Partner API availability and status endpoint.
- Swagger/OpenAPI documentation.
- Backend health check.

Partner products are retrieved from the external application and are not copied into the Campus Essentials database.

## Technology Stack

**Backend**
- Java 21
- Spring Boot 3.4
- Spring Web
- Spring Data JPA
- Bean Validation
- Spring Boot Actuator
- SpringDoc OpenAPI
- Maven

**Frontend**
- React 18
- Vite
- JavaScript
- React Router
- Axios
- Lucide

**Database and Deployment**
- PostgreSQL 16
- Docker
- Docker Compose
- Nginx
- Render

## Architecture and REST API Integration

The project consists of two independent applications:

1. **Campus Essentials** — stationery and study supplies.
2. **Campus Tech** — technology products.

Each application has its own frontend, backend, and database.

Campus Essentials communicates with Campus Tech using HTTP requests and JSON responses. The backend retrieves partner products, while the frontend displays the combined catalogue.

```mermaid
flowchart LR
    subgraph CE[Campus Essentials]
        FE[React Frontend]
        BE[Spring Boot Backend]
        DB[(PostgreSQL)]
        FE -->|HTTP / JSON| BE
        BE -->|JPA| DB
    end

    subgraph CT[Campus Tech]
        PFE[Partner Frontend]
        PBE[Partner REST API]
        PDB[(Partner Database)]
        PFE --> PBE
        PBE --> PDB
    end

    BE -->|GET /api/products| PBE
    PBE -.->|Can retrieve Campus Essentials products| BE
```

### Partner API Configuration

Campus Essentials uses the following environment variable:

```env
PARTNER_API_BASE_URL=https://campus-tech-daniyar.onrender.com
```

The backend retrieves partner products from:

```http
GET https://campus-tech-daniyar.onrender.com/api/products
```

Campus Essentials also exposes its own products endpoint for the partner application:

```http
GET https://campus-essentials-1.onrender.com/api/products
```

For the reverse integration, the partner backend must configure its own connection to the Campus Essentials API.

## REST API Endpoints

The main versioned API base path is `/api/v1`.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | List Campus Essentials products |
| GET | `/api/v1/products` | List local products |
| GET | `/api/v1/products/{id}` | Get a product by ID |
| GET | `/api/v1/products/search?name=notebook` | Search products by name |
| GET | `/api/v1/products/category/{category}` | Filter products by category |
| POST | `/api/v1/products` | Create a product |
| PUT | `/api/v1/products/{id}` | Update a product |
| DELETE | `/api/v1/products/{id}` | Delete a product |
| GET | `/api/v1/partner/products` | Retrieve partner products |
| GET | `/api/v1/partner/status` | Check partner API connectivity |
| GET | `/api/v1/catalog` | Retrieve the combined catalogue |
| GET | `/actuator/health` | Backend health check |

### API Documentation

Swagger UI:

```text
https://campus-essentials-1.onrender.com/swagger-ui/index.html
```

OpenAPI specification:

```text
https://campus-essentials-1.onrender.com/v3/api-docs
```

### Integration Testing

The following endpoints can be used to check the partner integration:

```text
https://campus-essentials-1.onrender.com/api/v1/partner/status
```

```text
https://campus-essentials-1.onrender.com/api/v1/partner/products
```

```text
https://campus-essentials-1.onrender.com/api/v1/catalog
```

## Database

Campus Essentials uses PostgreSQL to store its own products.

The product records include:

- ID
- Name
- Description
- Price
- Category
- Image URL
- Stock quantity
- Creation and update timestamps

Partner products remain external and are not stored in the Campus Essentials database.

## Running the Project Locally

### Requirements

- JDK 21
- Maven 3.9 or newer
- Node.js 20 or newer
- npm
- PostgreSQL 16 or Docker

### 1. Start the Database

From the project root:

```bash
docker compose up -d db
```

Alternatively, use a local PostgreSQL installation and configure the database environment variables.

### 2. Start the Backend

```bash
cd backend
mvn spring-boot:run
```

The backend runs at:

```text
http://localhost:8080
```

### 3. Start the Frontend

Open a second terminal:

```bash
cd frontend
npm ci
npm run dev
```

Open the Vite URL shown in the terminal, normally:

```text
http://localhost:5173
```

To retrieve partner products locally, configure `PARTNER_API_BASE_URL` in the backend environment.

## Docker Compose

1. Copy `.env.example` to `.env`.
2. Configure the database credentials.
3. Run:

```bash
docker compose up --build
```

The frontend is available at:

```text
http://localhost:3000
```

To stop the services:

```bash
docker compose down
```

To remove the database volume as well:

```bash
docker compose down -v
```

## Deployment

The application is deployed on Render using separate frontend and backend services and a managed PostgreSQL database.

- **Frontend:** Render Static Site
- **Backend:** Render Web Service
- **Database:** Render PostgreSQL

The frontend communicates with the backend using the `VITE_API_BASE_URL` environment variable.

The backend uses environment variables for database connection, CORS configuration, and partner API integration.

Sensitive credentials and passwords are stored in Render environment settings and are not committed to the repository.

## Tests and Build

Run backend tests:

```bash
cd backend
mvn test
```

Build the backend:

```bash
mvn package
```

Build the frontend:

```bash
cd frontend
npm ci
npm run build
```

---

**GitHub Repository:**  
https://github.com/vistula-team-project-73495/campus-essentials

**Live Application:**  
https://campus-essentials-frontend.onrender.com
