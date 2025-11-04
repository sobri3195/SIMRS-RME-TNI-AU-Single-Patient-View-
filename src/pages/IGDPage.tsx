export default function IGDPage() {
  return (
    <div>
      <div className="page-header">
        <h1>IGD (Instalasi Gawat Darurat)</h1>
        <p className="text-gray">Triase & Manajemen Emergensi</p>
      </div>

      <div className="card">
        <h3>Triase ESI (Emergency Severity Index)</h3>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Level Triase</label>
            <select className="form-select">
              <option value="1">Level 1 - Resusitasi</option>
              <option value="2">Level 2 - Emergensi</option>
              <option value="3">Level 3 - Urgent</option>
              <option value="4">Level 4 - Semi-Urgent</option>
              <option value="5">Level 5 - Non-Urgent</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Keluhan Utama</label>
            <input type="text" className="form-input" placeholder="Keluhan utama..." />
          </div>
          <div className="form-group">
            <label className="form-label">Kesadaran</label>
            <select className="form-select">
              <option>Compos Mentis</option>
              <option>Apatis</option>
              <option>Somnolen</option>
              <option>Sopor</option>
              <option>Koma</option>
            </select>
          </div>
        </div>
        <button className="btn btn-primary">Simpan Triase</button>
      </div>

      <div className="card">
        <h3>Vital Signs</h3>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Tekanan Darah (mmHg)</label>
            <input type="text" className="form-input" placeholder="120/80" />
          </div>
          <div className="form-group">
            <label className="form-label">Nadi (x/menit)</label>
            <input type="number" className="form-input" placeholder="80" />
          </div>
          <div className="form-group">
            <label className="form-label">Respirasi (x/menit)</label>
            <input type="number" className="form-input" placeholder="20" />
          </div>
          <div className="form-group">
            <label className="form-label">Suhu (°C)</label>
            <input type="number" className="form-input" step="0.1" placeholder="36.5" />
          </div>
          <div className="form-group">
            <label className="form-label">SpO2 (%)</label>
            <input type="number" className="form-input" placeholder="98" />
          </div>
          <div className="form-group">
            <label className="form-label">Skala Nyeri (0-10)</label>
            <input type="number" className="form-input" min="0" max="10" placeholder="0" />
          </div>
        </div>
        <button className="btn btn-primary">Simpan Vital Signs</button>
      </div>
    </div>
  );
}
