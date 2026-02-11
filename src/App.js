// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// 🔹 Componentes globales
import NavigationBar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Anuncio from './components/Anuncio';
import AlertaEliminado from './components/AlertaEliminado'; // ✅ alerta moderna global

// 🔹 Páginas principales
import Home from './pages/Home';
import Catalogo from './pages/Catalogo';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Perfil from './pages/Perfil';
import ProductDetail from './pages/ProductDetail';
import Carrito from './pages/Carrito';

// 🔹 Páginas adicionales
import Iphones from './pages/Iphone';
import Accesories from './pages/Accesories';
import Airpods from './pages/Airpods';
import Contacto from './pages/Contacto';

// 🔹 Panel de administración
import AdminDashboard from './pages/AdminDashboard';

// 🔹 Contextos globales
import { CarritoProvider, useCarrito } from './context/CarritoContext';
import { AdminProvider } from './context/AdminContext'; // ✅ nuevo contexto admin

// -------------------------------------------------------------

function AppContent() {
  const { alerta } = useCarrito(); // 👈 mensaje global del carrito

  return (
    <>
      {/* ✅ Alerta minimalista tipo Saga Falabella */}
      <AlertaEliminado mensaje={alerta} onClose={() => {}} />

      {/* 🔹 Rutas principales */}
      <main className="container mt-4 mb-5">
        <Routes>
          {/* 🏠 Público */}
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/iphones" element={<Iphones />} />
          <Route path="/accesories" element={<Accesories />} />
          <Route path="/airpods" element={<Airpods />} />
          <Route path="/contacto" element={<Contacto />} />

          {/* 👤 Usuario */}
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/perfil" element={<Perfil />} />

          {/* 🛒 Productos */}
          <Route path="/producto/:id" element={<ProductDetail />} />
          <Route path="/carrito" element={<Carrito />} />

          {/* ⚙️ Panel administrador */}
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </main>
    </>
  );
}

// -------------------------------------------------------------

function App() {
  return (
    <CarritoProvider>
      <AdminProvider>
        <Router>
          <ScrollToTop />
          <NavigationBar />
          <Anuncio /> {/* ✅ Banner superior global */}
          <AppContent />
          <Footer />
        </Router>
      </AdminProvider>
    </CarritoProvider>
  );
}

export default App;
