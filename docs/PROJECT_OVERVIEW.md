# Project Overview

## Purpose of the HRM + Payroll Platform
This platform is designed to be a comprehensive Human Resource Management and Payroll solution, streamlining workforce operations, employee data management, and financial processing. It serves as a central hub for administrative control, ensuring accurate record-keeping and efficient payroll distribution.

## Role-Based Dashboards
The system is architected around four primary user roles, each with a dedicated dashboard tailored to their specific responsibilities:
1.  **Admin:** Full system control and oversight.
2.  **HR Manager:** Employee lifecycle and policy management.
3.  **Finance:** Payroll processing and financial reporting.
4.  **Staff:** Self-service portal for personal records and requests.

## Phase 1 Focus: Full Admin Integration
The current development phase prioritizes the **complete backend integration of the entire Admin Dashboard**. The goal is to ensure every menu item visible in the Admin interface is fully functional and connected to the backend database.

### Scope of Integration (Menu & Submenu Mapping)
The backend will explicitly support all actions found in the application's top navigation bar:

#### 1. System Menu
*   **Company Management:** Select Company, General Details, Additional Options (Bank Details).
*   **Setup & Config:** General Setup, Customized Modules, System Configuration.
*   **Session Config:** Log Out, Quit.

#### 2. Finance Menu
*   **Payslips:** Generate & Manage, My Payslips, Email Payslips.
*   **Transaction Entry:** All Entries, User Labels, Mass Entry/Updating, Import Features (Saved Entries, Time Sheets, JMD-FX), Payroll Wizard, Sales Share, Gang Shift Maintenance.
*   **Processing:** Time Keeper, Post Transactions, Payroll Calculation, Payroll Update, Payroll Register (Summary & Detailed).
*   **Disbursement:** Pay Disbursement, Cheque Printing (Batch/Single/History), Electronic Payments (BNS, NCB, JN, JMMB, Scotiabank, CIBC, Sagicor, Citibank).
*   **Registers:** Entered & Posted Transaction Registers, Calculation Register.
*   **Status & Tools:** Processing Status, Advance Payment, Redundancy.

#### 3. HRM Menu
*   **Core Modules:** Employee Management, Attendance Management, Leave Management.
*   **Salary & Payroll:** Salary Management, Payroll Management.

#### 4. Reports Menu
*   **Statutory Returns:** P24, P45, NHT, NIS/NHT, S01, S02, Pension, Tax Uploads.
*   **HR Reports:** Employee, Attendance, Salary Reports.
*   **Financial Reports:** Payroll Summary (Individual/Group), Transaction Register, Turnover, YTD Breakdown, Retention, Crystal Reporting.
*   **Banking Advice:** Bank Transfer Advice, Email P24.

#### 5. Files Menu
*   **Data Operations:** Export Data, Import Data, Backup System, Restore System.

**Every single item listed above will be backed by a functional API endpoint and database logic.**

## Technical Foundation
*   **Backend Architecture:** The backend is built to expose robust REST APIs, facilitating seamless integration with the existing, locked frontend.
*   **Data Integrity:** We utilize **Prisma ORM** with a **MySQL** database to ensure strict data consistency, relational integrity, and scalable data management.

## Future-Ready Design
The system is designed with scalability in mind. The backend structure supports the effortless addition of modules and endpoints required for the full implementation of the HR Manager, Finance, and Staff dashboards in subsequent phases, without disrupting the core Admin functionality established in Phase 1.
