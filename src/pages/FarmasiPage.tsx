export default function FarmasiPage() {
  return (
    <div>
      <div className="page-header">
        <h1>Farmasi</h1>
        <p className="text-gray">e-Prescribing & Dispensing</p>
      </div>

      <div className="card">
        <h3>Resep Masuk</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Waktu</th>
              <th>No. RM</th>
              <th>Nama Pasien</th>
              <th>Dokter</th>
              <th>Jumlah Item</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>10:30</td>
              <td>RM-001</td>
              <td>Demo Pasien 1</td>
              <td>Dr. Demo</td>
              <td>3 item</td>
              <td><span className="badge badge-warning">Pending</span></td>
              <td>
                <button className="btn btn-sm btn-primary">Proses</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Verifikasi & Dispensing</h3>
        <div className="medication-list">
          <div className="medication-item">
            <div><strong>Amoxicillin 500mg</strong></div>
            <div className="text-sm text-gray">3x1 tablet, setelah makan - 7 hari</div>
            <div className="form-group" style={{ marginTop: '0.5rem' }}>
              <label className="form-label">Stok Tersedia</label>
              <input type="number" className="form-input" defaultValue={100} />
            </div>
            <div className="form-group">
              <label className="form-label">Catatan Konseling</label>
              <textarea className="form-textarea" rows={2} placeholder="Catatan untuk pasien..." />
            </div>
          </div>
        </div>
        <div style={{ marginTop: '1rem' }}>
          <button className="btn btn-primary">Selesai Dispensing</button>
        </div>
      </div>
    </div>
  );
}
