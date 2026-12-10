import { createContext } from "react";

// Contexto del carrito. El provider está en CarritoContext.jsx
// y el hook en useCarrito.js (separados para que funcione el fast refresh).
export const CarritoContext = createContext(null);
