import React from "react";
import "./Form.css";

export default function Form() {
  return (
    <div className="form-page">
      <div className="form-card">
        <h2 className="form-title">Form Pemesanan Servis</h2>
        <p className="form-subtitle">
          Silakan isi data dengan lengkap agar teknisi dapat memproses pesanan
          Anda.
        </p>

        <form className="form-grid">
          <div className="form-control">
            <label>Nama Lengkap</label>
            <input type="text" placeholder="Masukkan nama lengkap" />
          </div>

          <div className="form-control">
            <label>Nomor HP</label>
            <input type="text" placeholder="08xxxxxxxxxx" />
          </div>

          <div className="form-control full">
            <label>Alamat</label>
            <input type="text" placeholder="Alamat lengkap" />
          </div>

          <div className="form-control">
            <label>Jenis Barang</label>
            <select>
              <option disabled selected>
                Pilih barang
              </option>
              <option>TV</option>
              <option>Laptop</option>
              <option>Handphone</option>
              <option>Kulkas</option>
              <option>Mesin Cuci</option>
            </select>
          </div>

          <div className="form-control">
            <label>Foto Kerusakan</label>
            <input type="file" />
          </div>

          <div className="form-control full">
            <label>Deskripsi Kerusakan</label>
            <textarea rows="4" placeholder="Jelaskan kerusakan"></textarea>
          </div>

          <div className="form-action">
            <button type="submit">Kirim Pesanan</button>
          </div>
        </form>
      </div>
    </div>
  );
}
