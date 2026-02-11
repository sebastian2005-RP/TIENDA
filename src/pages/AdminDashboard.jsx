import React, { useState } from "react";
import { useAdmin } from "../context/AdminContext";
import AdminMessages from "../components/AdminMessages";
import AdminUsers from "../components/AdminUsers";

function AdminDashboard() {
  const { mensajes, usuarios } = useAdmin();
  const [tab, setTab] = useState("mensajes");

  return (
    <div className="container mt-5">
      <h2 className="fw-bold text-center mb-4">Panel de Administración</h2>

      {/* Navegación simple */}
      <div className="d-flex justify-content-center gap-3 mb-4">
        <button
          className={`btn ${tab === "mensajes" ? "btn-dark" : "btn-outline-dark"}`}
          onClick={() => setTab("mensajes")}
        >
          📩 Mensajes ({mensajes.length})
        </button>
        <button
          className={`btn ${tab === "usuarios" ? "btn-dark" : "btn-outline-dark"}`}
          onClick={() => setTab("usuarios")}
        >
          👥 Usuarios ({usuarios.length})
        </button>
      </div>

      {/* Contenido dinámico */}
      {tab === "mensajes" ? (
        <AdminMessages />
      ) : (
        <AdminUsers />
      )}
    </div>
  );
}

export default AdminDashboard;
