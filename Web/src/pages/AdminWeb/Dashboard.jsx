// src/pages/AdminWeb/Dashboard.jsx
import React from "react";
import "../../components/AdminSidebar.css";
import "./AdminLayout.css";
import AdminSidebar from "../../components/AdminSidebar";

const mockOrders = [
  {
    id: "ORD-001",
    customer: "Budi Santoso",
    device: 'Televisi LED 32"',
    damage: "Layar bergaris",
    status: "Dalam Proses",
    lastUpdate: "2025-11-25 10:30",
  },
  {
    id: "ORD-002",
    customer: "Siti Aminah",
    device: "Kulkas 2 pintu",
    damage: "Tidak dingin",
    status: "Menunggu Konfirmasi",
    lastUpdate: "2025-11-25 09:15",
  },
  {
    id: "ORD-003",
    customer: "Andi Pratama",
    device: "AC 1 PK",
    damage: "Bocor",
    status: "Selesai",
    lastUpdate: "2025-11-24 16:40",
  },
];

function getStatusClass(status) {
  if (status === "Selesai") return "admin-status-badge admin-status-success";
  if (status === "Dalam Proses")
    return "admin-status-badge admin-status-warning";
  if (status === "Menunggu Konfirmasi")
    return "admin-status-badge admin-status-info";
  return "admin-status-badge";
}

export default function Dashboard() {
  const totalOrders = mockOrders.length;
  const inProgress = mockOrders.filter(
    (o) => o.status === "Dalam Proses"
  ).length;
  const done = mockOrders.filter((o) => o.status === "Selesai").length;
  const pending = mockOrders.filter(
    (o) => o.status === "Menunggu Konfirmasi"
  ).length;

  return (
    <div className="admin-layout">
      <AdminSidebar active="dashboard" />

      <main className="admin-main">
        {/* Topbar */}
        <header className="admin-topbar">
          <div>
            <h1>Dashboard Admin</h1>
            <p>Monitoring layanan perbaikan barang elektronik.</p>
          </div>
          <div className="admin-topbar-right">
            <input
              type="text"
              className="admin-search-input"
              placeholder="Cari pesanan / pelanggan..."
            />
            <button className="admin-notif-btn">🔔</button>
          </div>
        </header>

        {/* Cards ringkasan */}
        <section className="admin-cards-grid">
          <div className="admin-card">
            <p className="admin-card-label">Total Pesanan</p>
            <p className="admin-card-value">{totalOrders}</p>
            <p className="admin-card-desc">
              Semua pesanan servis yang tercatat.
            </p>
          </div>
          <div className="admin-card">
            <p className="admin-card-label">Dalam Proses</p>
            <p className="admin-card-value">{inProgress}</p>
            <p className="admin-card-desc">Sedang dikerjakan teknisi.</p>
          </div>
          <div className="admin-card">
            <p className="admin-card-label">Selesai</p>
            <p className="admin-card-value">{done}</p>
            <p className="admin-card-desc">Siap diambil / dikirim.</p>
          </div>
          <div className="admin-card">
            <p className="admin-card-label">Menunggu Konfirmasi</p>
            <p className="admin-card-value">{pending}</p>
            <p className="admin-card-desc">
              Menunggu persetujuan biaya pelanggan.
            </p>
          </div>
        </section>

        {/* Tabel pesanan terbaru */}
        <section className="admin-table-card">
          <div className="admin-card-header">
            <h2>Pesanan Servis Terbaru</h2>
            <button className="admin-btn-primary">Lihat Semua</button>
          </div>

          <div className="admin-table-wrapper">
            <table className="admin-orders-table">
              <thead>
                <tr>
                  <th>ID Pesanan</th>
                  <th>Pelanggan</th>
                  <th>Perangkat</th>
                  <th>Kerusakan</th>
                  <th>Status</th>
                  <th>Update Terakhir</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {mockOrders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.device}</td>
                    <td>{order.damage}</td>
                    <td>
                      <span className={getStatusClass(order.status)}>
                        {order.status}
                      </span>
                    </td>
                    <td>{order.lastUpdate}</td>
                    <td>
                      <button className="admin-btn-table admin-btn-detail">
                        Detail
                      </button>
                      <button className="admin-btn-table admin-btn-update">
                        Update Status
                      </button>
                    </td>
                  </tr>
                ))}
                {mockOrders.length === 0 && (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "center" }}>
                      Belum ada pesanan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
