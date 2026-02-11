import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Modal } from "react-bootstrap";
import { FaShoppingCart, FaCheckCircle } from "react-icons/fa";
import { useCarrito } from "../context/CarritoContext";
import { Link } from "react-router-dom";

// 📱 Imágenes
import iphone13 from "../assets/LLAMAPHONE/iphone 13/iphone 13.png";
import iphone11 from "../assets/LLAMAPHONE/iphone 12/iphone12.png";
import iphone16 from "../assets/LLAMAPHONE/iphone 16/iphone 16.png";

// 🧩 Accesorios sugeridos
import Cubo1Img from "../assets/LLAMAPHONE/Cubo/Cubo.png";
import Cubo12Img from "../assets/LLAMAPHONE/case 16.png";

function Iphones() {
  const { agregarAlCarrito } = useCarrito();

  // 🔹 Lista de productos
  const productos = [
    {
      id: 1,
      nombre: "IPHONE 13 128GB",
      descripcion: "Rendimiento potente y diseño premium.",
      precio: 1350,
      img: iphone13,
      stock: 2,
    },
    {
      id: 2,
      nombre: "IPHONE 12 64GB",
      descripcion: "Rendimiento potente y diseño premium.",
      precio: 930,
      img: iphone11,
      stock: 1,
    },
    {
      id: 4,
      nombre: "IPHONE 16 128GB",
      descripcion: "Rendimiento potente y diseño premium.",
      precio: 2630,
      img: iphone16,
      stock: 2,
    },
  ];

  // 🎧 Accesorios sugeridos
  const accesorios = [
    {
      id: 5,
      nombre: "Cargador Original 20W",
      precio: "S/79.90",
      descripcion: "Carga rápida y segura para iPhone.",
      img: Cubo1Img,
    },
    {
      id: 11,
      nombre: "Cable USB-C a Lightning",
      precio: "S/49.90",
      descripcion: "Cable original 1m compatible con iPhone.",
      img: Cubo12Img,
    },
  ];

  // ✅ Control de cantidad
  const [cantidades, setCantidades] = useState(
    productos.reduce((acc, p) => ({ ...acc, [p.id]: 1 }), {})
  );

  const aumentar = (id, stock) => {
    setCantidades((prev) => ({
      ...prev,
      [id]: prev[id] < stock ? prev[id] + 1 : stock,
    }));
  };

  const disminuir = (id) => {
    setCantidades((prev) => ({
      ...prev,
      [id]: prev[id] > 1 ? prev[id] - 1 : 1,
    }));
  };

  // 💬 Modal control
  const [showModal, setShowModal] = useState(false);
  const [productoAgregado, setProductoAgregado] = useState(null);

  // 🛒 Agregar al carrito
  const handleAddToCart = (producto) => {
    const cantidad = cantidades[producto.id];
    if (cantidad > producto.stock) return;

    const productoParaCarrito = {
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad,
      img: producto.img,
      descripcion: producto.descripcion,
      stock: producto.stock,
    };

    agregarAlCarrito(productoParaCarrito);
    setProductoAgregado(productoParaCarrito);
    setShowModal(true);
  };

  // ➕ Agregar accesorio desde el modal
  const handleAddAccessory = (acc) => {
    agregarAlCarrito({
      id: acc.id,
      nombre: acc.nombre,
      precio: parseFloat(acc.precio.replace("S/", "").trim()),
      cantidad: 1,
      img: acc.img,
      stock: 10,
    });
  };

  return (
    <Container className="my-5">
      <h2 className="mb-4 fw-bold text-center">iPhones</h2>

      <Row>
        {productos.map((prod) => {
          const cantidadActual = cantidades[prod.id];
          const stockDisponible = prod.stock;

          return (
            <Col md={4} sm={6} xs={12} key={prod.id} className="mb-4">
              <Card className="h-100 shadow-sm product-card">
                <Link to={`/producto/${prod.id}`}>
                  <Card.Img
                    variant="top"
                    src={prod.img}
                    alt={prod.nombre}
                    style={{
                      height: "400px",
                      objectFit: "cover",
                      cursor: "pointer",
                      borderRadius: "10px",
                    }}
                  />
                </Link>

                <Card.Body>
                  <Card.Title>{prod.nombre}</Card.Title>
                  <Card.Text className="text-muted small">
                    {prod.descripcion}
                  </Card.Text>
                  <Card.Text className="fw-bold text-primary">
                    S/{prod.precio}
                  </Card.Text>

                  {/* 🔸 Control de cantidad */}
                  <div className="d-flex align-items-center gap-2 mt-3">
                    <label className="text-muted mb-0">Cantidad:</label>
                    <div
                      className="d-flex align-items-center border rounded-pill px-2"
                      style={{ width: "110px", justifyContent: "space-between" }}
                    >
                      <Button
                        variant="light"
                        size="sm"
                        className="py-0 px-2"
                        onClick={() => disminuir(prod.id)}
                      >
                        −
                      </Button>

                      <span>{cantidadActual}</span>

                      <Button
                        variant="light"
                        size="sm"
                        className="py-0 px-2"
                        onClick={() => aumentar(prod.id, stockDisponible)}
                      >
                        +
                      </Button>
                    </div>
                    <span className="text-muted small ms-2">
                      (Stock: {stockDisponible})
                    </span>
                  </div>

                  {/* 🛍️ Botón de añadir */}
                  <div className="d-flex justify-content-end mt-3">
                    <Button
                      variant="light"
                      className="border d-flex align-items-center"
                      onClick={() => handleAddToCart(prod)}
                    >
                      <FaShoppingCart className="me-2" /> Añadir
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* 💬 Modal con accesorios */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold text-success">
            <FaCheckCircle className="me-2" /> Producto agregado
          </Modal.Title>
        </Modal.Header>

        <Modal.Body className="text-center">
          {productoAgregado && (
            <>
              <div className="d-flex align-items-center justify-content-center mb-3">
                <img
                  src={productoAgregado.img}
                  alt={productoAgregado.nombre}
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "10px",
                    objectFit: "cover",
                  }}
                />
                <div className="ms-3 text-start">
                  <h6 className="mb-1">{productoAgregado.nombre}</h6>
                  <p className="text-muted mb-0">
                    S/{productoAgregado.precio}
                  </p>
                </div>
              </div>

              <p className="fw-semibold mb-3">También te puede interesar:</p>
              <Row>
                {accesorios.map((acc) => (
                  <Col xs={6} key={acc.id} className="mb-3">
                    <Card className="h-100">
                      <Link
                        to={`/producto/${acc.id}`}
                        className="text-decoration-none text-dark"
                      >
                        <Card.Img
                          variant="top"
                          src={acc.img}
                          alt={acc.nombre}
                          style={{
                            height: "100px",
                            objectFit: "cover",
                            borderRadius: "6px 6px 0 0",
                          }}
                        />
                        <Card.Body className="p-2">
                          <p
                            className="fw-semibold small mb-1"
                            style={{ fontSize: "0.85rem" }}
                          >
                            {acc.nombre}
                          </p>
                          <p
                            className="text-primary fw-bold mb-2"
                            style={{ fontSize: "0.8rem" }}
                          >
                            {acc.precio}
                          </p>
                        </Card.Body>
                      </Link>
                      <Button
                        variant="dark"
                        size="sm"
                        onClick={() => handleAddAccessory(acc)}
                      >
                        Agregar
                      </Button>
                    </Card>
                  </Col>
                ))}
              </Row>
            </>
          )}
        </Modal.Body>

        <Modal.Footer className="d-flex justify-content-between">
          <Button variant="outline-secondary" onClick={() => setShowModal(false)}>
            Seguir comprando
          </Button>
          <Link to="/carrito" className="btn btn-dark">
            Ir al carrito
          </Link>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default Iphones;
