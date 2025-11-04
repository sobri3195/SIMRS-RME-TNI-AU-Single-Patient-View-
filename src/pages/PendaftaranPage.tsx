import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { patientService, PatientCreateRequest } from '@/services/patientService';
import { encounterService, EncounterCreateRequest } from '@/services/encounterService';
import { bpjsService } from '@/services/bpjsService';
import { Patient } from '@/types';
import './PendaftaranPage.css';

export default function PendaftaranPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [showNewPatientForm, setShowNewPatientForm] = useState(false);
  const [bpjsEligibility, setBpjsEligibility] = useState<{
    isActive: boolean;
    insuranceClass: string;
    providerName: string;
  } | null>(null);

  const { data: searchResults, isLoading: isSearching } = useQuery({
    queryKey: ['patients-search', searchQuery],
    queryFn: () => patientService.search({ query: searchQuery }),
    enabled: searchQuery.length > 2,
  });

  const createPatientMutation = useMutation({
    mutationFn: (data: PatientCreateRequest) => patientService.create(data),
    onSuccess: (patient) => {
      queryClient.invalidateQueries({ queryKey: ['patients-search'] });
      setSelectedPatient(patient);
      setShowNewPatientForm(false);
    },
  });

  const createEncounterMutation = useMutation({
    mutationFn: (data: EncounterCreateRequest) => encounterService.create(data),
    onSuccess: (encounter) => {
      navigate(`/pasien/${encounter.patientId}?encounter=${encounter.id}`);
    },
  });

  const { register: registerPatient, handleSubmit: handleSubmitPatient } = useForm<PatientCreateRequest>();
  const { register: registerEncounter, handleSubmit: handleSubmitEncounter } = useForm<EncounterCreateRequest>();

  const handleCheckBPJS = async (cardNumber: string) => {
    try {
      const result = await bpjsService.checkEligibility(cardNumber, new Date().toISOString().split('T')[0]);
      setBpjsEligibility(result);
    } catch {
      alert('Gagal memeriksa eligibilitas BPJS');
    }
  };

  const onSubmitPatient = (data: PatientCreateRequest) => {
    createPatientMutation.mutate(data);
  };

  const onSubmitEncounter = (data: EncounterCreateRequest) => {
    if (!selectedPatient) return;
    createEncounterMutation.mutate({
      ...data,
      patientId: selectedPatient.id,
    });
  };

  return (
    <div className="pendaftaran-page">
      <div className="page-header">
        <h1>Pendaftaran Pasien</h1>
      </div>

      <div className="card search-section">
        <h3>Cari Pasien</h3>
        <div className="search-form">
          <input
            type="text"
            className="form-input"
            placeholder="Cari berdasarkan nama, No. RM, NIK, atau No. BPJS..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            className="btn btn-primary"
            onClick={() => setShowNewPatientForm(true)}
          >
            Pasien Baru
          </button>
        </div>

        {isSearching && <div className="loading"><div className="spinner" /></div>}

        {searchResults && searchResults.length > 0 && (
          <div className="search-results">
            <table className="table">
              <thead>
                <tr>
                  <th>No. RM</th>
                  <th>Nama</th>
                  <th>Tanggal Lahir</th>
                  <th>Jenis Kelamin</th>
                  <th>No. BPJS</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {searchResults.map((patient) => (
                  <tr key={patient.id}>
                    <td>{patient.medicalRecordNumber}</td>
                    <td>{patient.name}</td>
                    <td>{patient.birthDate}</td>
                    <td>{patient.gender === 'male' ? 'Laki-laki' : 'Perempuan'}</td>
                    <td>{patient.bpjsNumber || '-'}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => setSelectedPatient(patient)}
                      >
                        Pilih
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showNewPatientForm && (
        <div className="card">
          <div className="card-header">
            <h3>Data Pasien Baru</h3>
            <button
              className="btn btn-sm btn-secondary"
              onClick={() => setShowNewPatientForm(false)}
            >
              Batal
            </button>
          </div>
          <form onSubmit={handleSubmitPatient(onSubmitPatient)} className="patient-form">
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Nama Lengkap *</label>
                <input type="text" className="form-input" {...registerPatient('name', { required: true })} />
              </div>
              <div className="form-group">
                <label className="form-label">Jenis Kelamin *</label>
                <select className="form-select" {...registerPatient('gender', { required: true })}>
                  <option value="">Pilih</option>
                  <option value="male">Laki-laki</option>
                  <option value="female">Perempuan</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Tanggal Lahir *</label>
                <input type="date" className="form-input" {...registerPatient('birthDate', { required: true })} />
              </div>
              <div className="form-group">
                <label className="form-label">NIK</label>
                <input type="text" className="form-input" {...registerPatient('nationalId')} />
              </div>
              <div className="form-group">
                <label className="form-label">No. BPJS</label>
                <input type="text" className="form-input" {...registerPatient('bpjsNumber')} />
              </div>
              <div className="form-group">
                <label className="form-label">No. Telepon</label>
                <input type="tel" className="form-input" {...registerPatient('phone')} />
              </div>
              <div className="form-group full-width">
                <label className="form-label">Alamat</label>
                <textarea className="form-textarea" {...registerPatient('address')} rows={3} />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" disabled={createPatientMutation.isPending}>
              {createPatientMutation.isPending ? 'Menyimpan...' : 'Simpan Pasien'}
            </button>
          </form>
        </div>
      )}

      {selectedPatient && (
        <div className="card">
          <h3>Buat Kunjungan Baru</h3>
          <div className="patient-info">
            <div><strong>Nama:</strong> {selectedPatient.name}</div>
            <div><strong>No. RM:</strong> {selectedPatient.medicalRecordNumber}</div>
            <div><strong>Tanggal Lahir:</strong> {selectedPatient.birthDate}</div>
          </div>

          <form onSubmit={handleSubmitEncounter(onSubmitEncounter)} className="encounter-form">
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Jenis Kunjungan *</label>
                <select className="form-select" {...registerEncounter('type', { required: true })}>
                  <option value="">Pilih</option>
                  <option value="rawat-jalan">Rawat Jalan</option>
                  <option value="igd">IGD</option>
                  <option value="rawat-inap">Rawat Inap</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Poliklinik/Ruang *</label>
                <select className="form-select" {...registerEncounter('departmentId', { required: true })}>
                  <option value="">Pilih</option>
                  <option value="poli-umum">Poli Umum</option>
                  <option value="poli-gigi">Poli Gigi</option>
                  <option value="poli-anak">Poli Anak</option>
                  <option value="poli-kebidanan">Poli Kebidanan</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Jenis Pembayaran *</label>
                <select className="form-select" {...registerEncounter('insuranceType', { required: true })}>
                  <option value="">Pilih</option>
                  <option value="bpjs">BPJS</option>
                  <option value="umum">Umum</option>
                  <option value="asuransi-lain">Asuransi Lain</option>
                </select>
              </div>
              <div className="form-group full-width">
                <label className="form-label">Keluhan Utama</label>
                <textarea className="form-textarea" {...registerEncounter('chiefComplaint')} rows={3} />
              </div>
            </div>

            {selectedPatient.bpjsNumber && (
              <div className="bpjs-section">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => handleCheckBPJS(selectedPatient.bpjsNumber!)}
                >
                  Cek Eligibilitas BPJS
                </button>
                {bpjsEligibility && (
                  <div className="alert alert-success">
                    <div><strong>Status:</strong> {bpjsEligibility.isActive ? 'Aktif' : 'Tidak Aktif'}</div>
                    <div><strong>Kelas:</strong> {bpjsEligibility.insuranceClass}</div>
                    <div><strong>Faskes:</strong> {bpjsEligibility.providerName}</div>
                  </div>
                )}
              </div>
            )}

            <button type="submit" className="btn btn-primary" disabled={createEncounterMutation.isPending}>
              {createEncounterMutation.isPending ? 'Membuat...' : 'Buat Kunjungan'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
