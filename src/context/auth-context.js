import { createContext } from "react";

// Contexto de autenticación. El provider está en AuthContext.jsx
// y el hook en useAuth.js (separados para que funcione el fast refresh).
export const AuthContext = createContext(null);
