import React, { useState, useEffect } from "react";
import { Modal, Image } from "react-bootstrap";
import { useNavigate } from "react-router-dom"; // 👈 importa esto
import promoImg from "../assets/LLAMAPHONE/IPHONE 16 - 128GB.png"; 

function Anuncio() {
  const [show, setShow] = useState(false);
  const navigate = useNavigate(); // 👈 para redirigir

  useEffect(() => {
    const yaMostrado = sessionStorage.getItem("anuncioMostrado");
    if (!yaMostrado) {
      const timer = setTimeout(() => setShow(true), 800);
      sessionStorage.setItem("anuncioMostrado", "true");
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => setShow(false);

  const handleClickProducto = () => {
    handleClose();
    navigate("/producto/4"); // 👈 redirige al producto con id=4
  };

  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      backdrop="static"
      keyboard={false}
      contentClassName="bg-transparent border-0 shadow-none position-relative"
    >
      {/* ❌ Botón de cierre */}
      <button
        onClick={handleClose}
        style={{
          position: "absolute",
          top: "8px",
          left: "8px",
          backgroundColor: "black",
          border: "none",
          color: "white",
          fontSize: "1rem",
          fontWeight: "bold",
          cursor: "pointer",
          width: "26px",
          height: "26px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          lineHeight: "1",
        }}
        aria-label="Cerrar anuncio"
      >
        ✕
      </button>

      {/* 🖼 Imagen del anuncio con clic */}
      <Image
        src={promoImg}
        alt="Anuncio promocional"
        fluid
        onClick={handleClickProducto} // 👈 clic lleva al producto
        style={{
          maxWidth: "700px",
          borderRadius: "12px",
          cursor: "pointer", // 👈 para indicar que es clickeable
        }}
      />
    </Modal>
  );
}

export default Anuncio;
