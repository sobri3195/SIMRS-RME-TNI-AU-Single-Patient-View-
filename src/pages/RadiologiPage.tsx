export default function RadiologiPage() {
  return (
    <div>
      <div className="page-header">
        <h1>Radiologi</h1>
        <p className="text-gray">Worklist & DICOM Viewer</p>
      </div>

      <div className="card">
        <h3>Worklist Radiologi</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Accession No</th>
              <th>Waktu</th>
              <th>No. RM</th>
              <th>Nama Pasien</th>
              <th>Modalitas</th>
              <th>Pemeriksaan</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>RAD-001</td>
              <td>10:00</td>
              <td>RM-001</td>
              <td>Demo Pasien 1</td>
              <td>X-Ray</td>
              <td>Thorax PA</td>
              <td><span className="badge badge-info">In Progress</span></td>
              <td>
                <button className="btn btn-sm btn-primary">Lihat DICOM</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Input Laporan</h3>
        <div className="form-group">
          <label className="form-label">Study Instance UID</label>
          <input type="text" className="form-input" readOnly value="1.2.840.113619.2.55.3.123456789" />
        </div>
        <div className="form-group">
          <label className="form-label">DICOM Viewer URL</label>
          <input type="text" className="form-input" placeholder="https://viewer.example.com/..." />
        </div>
        <div className="form-group">
          <label className="form-label">Interpretasi</label>
          <textarea className="form-textarea" rows={6} placeholder="Deskripsi gambaran radiologi..." />
        </div>
        <div className="form-group">
          <label className="form-label">Kesan</label>
          <textarea className="form-textarea" rows={3} placeholder="Kesimpulan radiologis..." />
        </div>
        <button className="btn btn-primary">Simpan & Publish Laporan</button>
      </div>
    </div>
  );
}
