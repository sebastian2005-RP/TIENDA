// src/context/CarritoContext.jsx
import React, { createContext, useContext, useState } from "react";

const CarritoContext = createContext();

export function CarritoProvider({ children }) {
  const [carrito, setCarrito] = useState([]);
  const [alerta, setAlerta] = useState(""); // ✅ mensaje global

  const agregarAlCarrito = (producto) => {
    // ⚙️ Si se fuerza cantidad exacta (para botones + y −)
    if (producto.__forzarCantidad) {
      setCarrito((prev) =>
        prev.map((p) =>
          p.id === producto.id ? { ...p, cantidad: producto.cantidad } : p
        )
      );
      return;
    }

    // ✅ Verificar si el producto ya existe
    const existe = carrito.find((item) => item.id === producto.id);

    if (existe) {
      setCarrito((prev) =>
        prev.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + producto.cantidad }
            : item
        )
      );
    } else {
      setCarrito([...carrito, producto]);
    }

    // ✅ Mostrar alerta global
    setAlerta(`${producto.nombre || producto.title} añadido al carrito 🛒`);
    setTimeout(() => setAlerta(""), 3000);
  };

  const eliminarDelCarrito = (id) => {
    setCarrito((prev) => prev.filter((item) => item.id !== id));
    setAlerta("Producto eliminado del carrito ❌");
    setTimeout(() => setAlerta(""), 3000);
  };

  const vaciarCarrito = () => {
    setCarrito([]);
    setAlerta("Carrito vaciado 🧺");
    setTimeout(() => setAlerta(""), 3000);
  };

  return (
    <CarritoContext.Provider
      value={{
        carrito,
        agregarAlCarrito,
        eliminarDelCarrito,
        vaciarCarrito,
        alerta,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
}

export const useCarrito = () => useContext(CarritoContext);
