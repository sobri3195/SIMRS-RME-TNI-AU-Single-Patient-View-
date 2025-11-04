export default function RawatInapPage() {
  return (
    <div>
      <div className="page-header">
        <h1>Rawat Inap</h1>
        <p className="text-gray">Bed Management & Monitoring Pasien</p>
      </div>

      <div className="card">
        <h3>Bed Occupancy</h3>
        <div className="bed-grid">
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} className={`bed-card ${i % 3 === 0 ? 'occupied' : 'available'}`}>
              <div className="bed-number">Bed {i + 1}</div>
              <div className="bed-status">{i % 3 === 0 ? 'Terisi' : 'Tersedia'}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>Pasien Rawat Inap Aktif</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Bed</th>
              <th>No. RM</th>
              <th>Nama Pasien</th>
              <th>Diagnosis</th>
              <th>Lama Inap</th>
              <th>Dokter</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Bed 1</td>
              <td>RM-001</td>
              <td>Demo Pasien 1</td>
              <td>Pneumonia</td>
              <td>3 hari</td>
              <td>Dr. Demo</td>
              <td>
                <button className="btn btn-sm btn-primary">Detail</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
