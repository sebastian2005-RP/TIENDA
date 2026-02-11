import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';
import { FaShoppingCart } from 'react-icons/fa';
import { useCarrito } from '../context/CarritoContext';
import { Link } from 'react-router-dom'; // ✅ Importar Link

import producto1 from '../assets/HECHOS/DINO Y CBUM BUSO.png';
import producto2 from '../assets/HECHOS/LEVRONE BUSO.png';
import producto3 from '../assets/HECHOS/polo2.png';

function Catalogo() {
  const [cantidades, setCantidades] = useState({});
  const { agregarAlCarrito } = useCarrito();

  const productos = [
    { id: 1, title: 'Buso DINO & CBUM', price: 'S/79.90', img: producto1, stock: 10 },
    { id: 2, title: 'Buso Kevin Levrone', price: 'S/79.90', img: producto2, stock: 5 },
    { id: 3, title: 'Polo TREMBO', price: 'S/49.90', img: producto3, stock: 9 },
    { id: 4, title: 'Polo TREMBO', price: 'S/49.90', img: producto3, stock: 8 },
    { id: 5, title: 'Polo TREMBO', price: 'S/49.90', img: producto3, stock: 8 },
    { id: 6, title: 'Polo TREMBO', price: 'S/49.90', img: producto3, stock: 8 },
    { id: 7, title: 'Polo TREMBO', price: 'S/49.90', img: producto3, stock: 8 },
    { id: 8, title: 'Polo TREMBO', price: 'S/49.90', img: producto3, stock: 8 },
    { id: 9, title: 'Polo TREMBO', price: 'S/49.90', img: producto3, stock: 8 },
  ];

  const handleCantidadChange = (id, value) => {
    setCantidades(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleAddToCart = (producto) => {
    const cantidad = parseInt(cantidades[producto.id]) || 1;

    const productoParaCarrito = {
      id: producto.id,
      nombre: producto.title,
      precio: parseFloat(producto.price.replace('S/', '').trim()),
      cantidad: cantidad,
      imagen: producto.img
    };

    agregarAlCarrito(productoParaCarrito);
    alert(`${cantidad} unidad(es) de ${producto.title} añadido(s) al carrito`);
  };

  return (
    <Container className="my-5">
      <h2 className="mb-4 fw-bold text-center">Catálogo Completo</h2>
      <Row>
        {productos.map((prod, idx) => (
          <Col md={4} sm={6} xs={12} key={idx} className="mb-4">
            <Card className="h-100 shadow-sm product-card">
              {/* Imagen con Link al detalle */}
              <Link to={`/producto/${prod.id}`}>
                <Card.Img
                  variant="top"
                  src={prod.img}
                  style={{ height: '400px', objectFit: 'cover', cursor: 'pointer' }}
                />
              </Link>

              <Card.Body>
                <Card.Title>{prod.title}</Card.Title>
                <Card.Text className="text-muted small">
                  Ropa deportiva exclusiva de Skyper.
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

export default Catalogo;
