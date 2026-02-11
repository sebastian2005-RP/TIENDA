import React from "react";
import { Card, Button, Row, Col } from "react-bootstrap";

const SugerenciaToast = ({ productos, onAgregar, onClose }) => {
  return (
    <div
      className="position-fixed bottom-0 start-50 translate-middle-x mb-4"
      style={{ zIndex: 9999 }}
    >
      <Card
        className="shadow-lg border-0 rounded-4 p-3"
        style={{
          backgroundColor: "#fff",
          width: "420px",
          maxWidth: "90vw",
          animation: "slideUp 0.4s ease",
        }}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6 className="fw-bold mb-0">🛒 Y si le sumas...</h6>
          <Button
            variant="outline-dark"
            size="sm"
            className="rounded-circle py-0 px-2"
            onClick={onClose}
            style={{ lineHeight: "1rem", fontSize: "0.8rem" }}
          >
            ✕
          </Button>
        </div>

        <Row>
          {productos.map((prod) => (
            <Col xs={6} key={prod.id} className="mb-3">
              <Card
                className="border-0 shadow-sm"
                style={{
                  borderRadius: "14px",
                  background: "#f8f9fa",
                }}
              >
                <Card.Img
                  variant="top"
                  src={prod.img}
                  alt={prod.nombre}
                  style={{
                    height: "100px",
                    objectFit: "cover",
                    borderTopLeftRadius: "14px",
                    borderTopRightRadius: "14px",
                  }}
                />
                <Card.Body className="p-2 text-center">
                  <Card.Title className="fs-6 mb-1">{prod.nombre}</Card.Title>
                  <Card.Text className="text-muted small mb-1">
                    {prod.descripcion}
                  </Card.Text>
                  <div className="text-muted small mb-1">
                    Stock: {prod.stock}
                  </div>
                  <div className="fw-semibold text-primary mb-2">
                    S/{prod.precio}
                  </div>
                  <Button
                    variant="dark"
                    size="sm"
                    className="rounded-pill px-3 py-1"
                    onClick={() => onAgregar(prod)}
                  >
                    Añadir
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      {/* 💫 Animación */}
      <style>
        {`
          @keyframes slideUp {
            from {
              transform: translate(-50%, 30px);
              opacity: 0;
            }
            to {
              transform: translate(-50%, 0);
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  );
};

export default SugerenciaToast;
