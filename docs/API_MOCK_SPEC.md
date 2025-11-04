# API Mock Specification

## Mock Server Setup

For development and testing, use a mock server with the following endpoints.

### Mock Data Files

Create `mock-server/` directory with the following files:

#### `mock-server/db.json`

```json
{
  "users": [
    {
      "id": "1",
      "username": "admin",
      "password": "admin",
      "name": "Administrator",
      "role": "admin",
      "permissions": ["*"]
    },
    {
      "id": "2",
      "username": "dokter",
      "password": "dokter",
      "name": "Dr. Demo",
      "role": "dokter",
      "permissions": ["read:patient", "write:soap", "write:order"]
    }
  ],
  "patients": [
    {
      "id": "patient-001",
      "medicalRecordNumber": "RM-001",
      "nationalId": "3201234567890001",
      "bpjsNumber": "0001234567890",
      "name": "Demo Pasien 1",
      "gender": "male",
      "birthDate": "1980-01-01",
      "phone": "+62812345678",
      "address": "Jl. Sudirman No. 123, Jakarta",
      "allergies": []
    }
  ],
  "encounters": [],
  "orders": [],
  "bills": []
}
```

#### Running Mock Server

```bash
# Install json-server
npm install -g json-server

# Run mock server
json-server --watch mock-server/db.json --port 8080 --routes mock-server/routes.json
```

### Authentication Mock

```javascript
// POST /api/auth/login
// Request:
{
  "username": "admin",
  "password": "admin"
}

// Response:
{
  "user": {
    "id": "1",
    "username": "admin",
    "name": "Administrator",
    "role": "admin",
    "permissions": ["*"]
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Patient Endpoints

```javascript
// GET /api/patients/search?query=demo
[
  {
    "id": "patient-001",
    "medicalRecordNumber": "RM-001",
    "name": "Demo Pasien 1",
    "birthDate": "1980-01-01",
    "gender": "male"
  }
]

// GET /api/patients/:id
{
  "id": "patient-001",
  "medicalRecordNumber": "RM-001",
  "name": "Demo Pasien 1",
  // ... full patient data
}

// POST /api/patients
// Request body: PatientCreateRequest
// Response: Created patient
```

### BPJS Mock

```javascript
// GET /api/bpjs/eligibility?cardNumber=0001234567890&date=2024-01-15
{
  "cardNumber": "0001234567890",
  "name": "Demo Pasien 1",
  "gender": "male",
  "birthDate": "1980-01-01",
  "insuranceClass": "1",
  "insuranceType": "PBI",
  "providerName": "RS TNI AU",
  "isActive": true,
  "remainingQuota": 12
}

// POST /api/bpjs/sep
// Request: BPJSSEPRequest
// Response: BPJSSEPResponse with SEP number
```

### Dashboard Stats Mock

```javascript
// GET /api/dashboard/stats
{
  "totalPatients": 1250,
  "todayEncounters": 45,
  "activeInpatients": 32,
  "pendingLabs": 12,
  "pendingRadiology": 8,
  "pendingPharmacy": 15,
  "bedOccupancyRate": 72,
  "averageWaitTime": 35
}
```

## Postman Collection

Create a Postman collection with all endpoints for testing:

### Collection Structure

```
SIMRS API
├── Auth
│   ├── Login
│   ├── Logout
│   └── Get Current User
├── Patients
│   ├── Search Patients
│   ├── Get Patient by ID
│   ├── Create Patient
│   └── Update Patient
├── Encounters
│   ├── Create Encounter
│   ├── Get Encounter
│   └── Get Queue
├── BPJS
│   ├── Check Eligibility
│   ├── Create SEP
│   └── Get SEP
└── Dashboard
    └── Get Stats
```

### Environment Variables

```json
{
  "baseUrl": "http://localhost:8080",
  "token": "{{token}}"
}
```

## Testing Scenarios

### Scenario 1: Patient Registration
1. Login as pendaftaran
2. Search patient by name
3. If not found, create new patient
4. Check BPJS eligibility
5. Create encounter

### Scenario 2: Clinical Documentation
1. Login as dokter
2. Get queue for department
3. Select patient from queue
4. Create SOAP note
5. Create orders (lab, radiology, medication)
6. Finalize encounter

### Scenario 3: Lab Workflow
1. Login as laboran
2. Get lab worklist
3. Accept order
4. Input results
5. Verify and publish

### Scenario 4: Billing & Claim
1. Login as kasir
2. Get pending bills
3. Calculate bill items
4. Process payment
5. Create BPJS claim
6. Submit claim
