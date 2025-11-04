export default function LabPage() {
  return (
    <div>
      <div className="page-header">
        <h1>Laboratorium</h1>
        <p className="text-gray">Worklist & Input Hasil</p>
      </div>

      <div className="card">
        <h3>Worklist Lab</h3>
        <table className="table">
          <thead>
            <tr>
              <th>No. Order</th>
              <th>Waktu</th>
              <th>No. RM</th>
              <th>Nama Pasien</th>
              <th>Pemeriksaan</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>LAB-001</td>
              <td>09:00</td>
              <td>RM-001</td>
              <td>Demo Pasien 1</td>
              <td>Darah Lengkap</td>
              <td><span className="badge badge-warning">Pending</span></td>
              <td>
                <button className="btn btn-sm btn-primary">Input Hasil</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Input Hasil Pemeriksaan</h3>
        <div className="result-form">
          <div className="form-group">
            <label className="form-label">Hemoglobin (g/dL)</label>
            <div className="result-input-group">
              <input type="number" className="form-input" step="0.1" placeholder="12.5" />
              <span className="reference-range">Normal: 12-16</span>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Leukosit (/µL)</label>
            <div className="result-input-group">
              <input type="number" className="form-input" placeholder="8000" />
              <span className="reference-range">Normal: 4000-10000</span>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Trombosit (/µL)</label>
            <div className="result-input-group">
              <input type="number" className="form-input" placeholder="250000" />
              <span className="reference-range">Normal: 150000-450000</span>
            </div>
          </div>
          <div className="form-actions">
            <button className="btn btn-secondary">Simpan Draft</button>
            <button className="btn btn-primary">Verifikasi & Publish</button>
          </div>
        </div>
      </div>
    </div>
  );
}
