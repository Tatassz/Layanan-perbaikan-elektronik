import React from "react";
import "./Status.css";

export default function Status() {
  // dummy data (nanti bisa diganti dari API)
  const progress = 70;
  const statusText = "Sedang Perbaikan";

  return (
    <div className="status-page">
      <div className="status-container">
        {/* Header */}
        <div className="status-header">
          <div>
            <h2 className="status-title">Status Servis</h2>
            <p className="status-subtitle">
              Pantau progres servis Anda secara realtime.
            </p>
          </div>

          <div className="status-badge">{statusText}</div>
        </div>

        {/* Ringkasan + Progress */}
        <div className="status-grid">
          <div className="status-card">
            <div className="card-head">
              <h3>Ringkasan Pesanan</h3>
              <span className="order-code">ORD-0002</span>
            </div>

            <div className="info-list">
              <div className="info-row">
                <span className="label">Barang</span>
                <span className="value">TV LED</span>
              </div>
              <div className="info-row">
                <span className="label">Keluhan</span>
                <span className="value">Layar bergaris</span>
              </div>
              <div className="info-row">
                <span className="label">Tanggal</span>
                <span className="value">20 Juni 2025</span>
              </div>
              <div className="info-row">
                <span className="label">Estimasi</span>
                <span className="value">3–5 hari</span>
              </div>
            </div>
          </div>

          <div className="status-card">
            <div className="card-head">
              <h3>Progres Perbaikan</h3>
              <span className="progress-text">{progress}%</span>
            </div>

            <div className="progress-wrap">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="progress-meta">
                <span>Mulai</span>
                <span>Selesai</span>
              </div>
            </div>

            <div className="radial-wrap">
              <div
                className="radial"
                style={{ "--p": progress }}
                aria-valuenow={progress}
                role="progressbar"
              >
                {progress}%
              </div>
              <div className="radial-caption">
                <strong>{statusText}</strong>
                <p>Teknisi sedang melakukan perbaikan pada unit Anda.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="status-card">
          <div className="card-head">
            <h3>Timeline Servis</h3>
            <span className="small-note">Update terakhir: 10:42</span>
          </div>

          <div className="timeline">
            <div className="step done">
              <div className="dot" />
              <div className="step-body">
                <strong>Pesanan Diterima</strong>
                <span>Unit sudah diterima oleh admin</span>
              </div>
              <div className="step-time">20 Jun</div>
            </div>

            <div className="step done">
              <div className="dot" />
              <div className="step-body">
                <strong>Diagnosa</strong>
                <span>Pengecekan komponen & analisa kerusakan</span>
              </div>
              <div className="step-time">21 Jun</div>
            </div>

            <div className="step active">
              <div className="dot" />
              <div className="step-body">
                <strong>Perbaikan</strong>
                <span>Penggantian / perbaikan komponen sedang berlangsung</span>
              </div>
              <div className="step-time">22 Jun</div>
            </div>

            <div className="step">
              <div className="dot" />
              <div className="step-body">
                <strong>Selesai</strong>
                <span>Unit siap diambil / dikirim</span>
              </div>
              <div className="step-time">—</div>
            </div>
          </div>
        </div>

        {/* Catatan Teknisi */}
        <div className="status-card">
          <div className="card-head">
            <h3>Catatan Teknisi</h3>
          </div>

          <div className="note-box">
            <p>
              Ditemukan masalah pada modul panel. Sedang dilakukan penyesuaian
              dan pengecekan ulang setelah perbaikan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
