import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { encounterService } from '@/services/encounterService';
import { Encounter } from '@/types';

export default function RawatJalanPage() {
  const navigate = useNavigate();

  const { data: queue, isLoading } = useQuery({
    queryKey: ['rawat-jalan-queue'],
    queryFn: () => encounterService.getQueue('poli-umum'),
    refetchInterval: 30000,
  });

  const handleCallPatient = (encounter: Encounter) => {
    navigate(`/pasien/${encounter.patientId}?encounter=${encounter.id}`);
  };

  if (isLoading) {
    return (
      <div className="loading">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="rawat-jalan-page">
      <div className="page-header">
        <h1>Rawat Jalan</h1>
        <p className="text-gray">Antrian Poliklinik</p>
      </div>

      <div className="card">
        <h3>Antrian Hari Ini</h3>
        {queue && queue.length > 0 ? (
          <table className="table">
            <thead>
              <tr>
                <th>No. Antrian</th>
                <th>No. RM</th>
                <th>Nama Pasien</th>
                <th>Poliklinik</th>
                <th>Dokter</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {queue.map((enc) => (
                <tr key={enc.id}>
                  <td><strong>{enc.queueNumber}</strong></td>
                  <td>{enc.patientId}</td>
                  <td>Pasien {enc.id}</td>
                  <td>{enc.departmentName}</td>
                  <td>{enc.doctorName || '-'}</td>
                  <td>
                    <span className={`badge badge-${getStatusColor(enc.status)}`}>
                      {enc.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => handleCallPatient(enc)}
                    >
                      Panggil
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">Tidak ada antrian</div>
        )}
      </div>

      <div className="card">
        <h3>SOAP Editor</h3>
        <div className="soap-form">
          <div className="form-group">
            <label className="form-label">Subjective (Keluhan Pasien)</label>
            <textarea className="form-textarea" rows={4} placeholder="Keluhan utama dan anamnesis..." />
          </div>
          <div className="form-group">
            <label className="form-label">Objective (Pemeriksaan Fisik)</label>
            <textarea className="form-textarea" rows={4} placeholder="Hasil pemeriksaan fisik..." />
          </div>
          <div className="form-group">
            <label className="form-label">Assessment (Diagnosis)</label>
            <textarea className="form-textarea" rows={3} placeholder="Diagnosis dan penilaian klinis..." />
          </div>
          <div className="form-group">
            <label className="form-label">Plan (Rencana Terapi)</label>
            <textarea className="form-textarea" rows={3} placeholder="Rencana tindakan dan pengobatan..." />
          </div>
          <div className="form-actions">
            <button className="btn btn-secondary">Simpan Draft</button>
            <button className="btn btn-primary">Simpan & Finalisasi</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function getStatusColor(status: string): string {
  const statusColors: Record<string, string> = {
    arrived: 'info',
    triaged: 'warning',
    'in-progress': 'warning',
    finished: 'success',
    cancelled: 'danger',
  };
  return statusColors[status] || 'gray';
}
