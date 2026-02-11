import React, { useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Perfil.css";

function Perfil() {
  const [seccionActiva, setSeccionActiva] = useState("datos");

  // 👇 Contenido de cada sección
  const renderContenido = () => {
    switch (seccionActiva) {
      case "datos":
        return (
          <div>
            <h3>Datos personales</h3>
            <p>Aquí se mostrarán los datos del usuario, como nombre, correo y teléfono.</p>
          </div>
        );
      case "direcciones":
        return (
          <div>
            <h3>Direcciones</h3>
            <p>Lista de direcciones guardadas para los envíos del usuario.</p>
          </div>
        );
      case "pagos":
        return (
          <div>
            <h3>Medios de pago</h3>
            <p>Opciones de tarjetas o cuentas guardadas por el usuario.</p>
          </div>
        );
      case "reembolsos":
        return (
          <div>
            <h3>Datos para reembolso</h3>
            <p>Información bancaria o método preferido para devoluciones.</p>
          </div>
        );
      case "listas":
        return (
          <div>
            <h3>Mis listas</h3>
            <p>Productos favoritos o guardados por el usuario.</p>
          </div>
        );
      case "configurar":
        return (
          <div>
            <h3>Configurar mi cuenta</h3>
            <p>Ajustes de privacidad, notificaciones y preferencias.</p>
          </div>
        );
      case "dispositivos":
        return (
          <div>
            <h3>Dispositivos vinculados</h3>
            <p>Lista de dispositivos autorizados en esta cuenta.</p>
          </div>
        );
      case "cmr":
        return (
          <div>
            <h3>Pagar mi CMR</h3>
            <p>Opción para gestionar y pagar la tarjeta CMR.</p>
          </div>
        );
      case "cerrar":
        return (
          <div>
            <h3>Cerrar sesión</h3>
            <p>Al hacer clic aquí, el usuario cerrará su sesión.</p>
          </div>
        );
      default:
        return <p>Selecciona una opción del menú.</p>;
    }
  };

  return (
    <div className="perfil-container">
      {/* 🧑 Saludo */}
      <h2 className="perfil-titulo">Hola, Sebastian Leonardo</h2>

      {/* 🔹 Menú superior */}
      <div className="perfil-menu-superior">
        <div className="perfil-tab activo">
          <i className="bi bi-bag-check perfil-icon"></i>
          <span>Mis compras</span>
        </div>
        <div className="perfil-tab activo">
          <i className="bi bi-person-circle perfil-icon"></i>
          <span>Mi perfil</span>
        </div>
        <div className="perfil-tab">
          <i className="bi bi-question-circle perfil-icon"></i>
          <span>Ayuda</span>
        </div>
      </div>

      {/* 🔹 Contenido principal */}
      <div className="perfil-contenido">
        {/* Sidebar */}
        <div className="perfil-sidebar">
          <ul>
            <li
              className={seccionActiva === "datos" ? "activo" : ""}
              onClick={() => setSeccionActiva("datos")}
            >
              <i className="bi bi-person-lines-fill me-2"></i> Datos personales
            </li>
            <li
              className={seccionActiva === "direcciones" ? "activo" : ""}
              onClick={() => setSeccionActiva("direcciones")}
            >
              <i className="bi bi-geo-alt-fill me-2"></i> Direcciones
            </li>
            <li
              className={seccionActiva === "pagos" ? "activo" : ""}
              onClick={() => setSeccionActiva("pagos")}
            >
              <i className="bi bi-credit-card-2-front me-2"></i> Medios de pago
            </li>
            <li
              className={seccionActiva === "reembolsos" ? "activo" : ""}
              onClick={() => setSeccionActiva("reembolsos")}
            >
              <i className="bi bi-arrow-repeat me-2"></i> Datos para reembolso
            </li>
            <li
              className={seccionActiva === "listas" ? "activo" : ""}
              onClick={() => setSeccionActiva("listas")}
            >
              <i className="bi bi-heart-fill me-2"></i> Mis listas
            </li>
            <li
              className={seccionActiva === "configurar" ? "activo" : ""}
              onClick={() => setSeccionActiva("configurar")}
            >
              <i className="bi bi-gear-fill me-2"></i> Configurar mi cuenta
            </li>
            <li
              className={seccionActiva === "dispositivos" ? "activo" : ""}
              onClick={() => setSeccionActiva("dispositivos")}
            >
              <i className="bi bi-phone-fill me-2"></i> Dispositivos vinculados
            </li>
            <li
              className={seccionActiva === "cmr" ? "activo" : ""}
              onClick={() => setSeccionActiva("cmr")}
            >
              <i className="bi bi-wallet2 me-2"></i> Pagar mi CMR
            </li>
            <li
              className={seccionActiva === "cerrar" ? "activo" : ""}
              onClick={() => setSeccionActiva("cerrar")}
            >
              <i className="bi bi-box-arrow-right me-2"></i> Cerrar sesión
            </li>
          </ul>
        </div>

        {/* Contenido dinámico */}
        <div className="perfil-datos">{renderContenido()}</div>
      </div>
    </div>
  );
}

export default Perfil;
