# Business Rules

## Authentication

### Login Mechanism
*   **Unified Access:** All four roles (Admin, HR Manager, Finance, Staff) must effectively log in through a secure authentication endpoint.
*   **Credentials:** Access follows a standard username/email and password validation process.
*   **Redirects:** Upon login, users are redirected to their specific dashboard route (`/` which resolves to `AdminDashboard`, `HrDashboard`, etc.), though only Admin will have full data connectivity in Phase 1.

### Token Lifecycle
*   **JWT (Access Token):** Issued upon successful login for immediate API access. Short-lived to minimize security risks.
*   **Refresh Token:** Securely stored and used to obtain new access tokens without requiring re-login. Handles session continuity and revocation.

## Authorization

### Role-Based Access Control (RBAC)
*   **Admin (Super User):** Grants **FULL CRUD** (Create, Read, Update, Delete) access to:
    *   All **HR Modules** (Employees, Attendance, Leave).
    *   All **Payroll Modules** (Processing, History, Banking).
    *   All **Finance Modules** (Sales, Purchases, Ledgers).
    *   All **System Tools** (Settings, Diagnostics, Logs).
*   **Restricted Roles (HR Manager, Finance, Staff):** 
    *   In the current phase, these roles are restricted to **Login Only**.
    *   The backend middleware will explicitly **deny** or provide limited read-only access (where applicable for testing) if these users attempt to interact with data endpoints, until their specific phases are activated.

## Data Integrity

### Relational Consistency
*   **Prisma ORM:** Utilized to enforce schema constraints and foreign key relationships, ensuring data remains consistent across all operations.
*   **Orphan Prevention:** Cascading deletes or restrictions prevent orphaned records (e.g., payroll records without an associated employee).

### Record Isolation & Scoping
*   **Employee Linking:** All relevant records (attendance, payroll, leaves) must be strictly linked to their respective Employee ID.
*   **Company Scoping:** All data must be scoped to the `SelectedCompany`. The Admin can manage multiple companies, but data modification is strictly tied to the currently active company context.

### Audit Logging
*   **Admin Actions:** Critical changes made by the Admin (creation, updates, deletions) must be logged to an audit trail for accountability and security monitoring.
*   **Login Logs:** All login attempts (successful and failed) across all roles are logged.

## Security

### Data Protection
*   **Password Hashing:** Passwords must never be stored in plain text. Robust hashing algorithms (e.g., bcrypt/argon2) are mandatory.
*   **Token Rotation:** Refresh tokens should be rotated upon use to detect and prevent token reuse attacks.
*   **Sensitive Data Filter:** APIs must explicitly exclude sensitive fields (such as password hashes, refresh tokens, and internal flags) from all response payloads.
