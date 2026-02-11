import { Link } from 'react-router-dom';
import { Navbar, Nav, Container, Form, FormControl } from 'react-bootstrap';
import { FaShoppingBag, FaUser, FaSearch } from 'react-icons/fa';
import './Navbar.css';
import logoImg from '../assets/LLAMAPHONE/logo.png';
import { useState, useEffect, useRef } from 'react';
import { useCarrito } from '../context/CarritoContext'; // 👈 Contexto del carrito

function NavigationBar() {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef(null);

  const { carrito } = useCarrito();

  const handleSearchClick = () => setShowSearch(!showSearch);
  const handleSearchChange = (e) => setSearchQuery(e.target.value);
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    console.log('Buscando:', searchQuery);
  };

  const handleToggleDropdown = () => {
    setShowDropdown((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <Navbar expand="lg" className="nike-navbar shadow-sm" sticky="top">
      <Container>
        {/* 🔹 Logo */}
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-3">
          <img src={logoImg} alt="LlamaPhone Logo" style={{ height: '50px' }} />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />

        <Navbar.Collapse id="navbar-nav" className="justify-content-between">
          {/* 🔹 Enlaces principales */}
          <Nav className="mx-auto">
            <Nav.Link as={Link} to="/">Inicio</Nav.Link>
            <Nav.Link as={Link} to="/iphones">Iphones</Nav.Link>
            <Nav.Link as={Link} to="/accesories">Accesories</Nav.Link>
            <Nav.Link as={Link} to="/airpods">AirPods</Nav.Link>
            <Nav.Link as={Link} to="/contacto">Contáctanos</Nav.Link>
          </Nav>

          {/* 🔹 Íconos e interacción */}
          <Nav className="position-relative align-items-center">
            {/* 🔍 Buscar */}
        <div style={{ position: 'relative', marginRight: '10px', zIndex: 2000 }}>
  <FaSearch
    style={{ cursor: 'pointer', fontSize: '0.95rem', zIndex: 2001 }}
    onClick={handleSearchClick}
  />
  {showSearch && (
    <Form
      onSubmit={handleSearchSubmit}
      style={{
        position: 'absolute',
        top: '28px',
        right: '0',
        backgroundColor: 'white',
        padding: '5px',
        borderRadius: '8px',
        border: '1px solid #ccc',
        zIndex: 3000,
        display: 'flex',
      }}
    >
      <FormControl
        type="text"
        placeholder="Buscar..."
        value={searchQuery}
        onChange={handleSearchChange}
        style={{ width: '150px' }}
      />
    </Form>
  )}
</div>

            {/* 🛒 Carrito */}
            <Nav.Link as={Link} to="/carrito" className="position-relative me-3">
              <FaShoppingBag style={{ fontSize: '1rem' }} />
              {carrito.length > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '-5px',
                    right: '-8px',
                    backgroundColor: 'red',
                    color: 'white',
                    borderRadius: '50%',
                    padding: '2px 5px',
                    fontSize: '0.65rem',
                  }}
                >
                  {carrito.length}
                </span>
              )}
            </Nav.Link>

            {/* 👤 Perfil */}
            <div className="profile-dropdown" ref={dropdownRef}>
              <FaUser
                style={{ cursor: 'pointer', fontSize: '1rem' }}
                onClick={handleToggleDropdown}
              />
              {showDropdown && (
                <div className="dropdown-menu-custom show">
                  <Link to="/login" className="dropdown-item-custom">Login</Link>
                  <Link to="/registro" className="dropdown-item-custom">Register</Link>
                  <Link to="/perfil" className="dropdown-item-custom">Mi cuenta</Link>
                </div>
              )}
            </div>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;
