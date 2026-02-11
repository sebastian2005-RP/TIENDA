import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import {
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa";
import { SiGmail } from "react-icons/si"; // 🆕 Importamos el ícono de Gmail

function Contacto() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    mensaje: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Gracias ${formData.nombre}, tu mensaje fue enviado correctamente ✅`);
    setFormData({ nombre: "", email: "", mensaje: "" });
  };

  return (
    <div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      <Container className="py-5">
        {/* 🔹 Título en negro */}
        <h2
          className="text-center fw-bold mb-4"
          style={{ color: "#000000" }}
        >
          Contáctanos
        </h2>

        <p className="text-center text-muted mb-5">
          ¿Tienes dudas o deseas hacer un pedido personalizado? Escríbenos y te
          responderemos lo antes posible.
        </p>

        <Row className="g-4">
          {/* 📨 Formulario */}
          <Col lg={6}>
            <Card className="border-0 shadow-sm p-4 h-100 rounded-4">
              <Card.Body>
                <h4 className="fw-bold text-dark mb-4">Envíanos un mensaje</h4>
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Nombre completo</Form.Label>
                    <Form.Control
                      type="text"
                      name="nombre"
                      placeholder="Tu nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Correo electrónico</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="tucorreo@ejemplo.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>Mensaje</Form.Label>
                    <Form.Control
                      as="textarea"
                      name="mensaje"
                      rows={4}
                      placeholder="Escribe tu mensaje..."
                      value={formData.mensaje}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Button
                    type="submit"
                    variant="primary"
                    className="w-100 fw-semibold py-2"
                    style={{
                      backgroundColor: "#000000ff",
                      border: "none",
                      borderRadius: "10px",
                    }}
                  >
                    Enviar mensaje
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>

          {/* 📍 Información + Redes */}
          <Col lg={6}>
            <Card className="border-0 shadow-sm h-100 rounded-4 overflow-hidden">
              <Card.Body className="p-4">
                <h4 className="fw-bold text-dark mb-3">Información de contacto</h4>

                <p className="mb-2">
                  <a
                    href={`https://tinyurl.com/LlamaPhonePe`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-success text-decoration-none"
                  >
                    <FaWhatsapp className="me-2" /> +51 973 228 767
                  </a>
                </p>

                <p className="mb-2">
                  <a
                    href={`https://tinyurl.com/LlPhone`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-success text-decoration-none"
                  >
                    <FaWhatsapp className="me-2" /> +51 935 614 509
                  </a>
                </p>

                <p className="mb-4">
                  <a
                    href="mailto:llamaphone.pe@gmail.com"
                    className="text-danger text-decoration-none"
                  >
                    <SiGmail className="me-2" /> llamaphone.pe@gmail.com
                  </a>
                </p>

                <h6 className="fw-bold mt-4 mb-3">Síguenos en redes</h6>
                <div className="d-flex gap-3 fs-4 mb-4">
                  <a
                    href="https://www.instagram.com/llamaphonepe/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-danger"
                  >
                    <FaInstagram />
                  </a>

                  <a
                    href="https://www.tiktok.com/@llphone.peru"
                    target="_blank"
                    rel="noreferrer"
                    className="text-dark"
                  >
                    <FaTiktok />
                  </a>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Contacto;
