import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const AdminContext = createContext();

export function AdminProvider({ children }) {
  const [mensajes, setMensajes] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const BASE_URL = "http://localhost:8080/api";

  // Cargar mensajes del backend
  const cargarMensajes = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/contact`);
      setMensajes(res.data);
    } catch (err) {
      console.error("❌ Error al obtener mensajes:", err);
    }
  };

  // Cargar usuarios del backend
  const cargarUsuarios = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/users`);
      setUsuarios(res.data);
    } catch (err) {
      console.error("❌ Error al obtener usuarios:", err);
    }
  };

  useEffect(() => {
    cargarMensajes();
    cargarUsuarios();
  }, []);

  return (
    <AdminContext.Provider
      value={{
        mensajes,
        usuarios,
        cargarMensajes,
        cargarUsuarios,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  return useContext(AdminContext);
}
