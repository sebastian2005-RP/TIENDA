import React from 'react';
import { Card, Form, Button } from 'react-bootstrap';
import { FaUser, FaLock } from 'react-icons/fa';

function Login() {
  const handleLogin = (e) => {
    e.preventDefault();
    alert('Inicio de sesión exitoso');
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        height: '65vh',
        overflow: 'hidden',
        backgroundColor: '#f8f9fa' // Color de fondo opcional
      }}
    >
      <Card style={{ width: '450px' }} className="shadow p-4">
        <h3 className="text-center mb-4 fw-bold">Iniciar Sesión</h3>
        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>
              <FaUser className="me-2" />
              Correo electrónico
            </Form.Label>
            <Form.Control type="email" placeholder="Ingresa tu correo" required />
          </Form.Group>

          <Form.Group className="mb-4" controlId="formBasicPassword">
            <Form.Label>
              <FaLock className="me-2" />
              Contraseña
            </Form.Label>
            <Form.Control type="password" placeholder="Ingresa tu contraseña" required />
          </Form.Group>

          <Button variant="dark" type="submit" className="w-100">
            Ingresar
          </Button>
        </Form>
        <div className="text-center mt-3">
          ¿No tienes cuenta? <a href="/registro">Regístrate aquí</a>
        </div>
      </Card>
    </div>
  );
}

export default Login;
