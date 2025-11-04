export default function KlaimPage() {
  return (
    <div>
      <div className="page-header">
        <h1>Klaim BPJS</h1>
        <p className="text-gray">VClaim & INACBG Management</p>
      </div>

      <div className="card">
        <h3>Klaim Pending</h3>
        <table className="table">
          <thead>
            <tr>
              <th>No. SEP</th>
              <th>Tanggal</th>
              <th>No. RM</th>
              <th>Nama Pasien</th>
              <th>Diagnosis</th>
              <th>Grouper</th>
              <th>Tarif INA-CBG</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>0301R0010124K000001</td>
              <td>2024-01-15</td>
              <td>RM-001</td>
              <td>Demo Pasien 1</td>
              <td>J18.9 - Pneumonia</td>
              <td>E-4-10-I</td>
              <td>Rp 2.500.000</td>
              <td><span className="badge badge-warning">Draft</span></td>
              <td>
                <button className="btn btn-sm btn-primary">Submit</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Form Klaim</h3>
        <div className="form-group">
          <label className="form-label">No. SEP</label>
          <input type="text" className="form-input" value="0301R0010124K000001" readOnly />
        </div>
        <div className="form-group">
          <label className="form-label">Diagnosis Primer (ICD-10)</label>
          <input type="text" className="form-input" placeholder="J18.9 - Pneumonia" />
        </div>
        <div className="form-group">
          <label className="form-label">Diagnosis Sekunder</label>
          <input type="text" className="form-input" placeholder="I10 - Hipertensi" />
        </div>
        <div className="form-group">
          <label className="form-label">Prosedur (ICD-9-CM)</label>
          <input type="text" className="form-input" placeholder="99.04 - Transfusi darah" />
        </div>
        <div className="form-group">
          <label className="form-label">Lama Rawat (hari)</label>
          <input type="number" className="form-input" defaultValue={3} />
        </div>
        <div className="alert alert-info">
          <strong>Grouper INA-CBG:</strong> E-4-10-I<br />
          <strong>Tarif:</strong> Rp 2.500.000
        </div>
        <div className="form-actions">
          <button className="btn btn-secondary">Validasi</button>
          <button className="btn btn-primary">Submit ke BPJS</button>
        </div>
      </div>
    </div>
  );
}
