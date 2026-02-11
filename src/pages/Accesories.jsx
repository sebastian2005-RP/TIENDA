import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';
import { FaShoppingCart } from 'react-icons/fa';
import { useCarrito } from '../context/CarritoContext';
import { Link } from 'react-router-dom';

// 📱 Imágenes de los productos (asegúrate que existan en esta ruta exacta)
import Cubo from '../assets/LLAMAPHONE/Cubo/Cubo.png';
import iphone11 from '../assets/LLAMAPHONE/iphone 12/iphone12.png';
import iphone16 from '../assets/LLAMAPHONE/iphone 16/iphone 16.png'; // cambia si tienes otra imagen

function Iphones() {
  const [cantidades, setCantidades] = useState({});
  const { agregarAlCarrito } = useCarrito();

  // 🔹 Lista de productos
  const productos = [
    { id: 5, title: 'Cargador Apple 20W Tipo C Original Y Carga Rápida', descripcion: 'Rendimiento potente y diseño premium.', price: 'S/1,350', img: Cubo, stock: 5 },
    { id: 6, title: 'Case Space Protector para iPhone 16 - Transparente', price: 'S/930', img: iphone11, stock: 5 },
    { id: 7, title: 'Usb-c To Lightning Cable', price: 'S/2,630', img: iphone16, stock: 3 },
  ];

  const handleCantidadChange = (id, value) => {
    setCantidades((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleAddToCart = (producto) => {
    const cantidad = parseInt(cantidades[producto.id]) || 1;

    const precioNumerico = parseFloat(
      producto.price.replace('S/', '').replace(',', '').trim()
    );

    const productoParaCarrito = {
      id: producto.id,
      nombre: producto.title,
      precio: precioNumerico,
      cantidad: cantidad,
      img: producto.img,
      descripcion: producto.descripcion,
    };

    agregarAlCarrito(productoParaCarrito);
    // 🟢 Se eliminó el alert
  };

  return (
    <Container className="my-5">
      <h2 className="mb-4 fw-bold text-center">iPhones</h2>
      <Row>
        {productos.map((prod) => (
          <Col md={4} sm={6} xs={12} key={prod.id} className="mb-4">
            <Card className="h-100 shadow-sm product-card">
              <Link to={`/producto/${prod.id}`}>
                <Card.Img
                  variant="top"
                  src={prod.img}
                  alt={prod.title}
                  style={{
                    height: '400px',
                    objectFit: 'cover',
                    cursor: 'pointer',
                    borderRadius: '10px',
                  }}
                />
              </Link>

              <Card.Body>
                <Card.Title>{prod.title}</Card.Title>
                <Card.Text className="text-muted small">
                  Tecnología Apple al mejor precio. ¡Llévate el tuyo hoy!
                </Card.Text>
                <Card.Text className="fw-bold text-primary">{prod.price}</Card.Text>

                <div className="d-flex align-items-center justify-content-between mt-3 gap-2 flex-wrap">
                  <Form.Control
                    type="number"
                    min={1}
                    max={prod.stock}
                    value={cantidades[prod.id] || 1}
                    onChange={(e) => handleCantidadChange(prod.id, e.target.value)}
                    style={{ width: '70px' }}
                  />
                  <div className="text-muted small">Stock: {prod.stock}</div>
                  <Button
                    variant="light"
                    className="border d-flex align-items-center"
                    onClick={() => handleAddToCart(prod)}
                  >
                    <FaShoppingCart className="me-2" />
                    Añadir al carrito
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Iphones;
