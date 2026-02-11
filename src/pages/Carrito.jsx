// src/pages/Carrito.jsx
import React from "react";
import { useCarrito } from "../context/CarritoContext";
import { Button, Row, Col, Card, Container } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaArrowRight } from "react-icons/fa";

// 🖼️ Imágenes de ejemplo
import IphoneImg from "../assets/LLAMAPHONE/iphone 13/iphone 13.png";
import AirpodsImg from "../assets/LLAMAPHONE/Airpods2.png";
import AccesoriesImg from "../assets/LLAMAPHONE/iphone 12/iphone12.png";
import WatchImg from "../assets/LLAMAPHONE/iphone 13/iphone 13.png";
import MacImg from "../assets/LLAMAPHONE/iphone 13/iphone 13.png";

function Carrito() {
  const { carrito, eliminarDelCarrito, vaciarCarrito, agregarAlCarrito } = useCarrito();
  const navigate = useNavigate();

  // 🧮 Calcular total
  const total = carrito.reduce((acc, item) => {
    const precio = parseFloat(item.price || item.precio || 0);
    return acc + precio * (item.cantidad || 1);
  }, 0);

  // Productos recomendados
  const productos = [
    { id: 1, nombre: "iPhone 15 Pro Max", descripcion: "Potencia y diseño de última generación.", precio: 6999, stock: 5, img: IphoneImg },
    { id: 2, nombre: "AirPods Pro 2", descripcion: "Cancelación de ruido y sonido envolvente.", precio: 1299, stock: 10, img: AirpodsImg },
    { id: 3, nombre: "Accesorios Apple", descripcion: "Fundas, cables y más para tu iPhone.", precio: 199, stock: 15, img: AccesoriesImg },
    { id: 4, nombre: "Apple Watch Series 9", descripcion: "Salud, deporte y estilo en tu muñeca.", precio: 2499, stock: 8, img: WatchImg },
    { id: 5, nombre: "MacBook Pro", descripcion: "Rendimiento profesional y elegante diseño.", precio: 8999, stock: 4, img: MacImg },
  ];

  // 🧺 Si el carrito está vacío
  if (carrito.length === 0) {
    return (
      <Container className="mt-5 mb-5 text-center">
        <h2 className="fw-bold mb-3">Tu carrito está vacío 🛒</h2>
        <p className="text-muted mb-5">
          Aún no has agregado ningún producto. ¡Aprovecha nuestras promociones!
        </p>

        {/* 🔹 Recomendados siempre visibles */}
        <Row className="justify-content-center">
          {productos.map((prod) => (
            <Col lg={2} md={3} sm={4} xs={6} key={prod.id} className="mb-4">
              <Card className="h-100 shadow-sm border-0 rounded-4" style={{ cursor: "pointer" }}>
                <Link to={`/producto/${prod.id}`}>
                  <Card.Img
                    variant="top"
                    src={prod.img}
                    style={{ height: "180px", objectFit: "cover", borderRadius: "14px 14px 0 0" }}
                  />
                </Link>

                <Card.Body className="p-2 text-center">
                  <Card.Title className="fs-6 mb-1">{prod.nombre}</Card.Title>
                  <Card.Text className="text-muted small mb-1">{prod.descripcion}</Card.Text>
                  <Card.Text className="fw-bold text-primary mb-2 fs-6">S/{prod.precio}</Card.Text>

                  <div className="d-flex flex-column align-items-center gap-2">
                    <div className="text-muted small">Stock: {prod.stock}</div>

                    <Button
                      variant="light"
                      className="border d-flex align-items-center justify-content-center py-1 px-2 rounded-pill"
                      style={{ fontSize: "0.8rem" }}
                      onClick={() => agregarAlCarrito({ ...prod, cantidad: 1 })}
                    >
                      <FaShoppingCart className="me-2" size={13} />
                      Añadir
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <div className="text-center mt-4">
          <Button
            variant="dark"
            className="d-flex align-items-center mx-auto rounded-pill px-4 py-2"
            onClick={() => navigate("/catalogo")}
          >
            Ver más productos <FaArrowRight className="ms-2" />
          </Button>
        </div>
      </Container>
    );
  }

  // 🛒 Si hay productos en el carrito
  return (
    <Container className="mt-5 mb-5">
      <Row>
        {/* 🧾 Listado de productos */}
        <Col lg={8} md={7} sm={12}>
          <h2 className="fw-bold mb-4">Tu carrito</h2>

          <div style={{ maxHeight: "70vh", overflowY: "auto", paddingRight: "10px" }}>
            {carrito.map((item) => {
              const precio = parseFloat(item.price || item.precio || 0);
              const stockDisponible = item.stock || 1;
              const cantidadActual = item.cantidad || 1;

              return (
                <Card key={item.id} className="mb-3 shadow-sm border-0 rounded-4">
                  <Card.Body className="d-flex align-items-center flex-wrap">
                    <img
                      src={item.img || item.imagen}
                      alt={item.title || item.nombre}
                      style={{
                        width: "100px",
                        height: "100px",
                        objectFit: "cover",
                        borderRadius: "12px",
                        marginRight: "15px",
                      }}
                    />
                    <div className="flex-grow-1">
                      <h5 className="fw-bold mb-1">{item.title || item.nombre}</h5>
                      <p className="text-muted small mb-1">
                        {item.description || item.descripcion}
                      </p>
                      <p className="fw-semibold text-primary mb-1">S/{precio.toFixed(2)}</p>

                      {/* 🔢 Control de cantidad */}
                      <div className="d-flex align-items-center gap-2">
                        <label className="text-muted mb-0">Cantidad:</label>

                        <div
                          className="d-flex align-items-center border rounded-pill px-2"
                          style={{ width: "110px", justifyContent: "space-between" }}
                        >
                          {/* Botón − */}
                          <Button
                            variant="light"
                            size="sm"
                            className="py-0 px-2"
                            onClick={() => {
                              if (cantidadActual > 1) {
                                agregarAlCarrito({
                                  ...item,
                                  cantidad: cantidadActual - 1,
                                  __forzarCantidad: true,
                                });
                              }
                            }}
                          >
                            −
                          </Button>

                          <span>{cantidadActual}</span>

                          {/* Botón + */}
                          <Button
                            variant="light"
                            size="sm"
                            className="py-0 px-2"
                            onClick={() => {
                              if (cantidadActual < stockDisponible) {
                                agregarAlCarrito({
                                  ...item,
                                  cantidad: cantidadActual + 1,
                                  __forzarCantidad: true,
                                });
                              }
                            }}
                          >
                            +
                          </Button>
                        </div>

                        <span className="text-muted small ms-2">(Stock: {stockDisponible})</span>
                      </div>
                    </div>

                    {/* 🗑️ Botón eliminar */}
                    <div>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        className="rounded-pill px-3 py-1"
                        onClick={() => eliminarDelCarrito(item.id)}
                      >
                        Eliminar
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              );
            })}
          </div>
        </Col>

        {/* 💰 Resumen del pedido */}
        <Col lg={4} md={5} sm={12}>
          <Card className="shadow-sm p-3 border-0 rounded-4">
            <h5 className="fw-bold mb-3">Resumen del pedido</h5>
            <div className="d-flex justify-content-between mb-2">
              <span>Subtotal</span>
              <span>S/{total.toFixed(2)}</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span>Envío</span>
              <span className="text-success">Gratis 🚚</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between mb-3">
              <h5 className="fw-bold">Total</h5>
              <h5 className="fw-bold text-primary">S/{total.toFixed(2)}</h5>
            </div>

            <Button variant="success" className="w-100 mb-2 rounded-pill py-2 fw-semibold">
              Continuar compra
            </Button>
            <Button
              variant="outline-secondary"
              className="w-100 rounded-pill py-2"
              onClick={vaciarCarrito}
            >
              Vaciar carrito
            </Button>
          </Card>
        </Col>
      </Row>

      {/* 💡 Recomendaciones */}
      <div className="mt-5 text-center">
        <h3 className="fw-bold mb-4">Te recomendamos</h3>
        <Row className="justify-content-center">
          {productos.map((prod) => (
            <Col lg={2} md={3} sm={4} xs={6} key={prod.id} className="mb-4">
              <Card className="h-100 shadow-sm border-0 rounded-4" style={{ cursor: "pointer" }}>
                <Link to={`/producto/${prod.id}`}>
                  <Card.Img
                    variant="top"
                    src={prod.img}
                    style={{
                      height: "180px",
                      objectFit: "cover",
                      borderTopLeftRadius: "14px",
                      borderTopRightRadius: "14px",
                    }}
                  />
                </Link>

                <Card.Body className="p-2 text-center">
                  <Card.Title className="fs-6 mb-1">{prod.nombre}</Card.Title>
                  <Card.Text className="text-muted small mb-1">{prod.descripcion}</Card.Text>
                  <Card.Text className="fw-bold text-primary mb-2 fs-6">S/{prod.precio}</Card.Text>

                  <Button
                    variant="light"
                    className="border d-flex align-items-center justify-content-center py-1 px-2 rounded-pill mx-auto"
                    style={{ fontSize: "0.8rem" }}
                    onClick={() => agregarAlCarrito({ ...prod, cantidad: 1 })}
                  >
                    <FaShoppingCart className="me-2" size={13} />
                    Añadir
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </Container>
  );
}

export default Carrito;
