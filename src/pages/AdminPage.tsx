export default function AdminPage() {
  return (
    <div>
      <div className="page-header">
        <h1>Administration</h1>
        <p className="text-gray">Master Data & System Configuration</p>
      </div>

      <div className="card">
        <h3>Master Data Layanan</h3>
        <button className="btn btn-primary" style={{ marginBottom: '1rem' }}>
          Tambah Layanan Baru
        </button>
        <table className="table">
          <thead>
            <tr>
              <th>Kode</th>
              <th>Nama Layanan</th>
              <th>Kategori</th>
              <th>Tarif</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>CONS-001</td>
              <td>Konsultasi Dokter Umum</td>
              <td>Konsultasi</td>
              <td>Rp 75.000</td>
              <td><span className="badge badge-success">Aktif</span></td>
              <td>
                <button className="btn btn-sm btn-secondary">Edit</button>
              </td>
            </tr>
            <tr>
              <td>LAB-001</td>
              <td>Darah Lengkap</td>
              <td>Laboratorium</td>
              <td>Rp 100.000</td>
              <td><span className="badge badge-success">Aktif</span></td>
              <td>
                <button className="btn btn-sm btn-secondary">Edit</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Manajemen User</h3>
        <button className="btn btn-primary" style={{ marginBottom: '1rem' }}>
          Tambah User Baru
        </button>
        <table className="table">
          <thead>
            <tr>
              <th>Username</th>
              <th>Nama</th>
              <th>Role</th>
              <th>Departemen</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>admin</td>
              <td>Administrator</td>
              <td><span className="badge badge-danger">Admin</span></td>
              <td>-</td>
              <td><span className="badge badge-success">Aktif</span></td>
              <td>
                <button className="btn btn-sm btn-secondary">Edit</button>
              </td>
            </tr>
            <tr>
              <td>dokter1</td>
              <td>Dr. Demo</td>
              <td><span className="badge badge-info">Dokter</span></td>
              <td>Poli Umum</td>
              <td><span className="badge badge-success">Aktif</span></td>
              <td>
                <button className="btn btn-sm btn-secondary">Edit</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Konfigurasi Integrasi</h3>
        <div className="form-group">
          <label className="form-label">FHIR Server URL</label>
          <input type="text" className="form-input" defaultValue="http://localhost:8080/fhir" />
        </div>
        <div className="form-group">
          <label className="form-label">BPJS VClaim URL</label>
          <input type="text" className="form-input" defaultValue="https://apijkn.bpjs-kesehatan.go.id/vclaim-rest/" />
        </div>
        <div className="form-group">
          <label className="form-label">DICOM PACS URL</label>
          <input type="text" className="form-input" defaultValue="http://localhost:8042" />
        </div>
        <button className="btn btn-primary">Simpan Konfigurasi</button>
      </div>
    </div>
  );
}
