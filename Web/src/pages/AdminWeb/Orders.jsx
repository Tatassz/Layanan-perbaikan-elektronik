// src/pages/AdminWeb/Orders.jsx
import React, { useMemo, useState } from "react";
import "../../components/AdminSidebar.css";
import "./AdminLayout.css";
import AdminSidebar from "../../components/AdminSidebar";

const initialOrders = [
  {
    id: "ORD-001",
    customer: "Budi Santoso",
    device: 'Televisi LED 32"',
    damage: "Layar bergaris",
    status: "Dalam Proses",
    lastUpdate: "2025-11-25 10:30",
    phone: "081234567890",
    address: "Jl. Diponegoro No. 12, Salatiga",
    notes: "Mohon dicek secepatnya",
  },
  {
    id: "ORD-002",
    customer: "Siti Aminah",
    device: "Kulkas 2 pintu",
    damage: "Tidak dingin",
    status: "Menunggu Konfirmasi",
    lastUpdate: "2025-11-25 09:15",
    phone: "089876543210",
    address: "Jl. Sudirman No. 8, Semarang",
    notes: "Kompressor bunyi keras",
  },
  {
    id: "ORD-003",
    customer: "Andi Pratama",
    device: "AC 1 PK",
    damage: "Bocor",
    status: "Selesai",
    lastUpdate: "2025-11-24 16:40",
    phone: "082233445566",
    address: "Jl. Kartini No. 5, Solo",
    notes: "Sudah dilakukan pengecekan pipa",
  },
  {
    id: "ORD-004",
    customer: "Rina Lestari",
    device: "Kipas Angin",
    damage: "Tidak berputar",
    status: "Dalam Proses",
    lastUpdate: "2025-11-24 14:05",
    phone: "081111222333",
    address: "Jl. Ahmad Yani No. 3, Salatiga",
    notes: "Motor kipas panas",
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

function nowString() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export default function Orders() {
  const [statusFilter, setStatusFilter] = useState("Semua");
  const [search, setSearch] = useState("");

  // ✅ data jadi state supaya bisa diubah saat update status
  const [orders, setOrders] = useState(initialOrders);

  // ===== MODAL STATE =====
  const [detailOpen, setDetailOpen] = useState(false);
  const [updateOpen, setUpdateOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  // form update status
  const [newStatus, setNewStatus] = useState("Dalam Proses");
  const [adminNote, setAdminNote] = useState("");

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchStatus =
        statusFilter === "Semua" || order.status === statusFilter;
      const s = search.toLowerCase();
      const matchSearch =
        order.id.toLowerCase().includes(s) ||
        order.customer.toLowerCase().includes(s) ||
        order.device.toLowerCase().includes(s);
      return matchStatus && matchSearch;
    });
  }, [orders, statusFilter, search]);

  const openDetail = (order) => {
    setSelected(order);
    setDetailOpen(true);
  };

  const openUpdate = (order) => {
    setSelected(order);
    setNewStatus(order.status);
    setAdminNote(order.adminNote || "");
    setUpdateOpen(true);
  };

  const closeAll = () => {
    setDetailOpen(false);
    setUpdateOpen(false);
    setSelected(null);
    setAdminNote("");
  };

  const saveUpdateStatus = (e) => {
    e.preventDefault();
    if (!selected) return;

    setOrders((prev) =>
      prev.map((o) =>
        o.id === selected.id
          ? {
              ...o,
              status: newStatus,
              adminNote: adminNote.trim(),
              lastUpdate: nowString(),
            }
          : o
      )
    );

    setUpdateOpen(false);
    setSelected(null);
    setAdminNote("");
  };

  return (
    <div className="admin-layout">
      <AdminSidebar active="orders" />

      <main className="admin-main">
        {/* Topbar */}
        <header className="admin-topbar">
          <div>
            <h1>Data Pesanan Servis</h1>
            <p>Kelola pesanan perbaikan barang elektronik.</p>
          </div>
          <div className="admin-topbar-right">
            <input
              type="text"
              className="admin-search-input"
              placeholder="Cari ID / pelanggan / perangkat..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </header>

        {/* Card + Filter bar */}
        <div className="admin-table-card">
          <div className="admin-card-header">
            <h2>Daftar Pesanan</h2>
            <button className="admin-btn-primary" type="button">
              Tambah Pesanan
            </button>
          </div>

          <div className="admin-filter-bar">
            <select
              className="admin-filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option>Semua</option>
              <option>Dalam Proses</option>
              <option>Selesai</option>
              <option>Menunggu Konfirmasi</option>
            </select>

            <input
              type="text"
              className="admin-filter-input"
              placeholder="Cari cepat..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Table */}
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
                {filteredOrders.map((order) => (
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
                      {/* ✅ Tombol berfungsi */}
                      <button
                        className="admin-btn-table admin-btn-detail"
                        type="button"
                        onClick={() => openDetail(order)}
                      >
                        Detail
                      </button>
                      <button
                        className="admin-btn-table admin-btn-update"
                        type="button"
                        onClick={() => openUpdate(order)}
                      >
                        Update Status
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "center" }}>
                      Tidak ada pesanan yang sesuai filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* ================= MODAL: DETAIL ================= */}
      {detailOpen && selected && (
        <div className="admin-modal-overlay" onClick={closeAll}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-head">
              <div>
                <h3>Detail Pesanan</h3>
                <p className="admin-modal-sub">
                  {selected.id} • {selected.lastUpdate}
                </p>
              </div>
              <button
                className="admin-modal-close"
                onClick={closeAll}
                type="button"
              >
                ✕
              </button>
            </div>

            <div className="admin-modal-grid">
              <div className="admin-detail-box">
                <span>ID Pesanan</span>
                <strong>{selected.id}</strong>
              </div>

              <div className="admin-detail-box">
                <span>Status</span>
                <strong>
                  <span className={getStatusClass(selected.status)}>
                    {selected.status}
                  </span>
                </strong>
              </div>

              <div className="admin-detail-box">
                <span>Pelanggan</span>
                <strong>{selected.customer}</strong>
              </div>

              <div className="admin-detail-box">
                <span>No. HP</span>
                <strong>{selected.phone}</strong>
              </div>

              <div className="admin-detail-box full">
                <span>Perangkat</span>
                <strong>{selected.device}</strong>
              </div>

              <div className="admin-detail-box full">
                <span>Kerusakan</span>
                <strong>{selected.damage}</strong>
              </div>

              <div className="admin-detail-box full">
                <span>Alamat</span>
                <p>{selected.address}</p>
              </div>

              <div className="admin-detail-box full">
                <span>Catatan Pelanggan</span>
                <p>{selected.notes || "-"}</p>
              </div>

              <div className="admin-detail-box full">
                <span>Catatan Admin</span>
                <p>{selected.adminNote || "-"}</p>
              </div>
            </div>

            <div className="admin-modal-actions">
              <button
                className="admin-modal-btn"
                onClick={closeAll}
                type="button"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: UPDATE STATUS ================= */}
      {updateOpen && selected && (
        <div className="admin-modal-overlay" onClick={closeAll}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-head">
              <div>
                <h3>Update Status</h3>
                <p className="admin-modal-sub">
                  {selected.id} • Status sekarang: <b>{selected.status}</b>
                </p>
              </div>
              <button
                className="admin-modal-close"
                onClick={closeAll}
                type="button"
              >
                ✕
              </button>
            </div>

            <form onSubmit={saveUpdateStatus} className="admin-modal-form">
              <div className="admin-form-row">
                <label>Status Baru</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                >
                  <option>Dalam Proses</option>
                  <option>Menunggu Konfirmasi</option>
                  <option>Selesai</option>
                </select>
              </div>

              <div className="admin-form-row">
                <label>Catatan Admin (opsional)</label>
                <textarea
                  rows="3"
                  value={adminNote}
                  onChange={(e) => setAdminNote(e.target.value)}
                  placeholder="Contoh: Menunggu sparepart datang / sudah selesai test..."
                />
              </div>

              <div className="admin-modal-actions">
                <button
                  className="admin-modal-btn ghost"
                  type="button"
                  onClick={closeAll}
                >
                  Batal
                </button>
                <button className="admin-modal-btn primary" type="submit">
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
