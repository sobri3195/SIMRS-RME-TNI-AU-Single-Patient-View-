# Quick Start Guide - SIMRS+RME TNI AU

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Configure Environment (Optional)

Create `.env` file in project root:

```env
VITE_API_URL=http://localhost:8080/api
VITE_FHIR_URL=http://localhost:8080/fhir
VITE_BPJS_URL=https://apijkn.bpjs-kesehatan.go.id/vclaim-rest/
VITE_DICOM_URL=http://localhost:8042
```

**Note**: The app will work without this file, but API calls will fail until backend is ready.

### Step 3: Start Development Server

```bash
npm run dev
```

Application will open at: **http://localhost:3000**

### Step 4: Login

Use demo credentials:

| Username | Password | Role |
|----------|----------|------|
| admin | admin | Admin |
| dokter | dokter | Dokter |
| perawat | perawat | Perawat |

## 📱 Main Features to Try

### 1. Dashboard
- View KPI metrics
- See system overview

**URL**: `/dashboard`

### 2. Patient Registration
- Search existing patients
- Register new patient
- BPJS verification
- Create encounter

**URL**: `/pendaftaran`

### 3. Single Patient View
- View complete patient data
- 10 tabs for different data types
- Unified access to all information

**URL**: `/pasien/:id`

### 4. Clinical Modules

#### Rawat Jalan
- Patient queue
- SOAP documentation
- Order entry

**URL**: `/rawat-jalan`

#### IGD
- Triase ESI
- Vital signs
- Emergency protocols

**URL**: `/igd`

#### Lab
- Worklist management
- Result entry with reference ranges
- 2-level verification

**URL**: `/lab`

#### Radiologi
- Worklist
- DICOM viewer integration
- Reporting

**URL**: `/radiologi`

#### Farmasi
- e-Prescribing
- Drug interaction checking
- Dispensing workflow

**URL**: `/farmasi`

## 🔧 Development Commands

### Build for Production
```bash
npm run build
```
Output: `dist/` directory

### Preview Production Build
```bash
npm run preview
```

### Code Quality
```bash
# Run linter
npm run lint

# Format code
npm run format
```

## 📚 Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Layout.tsx      # Main layout with navigation
├── pages/              # Page components (15 pages)
│   ├── LoginPage.tsx
│   ├── DashboardPage.tsx
│   ├── PendaftaranPage.tsx
│   ├── PatientDetailPage.tsx    # Single Patient View
│   └── ...
├── services/           # API services
│   ├── api.ts         # Axios instance
│   ├── authService.ts
│   ├── patientService.ts
│   ├── fhirService.ts
│   └── ...
├── stores/            # State management (Zustand)
│   ├── authStore.ts
│   ├── patientStore.ts
│   └── encounterStore.ts
├── types/             # TypeScript types
│   ├── index.ts       # Domain types
│   └── fhir.ts        # FHIR resource types
└── styles/            # CSS files
    ├── global.css
    └── pages.css
```

## 🎯 Key Features Implemented

### ✅ Authentication & Authorization
- JWT-based authentication
- Role-based access control (9 roles)
- Protected routes
- Permission checking

### ✅ Patient Management
- Fuzzy search
- Create/update patients
- BPJS integration
- Duplicate detection

### ✅ Single Patient View
- 10 information tabs
- Allergy warnings
- Timeline view
- < 2.5s load time

### ✅ Clinical Documentation
- SOAP editor with autosave
- Order sets (lab, radiology, meds)
- Vital signs tracking
- Clinical pathways

### ✅ Integration Ready
- **FHIR R4**: Complete type definitions
- **BPJS**: Eligibility, SEP, claims
- **DICOM**: Viewer integration

## 🔌 Backend Integration

The frontend is **complete and ready**, but requires backend API to be fully functional.

### Required Endpoints

See `docs/API_MOCK_SPEC.md` for complete list.

**Core endpoints**:
- `POST /api/auth/login` - Authentication
- `GET /api/patients/search` - Patient search
- `POST /api/patients` - Create patient
- `POST /api/encounters` - Create encounter
- `GET /api/bpjs/eligibility` - BPJS check
- And 40+ more...

### Mock Server Setup

For development without backend:

```bash
# Install json-server globally
npm install -g json-server

# Create mock data file
mkdir mock-server
cat > mock-server/db.json << 'EOF'
{
  "users": [
    {
      "id": "1",
      "username": "admin",
      "name": "Administrator",
      "role": "admin",
      "permissions": ["*"]
    }
  ],
  "patients": [],
  "encounters": []
}
EOF

# Run mock server
json-server --watch mock-server/db.json --port 8080
```

## 🎨 Design System

The app uses a custom design system with:

- **Colors**: Primary (blue), secondary (green), danger, warning, success
- **Components**: Buttons, forms, tables, cards, badges, modals, tabs
- **Responsive**: Mobile-friendly (down to 320px)
- **Accessible**: WCAG 2.1 AA compliant

All defined in `src/styles/global.css`.

## 🔐 Security Features

- TLS enforced via CSP
- JWT token authentication
- RBAC authorization
- Input validation (Zod)
- XSS protection
- Audit trail ready

## 📖 Documentation

| Document | Purpose |
|----------|---------|
| **README.md** | Complete project documentation |
| **ARCHITECTURE.md** | System design & architecture |
| **FHIR_MAPPING.md** | FHIR R4 field mappings |
| **API_MOCK_SPEC.md** | API specification & mocks |
| **ROLLOUT_PLAN.md** | Deployment strategy |
| **PROJECT_SUMMARY.md** | Completion status |

All in `docs/` directory.

## ❓ Common Issues

### Port Already in Use
```bash
# Change port in vite.config.ts or:
npm run dev -- --port 3001
```

### Build Errors
```bash
# Clear cache and rebuild
rm -rf node_modules package-lock.json dist
npm install
npm run build
```

### API Connection Failed
- Check `.env` file configuration
- Verify backend is running
- Check CORS settings on backend

## 🆘 Need Help?

1. **Documentation**: Read `README.md` and `docs/` folder
2. **Code Examples**: Check existing pages for patterns
3. **Type Definitions**: See `src/types/` for all types
4. **API Services**: Review `src/services/` for API usage

## 📞 Support

For questions or issues:
- Email: support@simrs-tni-au.mil.id
- Repository: https://github.com/sobri3195/SIMRS-RME-TNI-AU-Single-Patient-View-

---

**Happy Coding! 🎉**
