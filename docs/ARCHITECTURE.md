# Backend Architecture

## Folder Structure
The backend follows a professional, modular structure standard for Express.js + Prisma applications, ensuring maintainability and separation of concerns.

```
/prisma
/src
  /config         # Environment variables and configuration setup
  /controllers    # Handles incoming requests and sends responses
  /middlewares    # Request processing (Auth, Validation, Error Handling)
  /routes         # API route definitions
  /services       # Business logic and database interactions
  /utils          # Helper functions and constants
  
```

## Core Architectural Concepts

### Separation of Concerns
The architecture strictly separates responsibilities:
*   **Routes:** Define endpoints and map them to controllers.
*   **Controllers:** Parse requests, validate input, and invoke services. They remain thin and logic-free.
*   **Services:** Contain the core business logic and interact directly with Prisma for database operations.
*   **Middlewares:** Handle cross-cutting concerns like authentication and error handling.

### Database Management (Prisma + MySQL)
*   **Schema Definition:** The database structure is defined in `schema.prisma`.
*   **Migrations:** Changes to the database schema are managed through Prisma Migrations, ensuring a version-controlled history of database changes.

### Authentication & Authorization
*   **JWT Authentication:** Secure user identity verification using JSON Web Tokens.
*   **Refresh Token Storage:** Implementation of refresh tokens for maintaining sessions securely.
*   **Role-Based Access Control (RBAC):** Middleware intercepts requests to verify user roles (Admin, HR, Finance, Staff), enforcing strict access boundaries.

### Phase 1 Strategy
The integration strategy prioritizes the Admin dashboard. All backend components are designed to serve Admin requests fully while maintaining the foundational structure needed for future roles. This ensures the frontend remains untouched while the backend powers the necessary data flows.

## Request Lifecycle Flow

1.  **Frontend:** Initiates an HTTP request.
2.  **Route:** Matches the URL and method to a specific route handler.
3.  **Middleware:** Validates the potential request (Authentication, Authorization, Input Validation).
4.  **Controller:** Receives the validated request and calls the appropriate service.
5.  **Service:** Executes business logic and communicates with the database via Prisma.
6.  **Prisma:** Generates and executes the SQL query against the MySQL database.
7.  **Database:** Returns the requested data or confirmation.
8.  **Response:** The data traverses back up the chain to the Controller, which sends a structured JSON response to the Frontend.
