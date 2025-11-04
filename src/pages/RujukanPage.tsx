export default function RujukanPage() {
  return (
    <div>
      <div className="page-header">
        <h1>Rujukan</h1>
        <p className="text-gray">Manajemen Rujukan Internal & Eksternal</p>
      </div>

      <div className="card">
        <h3>Riwayat Rujukan</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Tanggal</th>
              <th>No. RM</th>
              <th>Nama Pasien</th>
              <th>Dari</th>
              <th>Ke</th>
              <th>Jenis</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2024-01-15</td>
              <td>RM-001</td>
              <td>Demo Pasien 1</td>
              <td>Poli Umum</td>
              <td>Poli Jantung</td>
              <td><span className="badge badge-info">Internal</span></td>
              <td><span className="badge badge-success">Diterima</span></td>
              <td>
                <button className="btn btn-sm btn-primary">Detail</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Buat Rujukan Baru</h3>
        <div className="form-group">
          <label className="form-label">Jenis Rujukan</label>
          <select className="form-select">
            <option value="internal">Internal (Antar Poli)</option>
            <option value="external">Eksternal (RS Lain)</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Tujuan Rujukan</label>
          <input type="text" className="form-input" placeholder="Poli Jantung / RS Rujukan" />
        </div>
        <div className="form-group">
          <label className="form-label">Alasan Rujukan</label>
          <textarea className="form-textarea" rows={3} placeholder="Alasan merujuk pasien..." />
        </div>
        <div className="form-group">
          <label className="form-label">Ringkasan Klinis</label>
          <textarea className="form-textarea" rows={5} placeholder="Anamnesis, pemeriksaan, diagnosis, tindakan yang sudah dilakukan..." />
        </div>
        <button className="btn btn-primary">Buat Rujukan</button>
      </div>
    </div>
  );
}
