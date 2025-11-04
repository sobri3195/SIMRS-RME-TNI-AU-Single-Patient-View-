import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { patientService } from '@/services/patientService';
import { encounterService } from '@/services/encounterService';
import { fhirService } from '@/services/fhirService';
import api from '@/services/api';
import { Order, Bill } from '@/types';
import './PatientDetailPage.css';

type TabType = 'demografi' | 'kunjungan' | 'rme' | 'lab' | 'radiologi' | 'obat' | 'prosedur' | 'dokumen' | 'billing' | 'klaim';

export default function PatientDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<TabType>('demografi');

  const { data: patient, isLoading: isLoadingPatient } = useQuery({
    queryKey: ['patient', id],
    queryFn: () => patientService.getById(id!),
    enabled: !!id,
  });

  const { data: encounters } = useQuery({
    queryKey: ['encounters', id],
    queryFn: () => encounterService.getByPatient(id!),
    enabled: !!id,
  });

  const { data: allergies } = useQuery({
    queryKey: ['allergies', id],
    queryFn: () => fhirService.getAllergies(`Patient/${id}`),
    enabled: !!id,
  });

  const { data: conditions } = useQuery({
    queryKey: ['conditions', id],
    queryFn: () => fhirService.getConditions(`Patient/${id}`),
    enabled: !!id,
  });

  const { data: medications } = useQuery({
    queryKey: ['medications', id],
    queryFn: () => fhirService.getMedicationRequests(`Patient/${id}`),
    enabled: !!id,
  });

  const { data: labResults } = useQuery({
    queryKey: ['lab-results', id],
    queryFn: async () => {
      const response = await api.get<Order[]>('/orders', {
        params: { patientId: id, type: 'lab' },
      });
      return response.data;
    },
    enabled: !!id,
  });

  const { data: radiologyResults } = useQuery({
    queryKey: ['radiology-results', id],
    queryFn: async () => {
      const response = await api.get<Order[]>('/orders', {
        params: { patientId: id, type: 'radiologi' },
      });
      return response.data;
    },
    enabled: !!id,
  });

  const { data: bills } = useQuery({
    queryKey: ['bills', id],
    queryFn: async () => {
      const response = await api.get<Bill[]>('/bills', {
        params: { patientId: id },
      });
      return response.data;
    },
    enabled: !!id,
  });

  if (isLoadingPatient) {
    return (
      <div className="loading">
        <div className="spinner" />
      </div>
    );
  }

  if (!patient) {
    return <div className="empty-state">Pasien tidak ditemukan</div>;
  }

  return (
    <div className="patient-detail-page">
      <div className="patient-header card">
        <div className="patient-basic-info">
          <div className="patient-avatar">
            <div className="avatar-placeholder">
              {patient.name.charAt(0).toUpperCase()}
            </div>
          </div>
          <div className="patient-details">
            <h1>{patient.name}</h1>
            <div className="patient-meta">
              <span>No. RM: {patient.medicalRecordNumber}</span>
              <span>•</span>
              <span>{patient.gender === 'male' ? 'Laki-laki' : 'Perempuan'}</span>
              <span>•</span>
              <span>{patient.birthDate}</span>
              {patient.bpjsNumber && (
                <>
                  <span>•</span>
                  <span>BPJS: {patient.bpjsNumber}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {allergies && allergies.length > 0 && (
          <div className="allergy-banner">
            <strong>⚠️ Alergi:</strong> {allergies.map((a) => a.code?.text || 'Unknown').join(', ')}
          </div>
        )}
      </div>

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'demografi' ? 'active' : ''}`}
          onClick={() => setActiveTab('demografi')}
        >
          Demografi
        </button>
        <button
          className={`tab ${activeTab === 'kunjungan' ? 'active' : ''}`}
          onClick={() => setActiveTab('kunjungan')}
        >
          Kunjungan ({encounters?.length || 0})
        </button>
        <button
          className={`tab ${activeTab === 'rme' ? 'active' : ''}`}
          onClick={() => setActiveTab('rme')}
        >
          RME
        </button>
        <button
          className={`tab ${activeTab === 'lab' ? 'active' : ''}`}
          onClick={() => setActiveTab('lab')}
        >
          Lab ({labResults?.length || 0})
        </button>
        <button
          className={`tab ${activeTab === 'radiologi' ? 'active' : ''}`}
          onClick={() => setActiveTab('radiologi')}
        >
          Radiologi ({radiologyResults?.length || 0})
        </button>
        <button
          className={`tab ${activeTab === 'obat' ? 'active' : ''}`}
          onClick={() => setActiveTab('obat')}
        >
          Obat ({medications?.length || 0})
        </button>
        <button
          className={`tab ${activeTab === 'prosedur' ? 'active' : ''}`}
          onClick={() => setActiveTab('prosedur')}
        >
          Prosedur
        </button>
        <button
          className={`tab ${activeTab === 'dokumen' ? 'active' : ''}`}
          onClick={() => setActiveTab('dokumen')}
        >
          Dokumen
        </button>
        <button
          className={`tab ${activeTab === 'billing' ? 'active' : ''}`}
          onClick={() => setActiveTab('billing')}
        >
          Billing
        </button>
        <button
          className={`tab ${activeTab === 'klaim' ? 'active' : ''}`}
          onClick={() => setActiveTab('klaim')}
        >
          Klaim
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'demografi' && (
          <div className="card">
            <h3>Informasi Demografi</h3>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Nama Lengkap</span>
                <span className="info-value">{patient.name}</span>
              </div>
              <div className="info-item">
                <span className="info-label">No. Rekam Medis</span>
                <span className="info-value">{patient.medicalRecordNumber}</span>
              </div>
              <div className="info-item">
                <span className="info-label">NIK</span>
                <span className="info-value">{patient.nationalId || '-'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">No. BPJS</span>
                <span className="info-value">{patient.bpjsNumber || '-'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Jenis Kelamin</span>
                <span className="info-value">{patient.gender === 'male' ? 'Laki-laki' : 'Perempuan'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Tanggal Lahir</span>
                <span className="info-value">{patient.birthDate}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Golongan Darah</span>
                <span className="info-value">{patient.bloodType || '-'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Status Pernikahan</span>
                <span className="info-value">{patient.maritalStatus || '-'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">No. Telepon</span>
                <span className="info-value">{patient.phone || '-'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Email</span>
                <span className="info-value">{patient.email || '-'}</span>
              </div>
              <div className="info-item full-width">
                <span className="info-label">Alamat</span>
                <span className="info-value">{patient.address || '-'}</span>
              </div>
              {patient.emergencyContact && (
                <>
                  <div className="info-item">
                    <span className="info-label">Kontak Darurat</span>
                    <span className="info-value">{patient.emergencyContact.name}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Hubungan</span>
                    <span className="info-value">{patient.emergencyContact.relationship}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Telepon Darurat</span>
                    <span className="info-value">{patient.emergencyContact.phone}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {activeTab === 'kunjungan' && (
          <div className="card">
            <h3>Riwayat Kunjungan</h3>
            {encounters && encounters.length > 0 ? (
              <table className="table">
                <thead>
                  <tr>
                    <th>No. Kunjungan</th>
                    <th>Tanggal</th>
                    <th>Jenis</th>
                    <th>Poliklinik</th>
                    <th>Dokter</th>
                    <th>Status</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {encounters.map((enc) => (
                    <tr key={enc.id}>
                      <td>{enc.encounterNumber}</td>
                      <td>{new Date(enc.admissionDate).toLocaleDateString('id-ID')}</td>
                      <td>
                        <span className="badge badge-info">{enc.type}</span>
                      </td>
                      <td>{enc.departmentName}</td>
                      <td>{enc.doctorName || '-'}</td>
                      <td>
                        <span className={`badge badge-${getStatusColor(enc.status)}`}>
                          {enc.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">Detail</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-state">Belum ada kunjungan</div>
            )}
          </div>
        )}

        {activeTab === 'rme' && (
          <div className="card">
            <h3>Rekam Medis Elektronik</h3>
            {conditions && conditions.length > 0 ? (
              <div className="condition-list">
                <h4>Diagnosis</h4>
                {conditions.map((condition) => (
                  <div key={condition.id} className="condition-item">
                    <strong>{condition.code.text}</strong>
                    <div className="text-sm text-gray">
                      {condition.recordedDate && new Date(condition.recordedDate).toLocaleDateString('id-ID')}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">Belum ada data diagnosis</div>
            )}
          </div>
        )}

        {activeTab === 'lab' && (
          <div className="card">
            <h3>Hasil Lab</h3>
            {labResults && labResults.length > 0 ? (
              <table className="table">
                <thead>
                  <tr>
                    <th>Tanggal</th>
                    <th>Pemeriksaan</th>
                    <th>Status</th>
                    <th>Dokter</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {labResults.map((order) => (
                    <tr key={order.id}>
                      <td>{new Date(order.orderedDateTime).toLocaleDateString('id-ID')}</td>
                      <td>{order.orderableName}</td>
                      <td>
                        <span className={`badge badge-${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>{order.orderedBy}</td>
                      <td>
                        <button className="btn btn-sm btn-primary">Lihat Hasil</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-state">Belum ada hasil lab</div>
            )}
          </div>
        )}

        {activeTab === 'radiologi' && (
          <div className="card">
            <h3>Hasil Radiologi</h3>
            {radiologyResults && radiologyResults.length > 0 ? (
              <table className="table">
                <thead>
                  <tr>
                    <th>Tanggal</th>
                    <th>Pemeriksaan</th>
                    <th>Status</th>
                    <th>Dokter</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {radiologyResults.map((order) => (
                    <tr key={order.id}>
                      <td>{new Date(order.orderedDateTime).toLocaleDateString('id-ID')}</td>
                      <td>{order.orderableName}</td>
                      <td>
                        <span className={`badge badge-${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>{order.orderedBy}</td>
                      <td>
                        <button className="btn btn-sm btn-primary">Lihat DICOM</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-state">Belum ada hasil radiologi</div>
            )}
          </div>
        )}

        {activeTab === 'obat' && (
          <div className="card">
            <h3>Riwayat Obat</h3>
            {medications && medications.length > 0 ? (
              <table className="table">
                <thead>
                  <tr>
                    <th>Tanggal</th>
                    <th>Obat</th>
                    <th>Dosis</th>
                    <th>Status</th>
                    <th>Dokter</th>
                  </tr>
                </thead>
                <tbody>
                  {medications.map((med) => (
                    <tr key={med.id}>
                      <td>{med.authoredOn && new Date(med.authoredOn).toLocaleDateString('id-ID')}</td>
                      <td>{med.medicationCodeableConcept?.text || '-'}</td>
                      <td>{med.dosageInstruction?.[0]?.text || '-'}</td>
                      <td>
                        <span className={`badge badge-${getStatusColor(med.status)}`}>
                          {med.status}
                        </span>
                      </td>
                      <td>{med.requester?.reference || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-state">Belum ada riwayat obat</div>
            )}
          </div>
        )}

        {activeTab === 'billing' && (
          <div className="card">
            <h3>Riwayat Billing</h3>
            {bills && bills.length > 0 ? (
              <table className="table">
                <thead>
                  <tr>
                    <th>No. Tagihan</th>
                    <th>Tanggal</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {bills.map((bill) => (
                    <tr key={bill.id}>
                      <td>{bill.billNumber}</td>
                      <td>{new Date(bill.createdDateTime).toLocaleDateString('id-ID')}</td>
                      <td>Rp {bill.total.toLocaleString('id-ID')}</td>
                      <td>
                        <span className={`badge badge-${getStatusColor(bill.status)}`}>
                          {bill.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">Detail</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-state">Belum ada tagihan</div>
            )}
          </div>
        )}

        {(activeTab === 'prosedur' || activeTab === 'dokumen' || activeTab === 'klaim') && (
          <div className="card">
            <div className="empty-state">Modul {activeTab} dalam pengembangan</div>
          </div>
        )}
      </div>
    </div>
  );
}

function getStatusColor(status: string): string {
  const statusColors: Record<string, string> = {
    completed: 'success',
    finished: 'success',
    final: 'success',
    paid: 'success',
    'in-progress': 'info',
    pending: 'warning',
    cancelled: 'danger',
    rejected: 'danger',
  };
  return statusColors[status] || 'gray';
}
