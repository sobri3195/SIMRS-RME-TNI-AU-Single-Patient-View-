export default function MutuPage() {
  return (
    <div>
      <div className="page-header">
        <h1>Mutu & Akreditasi</h1>
        <p className="text-gray">Indikator Mutu & Audit Trail</p>
      </div>

      <div className="card">
        <h3>Indikator Mutu Klinik</h3>
        <div className="quality-indicators">
          <div className="indicator-card">
            <div className="indicator-label">Length of Stay (LOS)</div>
            <div className="indicator-value">4.2 hari</div>
            <div className="indicator-target">Target: ≤ 5 hari</div>
            <div className="indicator-status success">✓ On Target</div>
          </div>
          <div className="indicator-card">
            <div className="indicator-label">Bed Occupancy Rate (BOR)</div>
            <div className="indicator-value">72%</div>
            <div className="indicator-target">Target: 75-85%</div>
            <div className="indicator-status warning">⚠ Below Target</div>
          </div>
          <div className="indicator-card">
            <div className="indicator-label">Turn Over Time (TOT)</div>
            <div className="indicator-value">2.1 hari</div>
            <div className="indicator-target">Target: 1-3 hari</div>
            <div className="indicator-status success">✓ On Target</div>
          </div>
          <div className="indicator-card">
            <div className="indicator-label">TAT Lab (Hasil Urgent)</div>
            <div className="indicator-value">45 menit</div>
            <div className="indicator-target">Target: ≤ 60 menit</div>
            <div className="indicator-status success">✓ On Target</div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Audit Trail</h3>
        <div className="form-group">
          <input type="text" className="form-input" placeholder="Cari berdasarkan user, aksi, atau resource..." />
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>User</th>
              <th>Aksi</th>
              <th>Resource</th>
              <th>IP Address</th>
              <th>Detail</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2024-01-15 10:30:15</td>
              <td>Dr. Demo</td>
              <td>UPDATE</td>
              <td>Patient/RM-001</td>
              <td>192.168.1.100</td>
              <td>
                <button className="btn btn-sm btn-secondary">Lihat</button>
              </td>
            </tr>
            <tr>
              <td>2024-01-15 10:25:30</td>
              <td>Perawat 1</td>
              <td>CREATE</td>
              <td>Observation/VS-001</td>
              <td>192.168.1.101</td>
              <td>
                <button className="btn btn-sm btn-secondary">Lihat</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Insiden Keselamatan Pasien</h3>
        <button className="btn btn-primary" style={{ marginBottom: '1rem' }}>
          Laporkan Insiden
        </button>
        <table className="table">
          <thead>
            <tr>
              <th>Tanggal</th>
              <th>Jenis Insiden</th>
              <th>Severity</th>
              <th>Status Investigasi</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2024-01-14</td>
              <td>Medication Error</td>
              <td><span className="badge badge-warning">Moderate</span></td>
              <td><span className="badge badge-info">In Progress</span></td>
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
