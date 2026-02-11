import React, { useState } from 'react';
import Carousel from 'react-bootstrap/Carousel';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { FaShoppingCart, FaTruck, FaArrowRight, FaInstagram, FaTiktok, FaCheckCircle } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';
import { useCarrito } from '../context/CarritoContext';
import FloatingChatBot from '../components/FloatingChatBot';

// 🖼️ Imágenes locales
import promo1Img from '../assets/LLAMAPHONE/banner2.png';
import promo2Img from '../assets/LLAMAPHONE/banner1.png';
import IphoneImg from '../assets/LLAMAPHONE/Iphones.png';
import AccesoriesImg from '../assets/LLAMAPHONE/Accesorios.png';
import AirpodsImg from '../assets/LLAMAPHONE/Airpods.png';
import Iphone13Img from '../assets/LLAMAPHONE/iphone 13/iphone 13.png';
import Iphone11Img from '../assets/LLAMAPHONE/iphone 12/iphone12.png';
import Airpods2gImg from '../assets/LLAMAPHONE/Airpods2.png';
import Cubo1Img from '../assets/LLAMAPHONE/Cubo/Cubo.png';
import Cubo12Img from '../assets/LLAMAPHONE/Cubo/Cubo12.png';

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

function Home() {
  const navigate = useNavigate();
  const { agregarAlCarrito } = useCarrito();
  const [showModal, setShowModal] = useState(false);
  const [productoAgregado, setProductoAgregado] = useState(null);

  // 🛍️ Productos destacados
  const productos = [
    {
      id: 1,
      nombre: 'IPHONE 13 128GB',
      precio: 1350,
      img: Iphone13Img,
      stock: 2,
      descripcion: 'Rendimiento potente y diseño premium.',
    },
    {
      id: 2,
      nombre: 'IPHONE 12 64GB',
      precio: 930,
      img: Iphone11Img,
      stock: 1,
      descripcion: 'No pierdas la oportunidad de adquirir tu nuevo móvil.',
    },
    {
      id: 3,
      nombre: 'AIRPODS PRO 2DA GENERACIÓN',
      precio: 99.99,
      img: Airpods2gImg,
      stock: 8,
      descripcion: 'Sonido envolvente y cancelación de ruido mejorada.',
    },
  ];

  // ✅ Controlar cantidad por producto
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

  // ✅ Agregar al carrito
  const handleAddToCart = (producto) => {
    const cantidad = cantidades[producto.id];
    if (cantidad > producto.stock) {
      alert(`Solo hay ${producto.stock} unidades disponibles de ${producto.nombre}`);
      return;
    }

    const productoFormateado = {
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      img: producto.img,
      descripcion: producto.descripcion,
      cantidad,
      stock: producto.stock,
    };

    agregarAlCarrito(productoFormateado);

    if (producto.nombre.toLowerCase().includes("iphone")) {
  setProductoAgregado(productoFormateado);
  setShowModal(true);
}
  };

  // ➕ Agregar accesorio desde el modal
  const handleAddAccessory = (acc) => {
    agregarAlCarrito({
      id: acc.id,
      nombre: acc.nombre,
      precio: parseFloat(acc.precio.replace("S/", "").replace(",", "").trim()),
      cantidad: 1,
      img: acc.img,
      stock: 10,
    });
  };

  return (
    <div style={{ position: 'relative' }}>
      <Container className="mt-4">
        <p className="mb-4 text-center text-muted small">
          <FaTruck className="me-1" /> Envío gratis a todo Lima
        </p>

        {/* 🖼️ Carrusel */}
        <Carousel className="mb-5 rounded overflow-hidden shadow">
          <Carousel.Item>
            <img className="d-block w-100" src={promo1Img} alt="Promoción 1" style={{ height: '500px', objectFit: 'cover' }} />
          </Carousel.Item>
          <Carousel.Item>
            <img className="d-block w-100" src={promo2Img} alt="Promoción 2" style={{ height: '500px', objectFit: 'cover' }} />
          </Carousel.Item>
        </Carousel>

        {/* 🗂️ Categorías */}
        <h2 className="mb-4 fw-bold">Categorías</h2>
        <Row className="mb-5">
          {[{ title: 'Iphone', img: IphoneImg },
            { title: 'Accesories', img: AccesoriesImg },
            { title: 'AirPods', img: AirpodsImg },
          ].map((cat, idx) => (
            <Col md={4} key={idx} className="mb-4">
              <Card className="h-100 shadow-sm category-card hover-zoom">
                <Card.Img variant="top" src={cat.img} style={{ height: '400px', objectFit: 'cover' }} />
                <Card.Body className="text-center">
                  <Card.Title>{cat.title}</Card.Title>
                  <Button variant="outline-dark" onClick={() => navigate('/catalogo')}>
                    Ver Productos <FaArrowRight className="ms-2" />
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* 🌟 Productos destacados */}
        <h2 className="mb-4 fw-bold">Promoción Otoño 2025</h2>
        <Row>
          {productos.map((prod) => {
            const cantidadActual = cantidades[prod.id];
            const stockDisponible = prod.stock;

            return (
              <Col md={4} sm={6} xs={12} key={prod.id} className="mb-4">
                <Card className="h-100 shadow-sm product-card">
                  <Link to={`/producto/${prod.id}`}>
                    <Card.Img variant="top" src={prod.img} style={{ height: '350px', objectFit: 'cover' }} />
                  </Link>
                  <Card.Body>
                    <Card.Title>{prod.nombre}</Card.Title>
                    <Card.Text className="text-muted small">{prod.descripcion}</Card.Text>
                    <Card.Text className="fw-bold text-primary">S/{prod.precio}</Card.Text>

                    {/* ✅ Control de cantidad con + y − */}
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

                      <span className="text-muted small ms-2">(Stock: {stockDisponible})</span>
                    </div>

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

        {/* Ver más */}
        <div className="text-center mt-4">
          <Button variant="dark" onClick={() => navigate('/catalogo')}>
            Ver más productos <FaArrowRight className="ms-2" />
          </Button>
        </div>

        {/* Redes */}
        <section className="my-5 p-4 text-center bg-light rounded shadow-sm">
          <h4 className="fw-bold mb-3">¡Síguenos en nuestras redes!</h4>
          <div className="d-flex justify-content-center gap-3">
            <a href="https://www.instagram.com/llamaphonepe/" target="_blank" rel="noopener noreferrer" className="text-dark fs-4">
              <FaInstagram />
            </a>
            <a href="https://www.tiktok.com/@llphone.peru" target="_blank" rel="noopener noreferrer" className="text-dark fs-4">
              <FaTiktok />
            </a>
          </div>
        </section>
      </Container>

      {/* 💬 Modal */}
      {showModal && productoAgregado && (
        <div className="overlay">
          <div className="modal-box">
            <FaCheckCircle color="green" size={28} />
            <h4>Producto agregado a tu carrito</h4>

            <div className="modal-product">
              <img src={productoAgregado.img} alt={productoAgregado.nombre} />
              <div>
                <p className="fw-bold">{productoAgregado.nombre}</p>
                <p className="text-muted">S/{productoAgregado.precio}</p>
              </div>
            </div>

            <p className="subtitle">¿Y si le sumas lo último?</p>
            <div className="modal-accessories">
              {accesorios.map((acc) => (
                <div key={acc.id} className="acc-card">
                  <Link to={`/producto/${acc.id}`} className="text-decoration-none text-dark">
                    <img src={acc.img} alt={acc.nombre} />
                    <p className="acc-name">{acc.nombre}</p>
                  </Link>
                  <p className="acc-price">{acc.precio}</p>
                  <button className="btn-small" onClick={() => handleAddAccessory(acc)}>
                    Agregar
                  </button>
                </div>
              ))}
            </div>

            <div className="modal-buttons">
              <button className="btn-outline" onClick={() => setShowModal(false)}>
                Seguir comprando
              </button>
              <Link to="/carrito" className="btn-dark">
                Ir al carrito
              </Link>
            </div>
          </div>
        </div>
      )}

      <FloatingChatBot />
    </div>
  );
}

export default Home;
