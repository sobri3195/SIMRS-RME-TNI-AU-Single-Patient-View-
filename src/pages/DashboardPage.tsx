import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '@/stores/authStore';
import api from '@/services/api';
import './DashboardPage.css';

interface DashboardStats {
  totalPatients: number;
  todayEncounters: number;
  activeInpatients: number;
  pendingLabs: number;
  pendingRadiology: number;
  pendingPharmacy: number;
  bedOccupancyRate: number;
  averageWaitTime: number;
}

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);

  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const response = await api.get<DashboardStats>('/dashboard/stats');
      return response.data;
    },
  });

  if (isLoading) {
    return (
      <div className="loading">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p className="text-gray">Selamat datang, {user?.name}</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card card">
          <div className="stat-label">Total Pasien</div>
          <div className="stat-value">{stats?.totalPatients || 0}</div>
        </div>

        <div className="stat-card card">
          <div className="stat-label">Kunjungan Hari Ini</div>
          <div className="stat-value">{stats?.todayEncounters || 0}</div>
        </div>

        <div className="stat-card card">
          <div className="stat-label">Pasien Rawat Inap</div>
          <div className="stat-value">{stats?.activeInpatients || 0}</div>
        </div>

        <div className="stat-card card">
          <div className="stat-label">BOR</div>
          <div className="stat-value">{stats?.bedOccupancyRate || 0}%</div>
        </div>

        <div className="stat-card card">
          <div className="stat-label">Lab Pending</div>
          <div className="stat-value">{stats?.pendingLabs || 0}</div>
        </div>

        <div className="stat-card card">
          <div className="stat-label">Radiologi Pending</div>
          <div className="stat-value">{stats?.pendingRadiology || 0}</div>
        </div>

        <div className="stat-card card">
          <div className="stat-label">Farmasi Pending</div>
          <div className="stat-value">{stats?.pendingPharmacy || 0}</div>
        </div>

        <div className="stat-card card">
          <div className="stat-label">Rata-rata Waktu Tunggu</div>
          <div className="stat-value">{stats?.averageWaitTime || 0} min</div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="card">
          <h3>Informasi Penting</h3>
          <ul className="info-list">
            <li>Sistem terintegrasi dengan HL7 FHIR</li>
            <li>Dukungan BPJS VClaim & INACBG</li>
            <li>Integrasi DICOM untuk radiologi</li>
            <li>Single Patient View untuk kemudahan akses data pasien</li>
          </ul>
        </div>

        <div className="card">
          <h3>Panduan Cepat</h3>
          <ul className="info-list">
            <li>
              <strong>Pendaftaran:</strong> Cari pasien atau daftarkan pasien baru
            </li>
            <li>
              <strong>Rawat Jalan:</strong> Lihat antrian dan kelola kunjungan pasien
            </li>
            <li>
              <strong>RME:</strong> Akses rekam medis elektronik pasien
            </li>
            <li>
              <strong>Order:</strong> Buat order lab, radiologi, atau resep obat
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
