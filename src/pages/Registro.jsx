import React from 'react';
import { Card, Form, Button } from 'react-bootstrap';
import { FaUserPlus, FaLock, FaEnvelope } from 'react-icons/fa';

function Registro() {
  const handleRegistro = (e) => {
    e.preventDefault();
    // Aquí iría la lógica para registrar el usuario
    alert('Usuario registrado correctamente');
  };

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: '65vh' }}>
      <Card style={{ width: '450px' }} className="shadow p-4">
        <h3 className="text-center mb-4 fw-bold">Registro</h3>
        <Form onSubmit={handleRegistro}>
          <Form.Group className="mb-3">
            <Form.Label><FaUserPlus className="me-2" />Nombre completo</Form.Label>
            <Form.Control type="text" placeholder="Tu nombre completo" required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label><FaEnvelope className="me-2" />Correo electrónico</Form.Label>
            <Form.Control type="email" placeholder="Correo" required />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label><FaLock className="me-2" />Contraseña</Form.Label>
            <Form.Control type="password" placeholder="Crea una contraseña" required />
          </Form.Group>

          <Button variant="dark" type="submit" className="w-100">
            Registrarse
          </Button>
        </Form>
        <div className="text-center mt-3">
          ¿Ya tienes cuenta? <a href="/login">Inicia sesión</a>
        </div>
      </Card>
    </div>
  );
}

export default Registro;
