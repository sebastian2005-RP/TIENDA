import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaShoppingCart, FaCreditCard, FaCheckCircle } from "react-icons/fa";
import { useCarrito } from "../context/CarritoContext";
import "./ProductDetail.css";

// 📸 Imágenes
import Iphone13Img from "../assets/LLAMAPHONE/iphone 13/iphone 13.png";
import Iphone13_2Img from "../assets/LLAMAPHONE/iphone 13/iphone 132.png";
import Iphone13_3Img from "../assets/LLAMAPHONE/iphone 13/iphone 133.png";
import Iphone13_4Img from "../assets/LLAMAPHONE/iphone 13/iphone 134.png";
import Iphone13_5Img from "../assets/LLAMAPHONE/iphone 13/iphone 135.png";

import Iphone12Img from "../assets/LLAMAPHONE/iphone 12/iphone12.png";
import Iphone12_2Img from "../assets/LLAMAPHONE/iphone 12/iphone123.png";
import Iphone12_3Img from "../assets/LLAMAPHONE/iphone 12/iphone122.png";
import Iphone12_4Img from "../assets/LLAMAPHONE/iphone 12/iphone124.png";
import Iphone12_5Img from "../assets/LLAMAPHONE/iphone 12/iphone125.png";

import Iphone16Img from "../assets/LLAMAPHONE/iphone 16/iphone 16.png";
import Iphone16_2Img from "../assets/LLAMAPHONE/iphone 16/iphone 162.png";
import Iphone16_3Img from "../assets/LLAMAPHONE/iphone 16/iphone 163.png";
import Iphone16_4Img from "../assets/LLAMAPHONE/iphone 16/iphone 164.png";
import Iphone16_5Img from "../assets/LLAMAPHONE/iphone 16/iphone 165.png";

import AirpodsPro2Img from "../assets/LLAMAPHONE/Airpods2.png";
import Cubo1Img from "../assets/LLAMAPHONE/Cubo/Cubo.png";
import Cubo12Img from "../assets/LLAMAPHONE/Cubo/Cubo12.png";
import Cubo13Img from "../assets/LLAMAPHONE/Cubo/Cubo123.png";
import Cubo14Img from "../assets/LLAMAPHONE/Cubo/Cubo1234.png";
import Cubo15Img from "../assets/LLAMAPHONE/Cubo/Cubo12345.png";

// 📦 Lista de productos
const products = [
  {
    id: 1,
    title: "IPHONE 13 128GB",
    price: "S/1,350",
    stock: 2,
    images: [Iphone13Img, Iphone13_2Img, Iphone13_3Img, Iphone13_4Img, Iphone13_5Img],
    description:
      "El iPhone 13 de 128GB ofrece un rendimiento potente, cámara de alta calidad y batería de larga duración.",
    features: ["Pantalla Super Retina XDR de 6.1”", "Chip A15 Bionic", "Cámara dual 12 MP"],
    benefits: ["Gran autonomía", "Fotos nítidas", "Diseño elegante"],
  },
  {
    id: 2,
    title: "IPHONE 12 64GB",
    price: "S/1050",
    stock: 1,
    images: [Iphone12Img, Iphone12_2Img, Iphone12_3Img, Iphone12_4Img, Iphone12_5Img],
    description: "El iPhone 12 combina elegancia con conectividad 5G y cámara dual de 12 MP.",
    features: ["Pantalla OLED", "Chip A14 Bionic", "Cámara dual"],
    benefits: ["Fotos nítidas", "Rendimiento veloz", "Diseño premium"],
  },
  {
    id: 3,
    title: "AIRPODS PRO 2DA GENERACIÓN",
    price: "S/99.99",
    stock: 8,
    images: [AirpodsPro2Img],
    description: "Sonido superior con cancelación de ruido activa.",
    features: ["Chip H2", "Cancelación activa", "Modo transparencia"],
    benefits: ["Audio nítido", "Comodidad", "Autonomía prolongada"],
  },
  {
    id: 4,
    title: "IPHONE 16 128GB",
    price: "S/2630.00",
    stock: 3,
    images: [Iphone16Img, Iphone16_2Img, Iphone16_3Img, Iphone16_4Img, Iphone16_5Img],
    description: "El iPhone 16 lleva la potencia del chip A18 y cámara IA avanzada.",
    features: ["Pantalla ProMotion", "Chip A18", "Cámara IA"],
    benefits: ["Fotos Pro", "Fluidez total", "Diseño premium"],
  },
  {
    id: 5,
    title: "Cargador Original 20W",
    price: "S/79.90",
    stock: 10,
    images: [Cubo1Img, Cubo12Img, Cubo13Img, Cubo14Img, Cubo15Img],
    description: "Cargador original Apple de 20W compatible con todos los iPhone. Carga rápida y segura ⚡.",
    features: ["Carga rápida 20W", "Puerto USB-C", "Diseño compacto"],
    benefits: ["Protección contra sobrecarga", "Ideal para viajes", "Original Apple"],
  },
  {
    id: 11,
    title: "Cable USB-C a Lightning",
    price: "S/49.90",
    stock: 10,
    images: [Cubo12Img],
    description: "Cable original Apple USB-C a Lightning de 1 metro. Ideal para carga rápida y transferencia de datos.",
    features: ["Longitud: 1m", "Carga rápida", "Alta durabilidad"],
    benefits: ["Conexión estable", "Compatible con todos los iPhone", "Original Apple"],
  },
];

// 🧩 Accesorios sugeridos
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

function ProductDetail() {
  const { id } = useParams();
  const { agregarAlCarrito } = useCarrito();
  const product = products.find((p) => String(p.id) === String(id));
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(product?.images[0]);
  const [showModal, setShowModal] = useState(false);

  // 🩵 Reiniciar imagen al cambiar de producto
  useEffect(() => {
    if (product) {
      setSelectedImage(product.images[0]);
      setQuantity(1);
      setShowModal(false);
    }
  }, [id, product]);

  if (!product) return <h2 className="text-center mt-5">Producto no encontrado ❌</h2>;

  const handleQuantityChange = (e) => setQuantity(Number(e.target.value));

  const handleAddToCart = () => {
    const productoParaCarrito = {
      id: product.id,
      nombre: product.title,
      precio: parseFloat(product.price.replace("S/", "").replace(",", "").trim()),
      cantidad: quantity,
      imagen: selectedImage,
    };
    agregarAlCarrito(productoParaCarrito);

    if (product.title.toLowerCase().includes("iphone")) {
      setShowModal(true);
    }
  };

  const handleAddAccessory = (acc) => {
    agregarAlCarrito({
      id: acc.id,
      nombre: acc.nombre,
      precio: parseFloat(acc.precio.replace("S/", "").replace(",", "").trim()),
      cantidad: 1,
      imagen: acc.img,
    });
  };

  return (
    <div className="container mt-4">
      <div className="row">
        {/* Galería de imágenes */}
        <div className="col-md-6 text-center">
          <div className="zoom-container">
            <img src={selectedImage} alt={product.title} className="zoom-image" />
          </div>
          <div className="d-flex justify-content-center gap-2 mt-3">
            {product.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${product.title} ${index + 1}`}
                onClick={() => setSelectedImage(img)}
                className={`img-thumbnail ${selectedImage === img ? "border border-dark" : ""}`}
                style={{ width: "80px", height: "80px", objectFit: "cover", cursor: "pointer" }}
              />
            ))}
          </div>
        </div>

        {/* Detalles del producto */}
        <div className="col-md-6">
          <h2>{product.title}</h2>
          <h3 className="text-primary">{product.price}</h3>
          <p>
            Stock: <strong>{product.stock}</strong>
          </p>

          <div className="mb-3">
            <label>Cantidad:</label>
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={handleQuantityChange}
              className="form-control w-25"
            />
          </div>

          <div className="d-flex gap-2 mb-3">
            <button className="btn btn-dark d-flex align-items-center" onClick={handleAddToCart}>
              <FaShoppingCart className="me-2" /> Agregar
            </button>
            <button className="btn btn-outline-dark d-flex align-items-center">
              <FaCreditCard className="me-2" /> Comprar Ahora
            </button>
          </div>

          <hr />
          <h5>Descripción</h5>
          <p>{product.description}</p>

          <h6>Características:</h6>
          <ul>{product.features.map((f, i) => <li key={i}>{f}</li>)}</ul>

          <h6>Beneficios:</h6>
          <ul>{product.benefits.map((b, i) => <li key={i}>{b}</li>)}</ul>
        </div>
      </div>

      {/* 🧩 Modal minimalista */}
      {showModal && (
        <div className="overlay">
          <div className="modal-box">
            <FaCheckCircle color="green" size={28} />
            <h4>Producto agregado a tu carrito</h4>

            <div className="modal-product">
              <img src={product.images[0]} alt={product.title} />
              <div>
                <p className="fw-bold">{product.title}</p>
                <p className="text-muted">{product.price}</p>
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
    </div>
  );
}

export default ProductDetail;
