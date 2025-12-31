import React, { useMemo, useState } from "react";
import "./History.css";

export default function History() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const [filter, setFilter] = useState("Semua");
  const [query, setQuery] = useState("");

  const orders = [
    {
      id: 1,
      item: "Laptop",
      status: "Menunggu",
      date: "12 Juni 2025",
      complaint: "Laptop tidak bisa menyala",
      address: "Jl. Diponegoro No. 12, Salatiga",
      phone: "081234567890",
      notes: "Mohon dicek secepatnya.",
      code: "ORD-0001",
      createdAt: "08:25",
      estimate: "2–3 hari",
    },
    {
      id: 2,
      item: "TV LED",
      status: "Diproses",
      date: "20 Juni 2025",
      complaint: "Layar bergaris",
      address: "Jl. Sudirman No. 8, Semarang",
      phone: "089876543210",
      notes: "Kerusakan terjadi setelah petir.",
      code: "ORD-0002",
      createdAt: "14:10",
      estimate: "3–5 hari",
    },
    {
      id: 3,
      item: "Handphone",
      status: "Selesai",
      date: "1 Juli 2025",
      complaint: "Baterai cepat habis",
      address: "Jl. Kartini No. 5, Solo",
      phone: "082233445566",
      notes: "Sudah pernah ganti baterai sebelumnya.",
      code: "ORD-0003",
      createdAt: "10:42",
      estimate: "Selesai",
    },
  ];

  const openModal = (order) => {
    setSelectedOrder(order);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setSelectedOrder(null);
  };

  const getStatusClass = (status) => {
    if (status === "Menunggu") return "pending";
    if (status === "Diproses") return "process";
    return "done";
  };

  const filteredOrders = useMemo(() => {
    return orders
      .filter((o) => (filter === "Semua" ? true : o.status === filter))
      .filter((o) => {
        const q = query.trim().toLowerCase();
        if (!q) return true;
        return (
          o.item.toLowerCase().includes(q) ||
          o.complaint.toLowerCase().includes(q) ||
          o.code.toLowerCase().includes(q)
        );
      });
  }, [orders, filter, query]);

  return (
    <div className="history-page">
      <div className="history-container">
        {/* Header */}
        <div className="history-headerbar">
          <div>
            <h2 className="history-title">Riwayat Pemesanan</h2>
            <p className="history-subtitle">
              Lihat daftar pesanan servis, status, dan detailnya dalam satu
              tempat.
            </p>
          </div>

          <div className="history-stats">
            <div className="stat-card">
              <span className="stat-label">Total</span>
              <strong className="stat-value">{orders.length}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-label">Diproses</span>
              <strong className="stat-value">
                {orders.filter((o) => o.status === "Diproses").length}
              </strong>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="history-toolbar">
          <div className="tabs">
            {["Semua", "Menunggu", "Diproses", "Selesai"].map((t) => (
              <button
                key={t}
                className={`tab ${filter === t ? "active" : ""}`}
                onClick={() => setFilter(t)}
                type="button"
              >
                {t}
              </button>
            ))}
          </div>

          <div className="searchbox">
            <span className="search-icon">⌕</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari: ORD-0001, Laptop, baterai..."
              type="text"
            />
          </div>
        </div>

        {/* List */}
        {filteredOrders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-emoji">🧾</div>
            <h3>Tidak ada pesanan ditemukan</h3>
            <p>Coba ubah filter atau kata kunci pencarian.</p>
          </div>
        ) : (
          <div className="history-list">
            {filteredOrders.map((order) => (
              <div className="history-card" key={order.id}>
                <div className="card-left">
                  <div className="item-avatar">{order.item[0]}</div>
                </div>

                <div className="card-main">
                  <div className="card-top">
                    <div className="card-titlewrap">
                      <div className="card-title">
                        {order.item}
                        <span className="order-code">{order.code}</span>
                      </div>
                      <div className="card-meta">
                        <span>📅 {order.date}</span>
                        <span>⏱ {order.createdAt}</span>
                        <span>🛠 Estimasi: {order.estimate}</span>
                      </div>
                    </div>

                    <span
                      className={`status-pill ${getStatusClass(order.status)}`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <div className="card-body">
                    <div className="card-row">
                      <span className="label">Keluhan</span>
                      <span className="value">{order.complaint}</span>
                    </div>
                    <div className="card-row">
                      <span className="label">Alamat</span>
                      <span className="value">{order.address}</span>
                    </div>
                  </div>

                  <div className="card-actions">
                    <button
                      className="btn-detail"
                      onClick={() => openModal(order)}
                      type="button"
                    >
                      Lihat Detail
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL */}
      {isOpen && selectedOrder && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3 className="modal-title">
                  Detail Pesanan{" "}
                  <span className="order-code">{selectedOrder.code}</span>
                </h3>
                <p className="modal-subtitle">
                  {selectedOrder.item} • {selectedOrder.date} •{" "}
                  {selectedOrder.createdAt}
                </p>
              </div>

              <button
                className="modal-close"
                onClick={closeModal}
                type="button"
              >
                ✕
              </button>
            </div>

            <div className="modal-badges">
              <span
                className={`status-pill ${getStatusClass(
                  selectedOrder.status
                )}`}
              >
                {selectedOrder.status}
              </span>
              <span className="chip">🛠 Estimasi: {selectedOrder.estimate}</span>
            </div>

            <div className="modal-grid">
              <div className="detail-box">
                <span className="detail-label">Nomor HP</span>
                <strong className="detail-value">{selectedOrder.phone}</strong>
              </div>

              <div className="detail-box">
                <span className="detail-label">Alamat</span>
                <span className="detail-value">{selectedOrder.address}</span>
              </div>

              <div className="detail-box full">
                <span className="detail-label">Keluhan</span>
                <span className="detail-value">{selectedOrder.complaint}</span>
              </div>

              <div className="detail-box full">
                <span className="detail-label">Catatan</span>
                <span className="detail-value">{selectedOrder.notes}</span>
              </div>
            </div>

            <div className="modal-actions">
              <button
                className="btn-secondary"
                onClick={closeModal}
                type="button"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
