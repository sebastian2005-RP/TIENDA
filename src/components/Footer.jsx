import { Container, Row, Col } from 'react-bootstrap';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer bg-dark text-white py-4">
      <Container>
        <Row>
          <Col md={3} sm={6} className="mb-3">
            <h5>Compañía</h5>
            <ul className="list-unstyled">
              <li>Sobre Nosotros</li>
              <li>Blog</li>
              <li>Trabaja con Nosotros</li>
              <li>Prensa</li>
            </ul>
          </Col>
          <Col md={3} sm={6} className="mb-3">
            <h5>Ayuda</h5>
            <ul className="list-unstyled">
              <li>Preguntas Frecuentes</li>
              <li>Envíos</li>
              <li>Devoluciones</li>
              <li>Contacto</li>
            </ul>
          </Col>
          <Col md={3} sm={6} className="mb-3">
            <h5>Legal</h5>
            <ul className="list-unstyled">
              <li>Política de Privacidad</li>
              <li>Términos y Condiciones</li>
              <li>Política de Cookies</li>
            </ul>
          </Col>
          <Col md={3} sm={6} className="mb-3">
            <h5>Síguenos</h5>
            <ul className="list-unstyled">
              <li>Facebook</li>
              <li>Instagram</li>
              <li>Twitter</li>
              <li>YouTube</li>
            </ul>
          </Col>
        </Row>
        <hr className="bg-light" />
        <p className="text-center">&copy; 2025 LLamaPhone. Calidad al mejor precio.</p>
      </Container>
    </footer>
  );
}

export default Footer;
