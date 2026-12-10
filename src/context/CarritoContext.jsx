import { useEffect, useReducer, useMemo, useCallback } from "react";
import { CarritoContext } from "./carrito-context";

const STORAGE_KEY = "cart";

const getInitialState = () => {
  const savedCart = localStorage.getItem(STORAGE_KEY);

  if (savedCart) {
    try {
      return { items: JSON.parse(savedCart) };
    } catch (error) {
      console.error("Error al recuperar el carrito:", error);
    }
  }

  return { items: [] };
};

// Nunca más unidades que el stock disponible
const capToStock = (quantity, product) => {
  const stock = Number(product.stock);
  return Number.isFinite(stock) ? Math.min(quantity, stock) : quantity;
};

function carritoReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const { product, quantity } = action.payload;

      const existingItem = state.items.find(
        (item) => item.product.id === product.id
      );

      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: capToStock(item.quantity + quantity, product) }
              : item
          ),
        };
      }

      return {
        ...state,
        items: [
          ...state.items,
          { product, quantity: capToStock(quantity, product) },
        ],
      };
    }

    case "UPDATE_QUANTITY": {
      const { productId, quantity } = action.payload;
      return {
        ...state,
        items: state.items.map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(1, capToStock(quantity, item.product)) }
            : item
        ),
      };
    }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        items: state.items.filter((item) => item.product.id !== action.payload),
      };

    case "CLEAR_CART":
      return { items: [] };

    default:
      return state;
  }
}

export function CarritoProvider({ children }) {
  const [state, dispatch] = useReducer(carritoReducer, undefined, getInitialState);

  // Guardar el carrito cada vez que cambia
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  }, [state.items]);

  const addToCart = useCallback((product, quantity) => {
    if (quantity <= 0) return;
    dispatch({ type: "ADD_TO_CART", payload: { product, quantity } });
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { productId, quantity } });
  }, []);

  const removeFromCart = useCallback((productId) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: productId });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR_CART" });
  }, []);

  const value = useMemo(
    () => ({
      items: state.items,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [state.items, addToCart, updateQuantity, removeFromCart, clearCart]
  );

  return <CarritoContext.Provider value={value}>{children}</CarritoContext.Provider>;
}
