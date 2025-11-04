export default function BillingPage() {
  return (
    <div>
      <div className="page-header">
        <h1>Billing</h1>
        <p className="text-gray">Manajemen Tagihan & Pembayaran</p>
      </div>

      <div className="card">
        <h3>Tagihan Pending</h3>
        <table className="table">
          <thead>
            <tr>
              <th>No. Tagihan</th>
              <th>Tanggal</th>
              <th>No. RM</th>
              <th>Nama Pasien</th>
              <th>Jenis Pembayaran</th>
              <th>Total</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>BILL-001</td>
              <td>2024-01-15</td>
              <td>RM-001</td>
              <td>Demo Pasien 1</td>
              <td>BPJS</td>
              <td>Rp 500.000</td>
              <td><span className="badge badge-warning">Draft</span></td>
              <td>
                <button className="btn btn-sm btn-primary">Proses</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Detail Tagihan</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Harga Satuan</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Konsultasi Dokter Spesialis</td>
              <td>1</td>
              <td>Rp 150.000</td>
              <td>Rp 150.000</td>
            </tr>
            <tr>
              <td>Lab - Darah Lengkap</td>
              <td>1</td>
              <td>Rp 100.000</td>
              <td>Rp 100.000</td>
            </tr>
            <tr>
              <td>Obat - Amoxicillin 500mg</td>
              <td>21</td>
              <td>Rp 2.000</td>
              <td>Rp 42.000</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={3}><strong>Total</strong></td>
              <td><strong>Rp 292.000</strong></td>
            </tr>
            <tr>
              <td colSpan={3}>Ditanggung BPJS</td>
              <td>Rp 250.000</td>
            </tr>
            <tr>
              <td colSpan={3}><strong>Dibayar Pasien</strong></td>
              <td><strong>Rp 42.000</strong></td>
            </tr>
          </tfoot>
        </table>

        <div className="form-group">
          <label className="form-label">Metode Pembayaran</label>
          <select className="form-select">
            <option>Tunai</option>
            <option>Transfer</option>
            <option>Kartu Kredit/Debit</option>
          </select>
        </div>

        <button className="btn btn-primary">Proses Pembayaran</button>
      </div>
    </div>
  );
}
