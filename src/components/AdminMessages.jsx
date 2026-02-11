import React from "react";
import { useAdmin } from "../context/AdminContext";

function AdminMessages() {
  const { mensajes } = useAdmin();

  return (
    <div className="card shadow-sm p-3">
      <h4 className="mb-3">📩 Mensajes de Contacto</h4>

      {mensajes.length === 0 ? (
        <p className="text-muted text-center">No hay mensajes aún.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Email</th>
                <th>Mensaje</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {mensajes.map((msg) => (
                <tr key={msg.id}>
                  <td>{msg.id}</td>
                  <td>{msg.nombre}</td>
                  <td>{msg.email}</td>
                  <td>{msg.mensaje}</td>
                  <td>{msg.fecha}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminMessages;
