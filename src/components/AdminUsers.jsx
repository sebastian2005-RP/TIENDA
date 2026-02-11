import React from "react";
import { useAdmin } from "../context/AdminContext";

function AdminUsers() {
  const { usuarios } = useAdmin();

  return (
    <div className="card shadow-sm p-3">
      <h4 className="mb-3">👥 Usuarios Registrados</h4>

      {usuarios.length === 0 ? (
        <p className="text-muted text-center">No hay usuarios registrados aún.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Email</th>
                <th>Rol</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.nombre}</td>
                  <td>{user.email}</td>
                  <td>{user.rol}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminUsers;
