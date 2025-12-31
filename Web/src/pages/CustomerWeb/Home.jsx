import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h2 className="home-title">
          Selamat Datang di Layanan Servis Elektronik
        </h2>
        <p className="home-subtitle">
          Pilih menu di samping untuk melakukan pemesanan atau melihat status
          servis Anda.
        </p>

        <div className="home-actions">
          <Link to="/Form" className="pesan-button">
            Pesan Sekarang
          </Link>
        </div>

        {/* Grid untuk gambar */}
        <div className="image-grid">
          <div className="image-card">
            <img src="/images/56554.jpg" alt="Monitor" />
          </div>
          <div className="image-card">
            <img src="/images/laptop_realistic_2.jpg" alt="Laptop" />
          </div>
          <div className="image-card">
            <img
              src="/images/1721ed29-acb3-48e7-a2b2-5d8f4bfc142b.jpg"
              alt="Televisi"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
