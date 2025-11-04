import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuthStore } from './stores/authStore';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import PendaftaranPage from './pages/PendaftaranPage';
import PatientDetailPage from './pages/PatientDetailPage';
import RawatJalanPage from './pages/RawatJalanPage';
import IGDPage from './pages/IGDPage';
import RawatInapPage from './pages/RawatInapPage';
import FarmasiPage from './pages/FarmasiPage';
import LabPage from './pages/LabPage';
import RadiologiPage from './pages/RadiologiPage';
import BillingPage from './pages/BillingPage';
import KlaimPage from './pages/KlaimPage';
import RujukanPage from './pages/RujukanPage';
import AdminPage from './pages/AdminPage';
import MutuPage from './pages/MutuPage';
import Layout from './components/Layout';
import './styles/global.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Layout>{children}</Layout>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/pendaftaran"
            element={
              <ProtectedRoute>
                <PendaftaranPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/pasien/:id"
            element={
              <ProtectedRoute>
                <PatientDetailPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/rawat-jalan"
            element={
              <ProtectedRoute>
                <RawatJalanPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/igd"
            element={
              <ProtectedRoute>
                <IGDPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/rawat-inap"
            element={
              <ProtectedRoute>
                <RawatInapPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/farmasi"
            element={
              <ProtectedRoute>
                <FarmasiPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/lab"
            element={
              <ProtectedRoute>
                <LabPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/radiologi"
            element={
              <ProtectedRoute>
                <RadiologiPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/billing"
            element={
              <ProtectedRoute>
                <BillingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/klaim"
            element={
              <ProtectedRoute>
                <KlaimPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/rujukan"
            element={
              <ProtectedRoute>
                <RujukanPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/mutu"
            element={
              <ProtectedRoute>
                <MutuPage />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
