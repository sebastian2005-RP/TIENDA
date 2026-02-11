import React from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';
import { FaShoppingCart } from 'react-icons/fa';
import { useCarrito } from '../context/CarritoContext';
import airpods1 from '../assets/LLAMAPHONE/Airpods2.png';
import airpods2 from '../assets/LLAMAPHONE/Airpods2.png';
import airpods3 from '../assets/LLAMAPHONE/Airpods2.png';

function Airpods() {
  const { agregarAlCarrito } = useCarrito();

  const productos = [
    { id: 301, nombre: 'AirPods 2da Gen', precio: 899, stock: 10, img: airpods1 },
    { id: 302, nombre: 'AirPods Pro', precio: 1299, stock: 8, img: airpods2 },
    { id: 303, nombre: 'AirPods Max', precio: 2499, stock: 5, img: airpods3 },
  ];

  return (
    <Container className="my-5">
      <h2 className="fw-bold mb-4 text-center">AirPods</h2>
      <Row>
        {productos.map((prod) => (
          <Col md={4} key={prod.id} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Img variant="top" src={prod.img} style={{ height: '350px', objectFit: 'cover' }} />
              <Card.Body>
                <Card.Title>{prod.nombre}</Card.Title>
                <Card.Text className="fw-bold text-primary">S/{prod.precio}</Card.Text>
                <Form.Control type="number" min={1} max={prod.stock} defaultValue={1} id={`cantidad-${prod.id}`} style={{ width: '70px' }} />
                <Button
                  className="mt-2 w-100 d-flex align-items-center justify-content-center"
                  variant="light"
                  onClick={() => {
                    const cantidad = parseInt(document.getElementById(`cantidad-${prod.id}`).value);
                    agregarAlCarrito(prod, cantidad);
                  }}
                >
                  <FaShoppingCart className="me-2" /> Añadir al carrito
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Airpods;
