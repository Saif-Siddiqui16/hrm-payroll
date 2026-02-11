# Finance Module - Complete API Integration Plan

## Overview
This document outlines the complete API integration for the Finance module, covering all menus and submenus shown in the Finance dropdown. The integration will maintain the existing UI while establishing full backend connectivity.

## Finance Menu Structure (from Topbar.jsx)

### 1. **Payslips**
   - Generate & Manage → `/payslips/manage`
   - My Payslips → `/payslips/my`
   - Email Payslips → `/payslips/email`

### 2. **Transaction Entry** (Dropdown)
   - Transaction Entry → `/finance/transaction-entry`
   - Entered Transaction Register → `/finance/entered-transaction-register`
   - Time Keeper → `/finance/time-keeper`
   - Post Transactions → `/finance/post-transactions`
   - Posted Transaction Register → `/finance/posted-transaction-register`

### 3. **Payroll Processing**
   - Payroll Calculation → `/payroll/calculation`
   - Calculation Register → `/payroll/calculation-register`
   - Payroll Update → `/payroll/update`
   - Payroll Register → `/payroll/register`
   - Payroll Register Summary → `/payroll/register-summary`

### 4. **Payments**
   - Pay Disbursement → `/finance/pay-disbursement`
   - Cheque Printing (Dropdown):
     - Batch Printing → `/finance/cheque/batch`
     - Single Cheque → `/finance/cheque/single`
     - Print History → `/finance/cheque/history`
   - Electronic Payments (Dropdown):
     - Multiple bank integrations
     - Electronic Payment Advice

### 5. **Other**
   - Processing Status → `/finance/processing-status`
   - Advance Payment → `/finance/advance-payment`
   - Redundancy → `/finance/redundancy`

## Database Schema Requirements

### New Tables Needed:

```prisma
// Transaction Entry
model Transaction {
  id            String   @id @default(uuid())
  companyId     String
  company       Company  @relation(fields: [companyId], references: [id])
  employeeId    String
  employee      Employee @relation(fields: [employeeId], references: [id])
  transactionDate DateTime
  type          String   // 'EARNING', 'DEDUCTION', 'ALLOWANCE'
  code          String   // Transaction code
  description   String
  amount        Decimal  @db.Decimal(10, 2)
  units         Decimal? @db.Decimal(10, 2)
  rate          Decimal? @db.Decimal(10, 2)
  status        String   @default("ENTERED") // 'ENTERED', 'POSTED', 'PROCESSED'
  period        String   // Pay period
  enteredBy     String
  enteredAt     DateTime @default(now())
  postedAt      DateTime?
  postedBy      String?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

// Cheque Management
model Cheque {
  id            String   @id @default(uuid())
  companyId     String
  company       Company  @relation(fields: [companyId], references: [id])
  employeeId    String
  employee      Employee @relation(fields: [employeeId], references: [id])
  chequeNumber  String   @unique
  amount        Decimal  @db.Decimal(10, 2)
  payee         String
  date          DateTime
  bankAccount   String
  status        String   @default("PENDING") // 'PENDING', 'PRINTED', 'ISSUED', 'CLEARED', 'VOID'
  printedAt     DateTime?
  printedBy     String?
  voidedAt      DateTime?
  voidReason    String?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

// Bank Transfer
model BankTransfer {
  id            String   @id @default(uuid())
  companyId     String
  company       Company  @relation(fields: [companyId], references: [id])
  employeeId    String
  employee      Employee @relation(fields: [employeeId], references: [id])
  bankName      String   // 'BNS', 'NCB', 'JN', 'JMMB', 'Scotia', etc.
  accountNumber String
  accountName   String
  amount        Decimal  @db.Decimal(10, 2)
  reference     String
  transferDate  DateTime
  status        String   @default("PENDING") // 'PENDING', 'PROCESSED', 'FAILED'
  batchId       String?
  processedAt   DateTime?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

// Advance Payment
model AdvancePayment {
  id            String   @id @default(uuid())
  companyId     String
  company       Company  @relation(fields: [companyId], references: [id])
  employeeId    String
  employee      Employee @relation(fields: [employeeId], references: [id])
  amount        Decimal  @db.Decimal(10, 2)
  reason        String
  requestDate   DateTime
  approvedDate  DateTime?
  approvedBy    String?
  status        String   @default("PENDING") // 'PENDING', 'APPROVED', 'REJECTED', 'PAID'
  paymentDate   DateTime?
  deductionStart String? // Period to start deduction
  installments  Int?     // Number of installments
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

// Processing Status Log
model ProcessingLog {
  id            String   @id @default(uuid())
  companyId     String
  company       Company  @relation(fields: [companyId], references: [id])
  processType   String   // 'TRANSACTION_POST', 'PAYROLL_CALC', 'PAYROLL_UPDATE', 'PAYMENT_PROCESS'
  period        String
  status        String   // 'STARTED', 'IN_PROGRESS', 'COMPLETED', 'FAILED'
  recordsProcessed Int   @default(0)
  recordsTotal  Int      @default(0)
  startedAt     DateTime @default(now())
  completedAt   DateTime?
  errorMessage  String?
  processedBy   String
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}
```

## Backend API Endpoints

### Transaction Management
```
POST   /api/transactions              - Create transaction
GET    /api/transactions              - Get all transactions (with filters)
GET    /api/transactions/:id          - Get single transaction
PUT    /api/transactions/:id          - Update transaction
DELETE /api/transactions/:id          - Delete transaction
POST   /api/transactions/bulk         - Bulk create transactions
POST   /api/transactions/post         - Post transactions (ENTERED → POSTED)
GET    /api/transactions/register     - Get transaction register
```

### Cheque Management
```
POST   /api/cheques                   - Create cheque
GET    /api/cheques                   - Get all cheques
GET    /api/cheques/:id               - Get single cheque
PUT    /api/cheques/:id               - Update cheque
POST   /api/cheques/print             - Mark cheques as printed
POST   /api/cheques/void              - Void cheque
GET    /api/cheques/history           - Get print history
```

### Bank Transfers
```
POST   /api/bank-transfers            - Create bank transfer
GET    /api/bank-transfers            - Get all transfers
GET    /api/bank-transfers/:id        - Get single transfer
POST   /api/bank-transfers/batch      - Create batch transfer
POST   /api/bank-transfers/process    - Process transfers
GET    /api/bank-transfers/export     - Export bank file
```

### Advance Payments
```
POST   /api/advance-payments          - Create advance payment request
GET    /api/advance-payments          - Get all advance payments
GET    /api/advance-payments/:id      - Get single advance payment
PUT    /api/advance-payments/:id      - Update advance payment
POST   /api/advance-payments/approve  - Approve advance payment
POST   /api/advance-payments/reject   - Reject advance payment
```

### Processing Status
```
GET    /api/processing/status         - Get current processing status
POST   /api/processing/start          - Start a process
GET    /api/processing/logs           - Get processing logs
```

## Frontend Integration Strategy

### Phase 1: Transaction Management (Priority 1)
1. **TransactionEntry.jsx** - Full CRUD for transactions
2. **TransactionRegister.jsx** - Display entered transactions
3. **PostTransactions.jsx** - Post transactions to payroll
4. **PostedTransactionRegister.jsx** - View posted transactions

### Phase 2: Payment Processing (Priority 2)
5. **PayDisbursement.jsx** - Manage payment disbursements
6. **ChequePrinting.jsx** - Print cheques
7. **ChequePrintHistory.jsx** - View cheque history
8. **BankIntegrations.jsx** - Electronic bank transfers

### Phase 3: Advanced Features (Priority 3)
9. **AdvancePayment.jsx** - Manage advance payments
10. **ProcessingStatus.jsx** - Monitor processing status
11. **TimeKeeper.jsx** - Time tracking integration

## Data Flow

```
1. Transaction Entry
   ↓
2. Entered Transaction Register (Review)
   ↓
3. Post Transactions (ENTERED → POSTED)
   ↓
4. Posted Transaction Register (Verify)
   ↓
5. Payroll Calculation (Include posted transactions)
   ↓
6. Payroll Update (Finalize)
   ↓
7. Payment Disbursement (Cheque/Bank Transfer)
   ↓
8. Payment Processing (Print/Transfer)
```

## Implementation Priority

### Week 1: Core Transaction System
- Create transaction controller
- Implement transaction CRUD
- Build TransactionEntry page integration
- Build TransactionRegister page integration

### Week 2: Posting & Processing
- Implement post transactions logic
- Build PostTransactions page integration
- Build PostedTransactionRegister integration
- Create ProcessingStatus monitoring

### Week 3: Payment Systems
- Implement cheque management
- Build ChequePrinting integration
- Implement bank transfer system
- Build BankIntegrations pages

### Week 4: Advanced Features
- Implement advance payments
- Build AdvancePayment page integration
- Complete TimeKeeper integration
- Testing and refinement

## Key Considerations

1. **UI Preservation**: All existing UI components remain unchanged
2. **Data Relationships**: Maintain proper foreign key relationships
3. **Status Tracking**: Implement comprehensive status tracking
4. **Audit Trail**: Log all financial transactions
5. **Validation**: Strong validation on all financial data
6. **Security**: Role-based access control (ADMIN, FINANCE roles)
7. **Error Handling**: Comprehensive error handling and user feedback
8. **Performance**: Optimize queries for large datasets

## Next Steps

1. Create Prisma schema updates
2. Run migrations
3. Create backend controllers
4. Update API service
5. Integrate frontend pages
6. Test data flow
7. Deploy and monitor
