# API Contract

## Generation Policy
**Antigravity must generate the API contract strictly based on the existing locked frontend routes, screens, and Admin dashboard actions.** Hardcoded endpoints are not provided in this document to ensure perfect alignment with the current frontend implementation. The API definition will be derived directly from the requirements of the UI components.

## Naming Conventions
*   **RESTful Standards:** APIs will follow standard REST principles (GET, POST, PUT, DELETE).
*   **Resource-Oriented:** URLs will be structured around resources (e.g., `/api/employees`, `/api/payroll`).
*   **Casing:** CamelCase for query parameters and JSON keys; Kebab-case for URLs is preferred unless specific frontend constraints dictate otherwise.

## Response Format Standards
All API responses will adhere to a consistent JSON structure to ensure predictable parsing on the frontend.

**Success Response:**
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Error Code or Type",
  "message": "Human-readable error description"
}
```

## Security & Protection Rules
*   **Admin-Only Access:** Critical endpoints related to system configuration, full employee management, and financial overrides will be strictly protected by Admin role middleware.
*   **Data Isolation:** Endpoints will filter data to ensure users only access information permitted by their role.

## Future Expansion
The API structure is designed to be extensible. Routes for HR Manager, Finance, and Staff will be added as distinct resource paths or additional methods on existing resources, protected by their respective role guards. This allows the seamless introduction of new capabilities without breaking the established Admin integration.
