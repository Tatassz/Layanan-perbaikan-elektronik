import React, { useEffect, useMemo, useState } from "react";
import "./Layanan.css";

const LS_KEY = "admin_layanan_harga_v1";

const rupiah = (n) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
  }).format(Number(n || 0));

const initialData = [
  {
    id: 1,
    nama: "Servis Laptop - Instal Ulang",
    kategori: "Laptop",
    harga: 150000,
    satuan: "per device",
    durasi: "1 hari",
    aktif: true,
    catatan: "Include driver basic",
  },
  {
    id: 2,
    nama: "Servis TV - Diagnosa",
    kategori: "TV",
    harga: 100000,
    satuan: "per device",
    durasi: "1–2 hari",
    aktif: true,
    catatan: "Biaya diagnosa terpisah",
  },
];

export default function Layanan() {
  const [layanan, setLayanan] = useState([]);
  const [search, setSearch] = useState("");
  const [filterKategori, setFilterKategori] = useState("Semua");
  const [filterStatus, setFilterStatus] = useState("Semua");

  const [modalOpen, setModalOpen] = useState(false);
  const [mode, setMode] = useState("add"); // add | edit
  const [form, setForm] = useState({
    id: null,
    nama: "",
    kategori: "Laptop",
    harga: "",
    satuan: "per device",
    durasi: "",
    aktif: true,
    catatan: "",
  });

  // Load
  useEffect(() => {
    const saved = localStorage.getItem(LS_KEY);
    if (saved) setLayanan(JSON.parse(saved));
    else setLayanan(initialData);
  }, []);

  // Save
  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(layanan));
  }, [layanan]);

  const kategoriList = useMemo(() => {
    const setKat = new Set(layanan.map((l) => l.kategori));
    return ["Semua", ...Array.from(setKat)];
  }, [layanan]);

  const filtered = useMemo(() => {
    return layanan
      .filter((l) =>
        filterKategori === "Semua" ? true : l.kategori === filterKategori
      )
      .filter((l) =>
        filterStatus === "Semua"
          ? true
          : filterStatus === "Aktif"
          ? l.aktif
          : !l.aktif
      )
      .filter((l) =>
        `${l.nama} ${l.kategori}`.toLowerCase().includes(search.toLowerCase())
      );
  }, [layanan, search, filterKategori, filterStatus]);

  const openAdd = () => {
    setMode("add");
    setForm({
      id: null,
      nama: "",
      kategori: "Laptop",
      harga: "",
      satuan: "per device",
      durasi: "",
      aktif: true,
      catatan: "",
    });
    setModalOpen(true);
  };

  const openEdit = (l) => {
    setMode("edit");
    setForm({
      ...l,
      harga: String(l.harga),
    });
    setModalOpen(true);
  };

  const save = (e) => {
    e.preventDefault();
    if (!form.nama || Number(form.harga) < 0) {
      alert("Nama dan harga wajib diisi dengan benar");
      return;
    }

    const payload = {
      ...form,
      id: form.id ?? Date.now(),
      harga: Number(form.harga),
    };

    if (mode === "add") setLayanan([payload, ...layanan]);
    else setLayanan(layanan.map((l) => (l.id === payload.id ? payload : l)));

    setModalOpen(false);
  };

  const remove = (id) => {
    if (confirm("Hapus layanan ini?")) {
      setLayanan(layanan.filter((l) => l.id !== id));
    }
  };

  return (
    <div className="layanan-page">
      <div className="layanan-container">
        <div className="layanan-header">
          <div>
            <h2 className="layanan-title">Admin • Layanan & Harga</h2>
            <p className="layanan-subtitle">
              Kelola layanan dan harga yang dapat diubah kapan saja.
            </p>
          </div>

          <button className="btn-primary" onClick={openAdd}>
            + Tambah Layanan
          </button>
        </div>

        <div className="layanan-toolbar">
          <input
            className="search"
            placeholder="Cari layanan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filterKategori}
            onChange={(e) => setFilterKategori(e.target.value)}
          >
            {kategoriList.map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option>Semua</option>
            <option>Aktif</option>
            <option>Nonaktif</option>
          </select>
        </div>

        <table className="layanan-table">
          <thead>
            <tr>
              <th>Layanan</th>
              <th>Kategori</th>
              <th>Harga</th>
              <th>Durasi</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((l) => (
              <tr key={l.id}>
                <td>
                  <strong>{l.nama}</strong>
                  <div className="note">{l.satuan}</div>
                </td>
                <td>{l.kategori}</td>
                <td className="harga">{rupiah(l.harga)}</td>
                <td>{l.durasi || "-"}</td>
                <td>
                  <span className={l.aktif ? "status on" : "status off"}>
                    {l.aktif ? "Aktif" : "Nonaktif"}
                  </span>
                </td>
                <td>
                  <button className="link" onClick={() => openEdit(l)}>
                    Edit
                  </button>
                  <button className="link danger" onClick={() => remove(l.id)}>
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>{mode === "add" ? "Tambah Layanan" : "Edit Layanan"}</h3>

            <form onSubmit={save} className="modal-form">
              <input
                placeholder="Nama layanan"
                value={form.nama}
                onChange={(e) => setForm({ ...form, nama: e.target.value })}
              />

              <input
                type="number"
                placeholder="Harga"
                value={form.harga}
                onChange={(e) => setForm({ ...form, harga: e.target.value })}
              />

              <select
                value={form.kategori}
                onChange={(e) => setForm({ ...form, kategori: e.target.value })}
              >
                <option>Laptop</option>
                <option>TV</option>
                <option>Handphone</option>
                <option>Lainnya</option>
              </select>

              <button className="btn-primary" type="submit">
                Simpan
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
