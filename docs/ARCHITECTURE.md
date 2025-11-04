# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Frontend (React)                        │
│  ┌────────────┐  ┌────────────┐  ┌────────────────────────┐ │
│  │   Pages    │  │ Components │  │   State Management     │ │
│  │            │  │            │  │  (Zustand + Query)     │ │
│  └────────────┘  └────────────┘  └────────────────────────┘ │
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              Services Layer (API Clients)              │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     API Gateway / BFF                        │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────────┐  │
│  │   Auth API   │  │  Patient API │  │  Encounter API  │  │
│  └──────────────┘  └──────────────┘  └─────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┼───────────────┐
              ▼               ▼               ▼
    ┌────────────────┐  ┌──────────┐  ┌─────────────┐
    │  FHIR Server   │  │   BPJS   │  │ DICOM/VNA   │
    │   (HAPI/etc)   │  │  VClaim  │  │   (PACS)    │
    └────────────────┘  └──────────┘  └─────────────┘
```

## Component Architecture

### 1. Presentation Layer (React Components)

#### Pages
- **LoginPage**: Authentication
- **DashboardPage**: KPI overview
- **PendaftaranPage**: Patient registration & encounter creation
- **PatientDetailPage**: Single Patient View (SPV)
- **Clinical Modules**: Rawat Jalan, IGD, Rawat Inap
- **Supporting Modules**: Lab, Radiologi, Farmasi
- **Finance Modules**: Billing, Klaim
- **Admin Modules**: Admin, Mutu

#### Layout
- **Layout Component**: Navigation, header, sidebar
- **Protected Route**: Authentication guard
- **Error Boundary**: Graceful error handling

### 2. State Management

#### Global State (Zustand)
- **authStore**: User authentication, permissions
- **patientStore**: Selected patient, search results
- **encounterStore**: Active encounter, recent encounters

#### Server State (TanStack Query)
- Automatic caching & invalidation
- Optimistic updates
- Retry & refetch strategies
- Background sync

### 3. Service Layer

#### API Services
- **api.ts**: Base Axios instance with interceptors
- **authService.ts**: Login, logout, token refresh
- **patientService.ts**: CRUD operations for patients
- **encounterService.ts**: Encounter management
- **bpjsService.ts**: BPJS VClaim integration
- **fhirService.ts**: FHIR R4 operations

### 4. Type System (TypeScript)

#### Domain Types
- Patient, Encounter, Order, Bill, Claim
- VitalSign, TriageAssessment, SOAP
- User, Role, Permission
- AuditLog, QualityIndicator

#### FHIR Types
- FHIRPatient, FHIREncounter, FHIRObservation
- FHIRDiagnosticReport, FHIRMedicationRequest
- FHIRProcedure, FHIRClaim
- FHIRCondition, FHIRAllergyIntolerance

## Data Flow

### 1. User Authentication Flow
```
User Input → LoginPage → authService.login()
  → API → JWT Token → authStore.login()
  → Navigate to Dashboard
```

### 2. Patient Registration Flow
```
Search Query → patientService.search()
  → Display Results → Select/Create Patient
  → encounterService.create()
  → BPJS Eligibility Check → Create Encounter
  → Navigate to Patient Detail (SPV)
```

### 3. Single Patient View (SPV) Flow
```
Patient ID → Load Patient Data
  ├─ patientService.getById()
  ├─ encounterService.getByPatient()
  ├─ fhirService.getAllergies()
  ├─ fhirService.getConditions()
  ├─ fhirService.getMedicationRequests()
  ├─ Lab/Radiology Orders
  └─ Billing & Claims
    → Display in Tabbed View
```

### 4. Clinical Documentation Flow
```
Doctor Input (SOAP) → Autosave (every 5-10s)
  → Order Set (Lab/Rad/Med) → Create FHIR Resources
  → Finalize → Encounter Status Update
  → Notify Downstream Services
```

### 5. BPJS Claim Flow
```
Encounter Data → Billing Calculation
  → Diagnosis Coding (ICD-10) → Procedure Coding (ICD-9-CM)
  → INA-CBG Grouper → Claim Validation
  → Submit to BPJS VClaim → Track Status
```

## Security Architecture

### 1. Authentication
- JWT-based authentication
- Token stored in Zustand persist (localStorage)
- Automatic token refresh
- Session timeout & idle lock

### 2. Authorization (RBAC)
```
User → Role → Permissions → Resource Access
```

### 3. API Security
- Bearer token in Authorization header
- CSRF protection
- Rate limiting per user/endpoint
- Input sanitization
- SQL injection prevention

### 4. Audit Trail
```
User Action → Capture Event
  → Log: User, Timestamp, Resource, Changes, IP
  → Store in Immutable Log
  → SIEM Integration
```

## Performance Optimization

### 1. Code Splitting
```javascript
// Lazy loading routes
const PatientDetailPage = lazy(() => import('./pages/PatientDetailPage'));
```

### 2. Bundle Splitting
- vendor.js: React, React Router, etc.
- query.js: TanStack Query
- forms.js: React Hook Form, Zod

### 3. Caching Strategy
- TanStack Query: 5 min stale time
- Patient data: Cache until mutation
- Encounter queue: Refetch every 30s

### 4. Optimistic Updates
```javascript
useMutation({
  mutationFn: updatePatient,
  onMutate: async (newData) => {
    // Cancel outgoing refetches
    await queryClient.cancelQueries(['patient', id]);
    // Snapshot previous value
    const previous = queryClient.getQueryData(['patient', id]);
    // Optimistically update
    queryClient.setQueryData(['patient', id], newData);
    return { previous };
  },
  onError: (err, newData, context) => {
    // Rollback on error
    queryClient.setQueryData(['patient', id], context.previous);
  },
});
```

## Integration Patterns

### 1. FHIR Integration
- RESTful API (application/fhir+json)
- Resource-based operations (CRUD)
- Search parameters
- Bundle for batch operations
- Async processing for large datasets

### 2. BPJS Integration
- REST API with ConsID & SecretKey
- Timestamp-based authentication
- Eligibility check before encounter
- SEP creation with validation
- Claim submission with status tracking

### 3. DICOM Integration
- WADO-RS for image retrieval
- DICOMweb for metadata
- External viewer integration (URL linking)
- Study Instance UID mapping
- Key images for quick review

## Scalability Considerations

### 1. Frontend
- Code splitting per module
- Lazy loading for routes
- Virtual scrolling for large lists
- Debouncing for search inputs
- Service worker for offline capability (optional)

### 2. API
- Pagination for list endpoints
- Filtering & sorting on server
- GraphQL for flexible queries (future)
- WebSocket for real-time updates (future)

### 3. Data
- Incremental loading
- Infinite scroll
- Background sync
- Conflict resolution for concurrent edits

## Monitoring & Observability

### 1. Frontend Metrics
- Page load time (TTFB, LCP, FID, CLS)
- JavaScript errors
- API latency
- User journey tracking

### 2. Application Metrics
- Active users
- Encounter creation rate
- Order processing time
- BPJS integration success rate
- DICOM viewer access

### 3. Business Metrics
- Patient registrations
- Bed occupancy rate (BOR)
- Average length of stay (LOS)
- Turn over time (TOT)
- TAT for lab/radiology
- TAT for pharmacy dispensing

## Deployment Architecture

### Development
```
Local Dev → Vite Dev Server (HMR)
  → Mock API Server
  → Local Storage for State
```

### Staging
```
Git Push → CI/CD Pipeline
  → Build & Test → Deploy to Staging
  → Integration Tests → Manual QA
```

### Production
```
Git Tag → CI/CD Pipeline
  → Build Optimized Bundle → Deploy to CDN/Server
  → Blue-Green Deployment → Smoke Tests
  → Monitor Metrics
```

### Infrastructure
```
┌─────────────┐
│   Nginx     │  (Load Balancer & Reverse Proxy)
└─────────────┘
      │
      ├──────────┐
      ▼          ▼
┌──────────┐  ┌──────────┐
│  App 1   │  │  App 2   │  (React App - Static Files)
└──────────┘  └──────────┘
      │
      ▼
┌──────────────────────┐
│   API Gateway/BFF    │
└──────────────────────┘
      │
      ├────────────┬────────────┐
      ▼            ▼            ▼
┌──────────┐  ┌────────┐  ┌──────────┐
│   FHIR   │  │  BPJS  │  │  DICOM   │
└──────────┘  └────────┘  └──────────┘
```

## Future Enhancements

1. **Real-time Collaboration**
   - WebSocket for multi-user editing
   - Conflict resolution UI
   - User presence indicators

2. **Advanced Analytics**
   - ML-based diagnosis suggestions
   - Predictive analytics for patient risk
   - Automated clinical decision support

3. **Mobile App**
   - React Native for iOS/Android
   - Offline-first architecture
   - Barcode scanning for medications

4. **Telemedicine**
   - Video consultation integration
   - Remote patient monitoring
   - Digital signatures for prescriptions

5. **Interoperability**
   - HL7 v2 messaging
   - CDA (Clinical Document Architecture)
   - IHE profiles (PIX, PDQ, XDS)
