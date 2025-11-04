# SIMRS+RME TNI AU - Single Patient View

Sistem Informasi Manajemen Rumah Sakit (SIMRS) terintegrasi dengan Rekam Medis Elektronik (RME) untuk TNI AU dengan fitur Single Patient View, integrasi HL7 FHIR, BPJS VClaim/INACBG, dan DICOM/VNA.

## 🎯 Fitur Utama

### 1. Single Patient View
- Semua data klinis & administratif pasien dalam satu layar
- Tab navigasi untuk: Demografi, Kunjungan, RME, Lab, Radiologi, Obat, Prosedur, Dokumen, Billing, Klaim
- Timeline longitudinal untuk riwayat medis pasien
- Banner alergi untuk keamanan pasien

### 2. Workflow-First Design
- **Pendaftaran**: Pencarian pasien fuzzy, verifikasi BPJS, pembuatan encounter
- **Triase IGD**: ESI (Emergency Severity Index), vital signs, prioritas
- **Rawat Jalan/Inap**: Antrian, SOAP editor, order set, clinical pathway
- **Penunjang**: Worklist lab/radiologi, input hasil, DICOM viewer
- **Farmasi**: e-Prescribing, verifikasi, dispensing, konseling
- **Billing**: Kalkulasi otomatis, split tagihan BPJS/pasien
- **Klaim**: Validasi ICD, grouper INA-CBG, submit VClaim

### 3. Integrasi Standar
- **HL7 FHIR R4**: Patient, Encounter, Observation, DiagnosticReport, MedicationRequest, Procedure, Claim, Condition, AllergyIntolerance
- **BPJS**: Eligibilitas, SEP, rujukan, klaim VClaim/INACBG
- **DICOM**: Link viewer (WADO-RS), metadata studi, key images

### 4. Keamanan & Kepatuhan
- RBAC (Role-Based Access Control) dengan 9 role
- Audit trail lengkap untuk semua tindakan klinis
- Enkripsi transit (TLS 1.2+), CSP, HSTS
- Consent management & break-glass
- PII/PHI masking

### 5. Performa & Keandalan
- Autosave RME setiap 5-10 detik
- Bundle splitting untuk optimasi loading
- Target TTFB < 800ms, LCP < 2.5s
- Offline queue (opsional) untuk IGD
- Error boundary per modul

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm atau yarn
- Backend API server (mockable)

### Installation

```bash
# Clone repository
git clone https://github.com/sobri3195/SIMRS-RME-TNI-AU-Single-Patient-View-.git
cd SIMRS-RME-TNI-AU-Single-Patient-View-

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Variables

Create `.env` file:

```env
VITE_API_URL=http://localhost:8080/api
VITE_FHIR_URL=http://localhost:8080/fhir
VITE_BPJS_URL=https://apijkn.bpjs-kesehatan.go.id/vclaim-rest/
VITE_DICOM_URL=http://localhost:8042
```

## 📁 Struktur Proyek

```
src/
├── components/          # Reusable UI components
│   └── Layout.tsx      # Main layout with navigation
├── pages/              # Page components
│   ├── LoginPage.tsx
│   ├── DashboardPage.tsx
│   ├── PendaftaranPage.tsx
│   ├── PatientDetailPage.tsx  # Single Patient View
│   ├── RawatJalanPage.tsx
│   ├── IGDPage.tsx
│   ├── RawatInapPage.tsx
│   ├── FarmasiPage.tsx
│   ├── LabPage.tsx
│   ├── RadiologiPage.tsx
│   ├── BillingPage.tsx
│   ├── KlaimPage.tsx
│   ├── RujukanPage.tsx
│   ├── AdminPage.tsx
│   └── MutuPage.tsx
├── services/           # API services
│   ├── api.ts         # Axios instance with interceptors
│   ├── authService.ts
│   ├── patientService.ts
│   ├── encounterService.ts
│   ├── bpjsService.ts
│   └── fhirService.ts
├── stores/             # Zustand state management
│   ├── authStore.ts
│   ├── patientStore.ts
│   └── encounterStore.ts
├── types/              # TypeScript types
│   ├── index.ts
│   └── fhir.ts        # FHIR resource types
├── styles/             # Global styles
│   └── global.css
├── App.tsx             # Root component with routing
└── main.tsx           # Entry point
```

## 🔐 Role-Based Access Control (RBAC)

| Role | Permissions |
|------|-------------|
| **Admin Sistem** | Full access, manajemen user/role, konfigurasi |
| **Pendaftaran** | Cari/buat pasien, verifikasi BPJS, buat encounter |
| **Perawat** | Vital signs, triase, asesmen awal, dokumentasi |
| **Dokter** | SOAP, diagnosis, order set, resep, resume medis |
| **Apoteker** | Verifikasi resep, dispensing, stok, konseling |
| **Laboran** | Worklist lab, input hasil, validasi |
| **Radiologi** | Worklist, laporan, DICOM, key images |
| **Kasir** | Billing, pembayaran, piutang |
| **Manajer Mutu** | Audit, indikator mutu, insiden keselamatan |

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `POST /api/auth/refresh` - Refresh token
- `GET /api/auth/me` - Get current user

### Patients
- `GET /api/patients/search` - Search patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create patient
- `PUT /api/patients/:id` - Update patient
- `GET /api/patients/check-duplicates` - Check duplicates

### Encounters
- `POST /api/encounters` - Create encounter
- `GET /api/encounters/:id` - Get encounter
- `GET /api/encounters?patientId=:id` - Get patient encounters
- `PATCH /api/encounters/:id/status` - Update status
- `GET /api/encounters/queue` - Get queue

### BPJS
- `GET /api/bpjs/eligibility` - Check eligibility
- `POST /api/bpjs/sep` - Create SEP
- `GET /api/bpjs/sep/:number` - Get SEP
- `DELETE /api/bpjs/sep/:number` - Delete SEP
- `GET /api/bpjs/referral/:number` - Get referral

### FHIR R4
- `GET /fhir/Patient/:id`
- `GET /fhir/Patient?identifier=:value`
- `POST /fhir/Patient`
- `GET /fhir/Encounter/:id`
- `POST /fhir/Encounter`
- `GET /fhir/Observation?patient=:id`
- `POST /fhir/Observation`
- `GET /fhir/DiagnosticReport?patient=:id`
- `POST /fhir/DiagnosticReport`
- `GET /fhir/MedicationRequest?patient=:id`
- `POST /fhir/MedicationRequest`
- `GET /fhir/Procedure?patient=:id`
- `POST /fhir/Procedure`
- `GET /fhir/Claim?patient=:id`
- `POST /fhir/Claim`
- `GET /fhir/Condition?patient=:id`
- `GET /fhir/AllergyIntolerance?patient=:id`

## 🎨 Design System

### Colors
- Primary: `#0066cc` (Blue)
- Secondary: `#00a86b` (Green)
- Danger: `#dc3545` (Red)
- Warning: `#ffc107` (Yellow)
- Info: `#17a2b8` (Cyan)
- Success: `#28a745` (Green)

### Components
- Buttons: Primary, Secondary, Success, Danger, Warning (with sizes: sm, md, lg)
- Forms: Input, Select, Textarea with validation
- Tables: Responsive with hover states
- Cards: Container with shadow
- Badges: Status indicators
- Alerts: Success, Danger, Warning, Info
- Modal: Overlay with header/body/footer
- Tabs: Navigation tabs
- Spinner: Loading indicator

### Accessibility
- WCAG 2.1 AA compliant
- ARIA labels
- Keyboard navigation
- Focus management
- Responsive font sizes

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run e2e tests
npm run test:e2e

# Run linter
npm run lint

# Format code
npm run format
```

## 📊 Performance Targets

- **TTFB**: < 800ms
- **LCP**: < 2.5s
- **FID**: < 100ms
- **CLS**: < 0.1
- **Bundle Size**: < 500KB (gzipped)

## 🔒 Security Checklist

- [x] TLS 1.2+ enforced
- [x] CSP (Content Security Policy) configured
- [x] HSTS enabled
- [x] Input sanitization
- [x] Rate limiting
- [x] JWT token authentication
- [x] RBAC/ABAC authorization
- [x] Audit trail for all actions
- [x] PII/PHI masking
- [x] Consent management
- [x] Break-glass access control

## 📝 Demo Credentials

| Username | Password | Role |
|----------|----------|------|
| admin | admin | Admin Sistem |
| dokter | dokter | Dokter |
| perawat | perawat | Perawat |
| apoteker | apoteker | Apoteker |
| laboran | laboran | Laboran |
| kasir | kasir | Kasir |

## 🚢 Deployment

### Production Build

```bash
npm run build
```

Output akan berada di folder `dist/`.

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
FROM nginx:alpine
COPY --from=0 /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 📖 Dokumentasi Lengkap

- [Architecture Overview](./docs/ARCHITECTURE.md)
- [API Documentation](./docs/API.md)
- [FHIR Mapping](./docs/FHIR_MAPPING.md)
- [BPJS Integration](./docs/BPJS_INTEGRATION.md)
- [DICOM Integration](./docs/DICOM_INTEGRATION.md)
- [Security Guidelines](./docs/SECURITY.md)
- [Rollout Plan](./docs/ROLLOUT_PLAN.md)

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

Copyright © 2024 TNI AU. All rights reserved.

## 👥 Team

- **Product Owner**: TNI AU
- **Tech Stack**: React 18, TypeScript, Vite, React Router, TanStack Query, Zustand
- **Standards**: HL7 FHIR R4, DICOM, ICD-10, ICD-9-CM, INA-CBG

## 📞 Support

For support and questions, please contact:
- Email: support@simrs-tni-au.mil.id
- Phone: +62-21-XXXXXXX

---

**Built with ❤️ for TNI AU**
