# Partner API Contract

This document defines the REST contract between Campus Essentials and a partner
store. Each application owns its own database and exposes only its own products.
Partner records are read-only in the consuming application and are never copied
to the consumer's product table.

## Direction A: Campus Essentials reads partner products

Configure `PARTNER_API_BASE_URL` to the partner backend's public base URL, for
example `https://campus-tech-daniyar.onrender.com` (no trailing slash or API path).

Campus Essentials calls:

```http
GET {PARTNER_API_BASE_URL}/api/products
Accept: application/json
```

Expected response is a JSON array:

```json
[
  {
    "id": 41,
    "name": "Scientific Calculator",
    "description": "Advanced scientific calculator with a two-line display.",
    "price": 89.99,
    "category": "Calculators",
    "imageUrl": "https://partner.example.edu/images/calculator.jpg",
    "stockQuantity": 20
  }
]
```

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | integer / long | yes | Partner-owned product identifier. It is not a Campus Essentials database ID. |
| `name` | string | yes | Display name. |
| `description` | string or null | no | Product details. |
| `price` | number | yes | Price in PLN. |
| `category` | string or null | no | Display/filter category. |
| `imageUrl` | URL string or null | no | Public product image. |
| `stockQuantity` | integer or null | no | Current availability, if known. |

## Direction B: partner reads Campus Essentials products

The partner backend should configure `OUR_API_BASE_URL` to the deployed Campus
Essentials backend origin. Campus Essentials supports both collection paths:

```http
GET {OUR_API_BASE_URL}/api/v1/products
GET {OUR_API_BASE_URL}/api/products
Accept: application/json
```

Both paths return the same local-product JSON array. The versioned path remains
supported for compatibility. The response uses the same product fields shown
above. Example:

```json
[
  {
    "id": 1,
    "name": "Campus Hardcover Notebook",
    "description": "A durable A5 ruled notebook for lecture notes.",
    "price": 34.90,
    "category": "Notebooks",
    "imageUrl": "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=900&q=85",
    "stockQuantity": 42,
    "createdAt": "2026-01-15T10:20:00",
    "updatedAt": "2026-01-15T10:20:00"
  }
]
```

Consumers should ignore unrecognized fields, including the optional timestamps.
The partner must treat returned products as remote/read-only; it must not write
them into its local product table merely to display them.

## Campus Essentials integration endpoints

| Method and path | Purpose | Successful response |
| --- | --- | --- |
| `GET /api/v1/products` | List local Campus Essentials products | `200`, product array |
| `GET /api/products` | List local Campus Essentials products (unversioned alias) | `200`, same product array |
| `GET /api/v1/products/{id}` | Read one local product | `200`, product object |
| `GET /api/v1/partner/products` | Fetch partner products via this backend | `200`, `{ "products": [], "status": { "available": false, "message": "..." } }` on partner failure |
| `GET /api/v1/partner/status` | Check partner connection | `200`, `{ "available": true, "message": "Partner API connected" }` |
| `GET /api/v1/catalog` | Combined read-only catalogue | `200`, `{ "products": [], "partnerAvailable": true, "partnerMessage": "..." }` |

Unified catalogue items have a string `id` prefixed with `LOCAL-` or `PARTNER-`,
and a `source` (`LOCAL` or `PARTNER`) plus a `sourceName`. This prevents IDs from
the two databases being confused. The own-products endpoint continues to return
numeric database IDs for CRUD.

## HTTP status and error handling

The own-products API uses `201 Created` for a successful create, `200 OK` for
reads/updates, `204 No Content` for delete, `400 Bad Request` for invalid input,
`404 Not Found` for an unknown local ID, and `409 Conflict` for a database
constraint conflict. Errors have a JSON body with `timestamp`, `status`, `error`,
`message`, and `validationErrors`.

Partners must apply connection and response timeouts, handle non-2xx responses,
invalid JSON, DNS errors, and timeouts without taking down their local catalogue.
On partner failure, show a clear unavailable state; keep local items and CRUD
available. Do not fabricate replacement partner products. Partner endpoints
must use HTTPS in public deployments and return `Content-Type: application/json`.

## Configuration

Campus Essentials:

```dotenv
PARTNER_API_BASE_URL=https://partner.example.edu
PARTNER_API_CONNECT_TIMEOUT=2s
PARTNER_API_RESPONSE_TIMEOUT=3s
```

Partner application:

```dotenv
OUR_API_BASE_URL=https://campus-essentials.example.edu
```

`OUR_API_BASE_URL` is a partner-application setting; it is deliberately not
implemented as a required setting in this application.

## Test communication in both directions

1. Start each application with its own database and verify Campus Essentials'
   `GET /api/v1/products` and `GET /api/products` return the same seeded products.
2. Deploy or expose both backend APIs over reachable HTTPS URLs. A local
   `localhost` address in one container is not reachable from the other.
3. Set Campus Essentials' `PARTNER_API_BASE_URL` to the partner backend origin
   (for example, `https://campus-tech-daniyar.onrender.com`), restart it, and
   request `/api/v1/partner/status`. Confirm `available: true`.
4. Request Campus Essentials' `/api/v1/catalog`; verify the response contains
   `LOCAL` and `PARTNER` products with prefixed identifiers. Confirm the partner
   storefront displays Campus Essentials products by calling its own integration.
5. Configure the partner backend's `OUR_API_BASE_URL` with the Campus Essentials
   backend origin. Request Campus Essentials' `/api/v1/products` from the partner
   backend's runtime environment and verify the partner UI displays these records.
6. Temporarily use an unreachable partner URL in each application, one direction
   at a time. Verify the unavailable indicator appears and that local products,
   local search, and CRUD continue to work.

The reverse integration contract is documented here, but reverse connectivity is
not claimed as operational until the partner application is implemented,
configured with the deployed Campus Essentials URL, and verified using step 5.
