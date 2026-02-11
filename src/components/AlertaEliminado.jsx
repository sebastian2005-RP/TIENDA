// src/components/AlertaEliminado.jsx
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle, FaTrashAlt } from "react-icons/fa";

function AlertaEliminado({ mensaje, producto }) {
  if (!mensaje) return null;

  const esEliminado = mensaje.toLowerCase().includes("eliminado");
  const esAgregado =
    mensaje.toLowerCase().includes("añadido") ||
    mensaje.toLowerCase().includes("agregado");

  return (
    <AnimatePresence>
      {mensaje && (
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -40, opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="position-fixed top-0 start-50 translate-middle-x mt-4"
          style={{
            zIndex: 3000,
            minWidth: "380px",
            background: "#f7f7f7",
            borderRadius: "14px",
            border: "1px solid #e2e2e2",
            boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
            pointerEvents: "none",
            overflow: "hidden",
          }}
        >
          {/* Contenido principal */}
          <div
            className="d-flex align-items-center gap-3 px-3 py-3"
            style={{
              color: "#000000ff",
              fontWeight: 500,
              fontSize: "0.95rem",
            }}
          >
            {/* 🖼️ Imagen del producto */}
            {producto?.img || producto?.imagen ? (
              <img
                src={producto.img || producto.imagen}
                alt={producto.nombre || "Producto"}
                style={{
                  width: "50px",
                  height: "50px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  border: "1px solid #ddd",
                }}
              />
            ) : null}

            {/* Texto e ícono */}
            <div className="d-flex flex-column flex-grow-1">
              <div className="d-flex align-items-center gap-2">
                {esEliminado ? (
                  <FaTrashAlt size={18} style={{ color: "#d63031" }} />
                ) : esAgregado ? (
                  <FaCheckCircle size={18} style={{ color: "#2ecc71" }} />
                ) : null}
                <span>{mensaje}</span>
              </div>

              {producto?.nombre && (
                <span className="text-muted small">{producto.nombre}</span>
              )}
            </div>
          </div>

          {/* Barra inferior animada */}
          <motion.div
            initial={{ width: "100%" }}
            animate={{ width: "0%" }}
            transition={{ duration: 3, ease: "linear" }}
            style={{
              height: "3px",
              background: esEliminado
                ? "#ff7675"
                : esAgregado
                ? "#2ecc71"
                : "#dcdcdc",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AlertaEliminado;
