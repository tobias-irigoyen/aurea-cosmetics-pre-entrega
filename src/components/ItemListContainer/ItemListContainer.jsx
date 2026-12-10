import { useEffect, useState } from "react";
import ItemList from "./ItemList";
import Spinner from "@/components/ui/Spinner/Spinner";
import Alert from "@/components/ui/Alert/Alert";
import { getProducts, getProductsOnSale } from "@/services/products";
import "./ItemListContainer.scss";

// onlyOffers: muestra solo los productos con oferta: true
// max: cantidad máxima de productos a mostrar (opcional)
const ItemListContainer = ({ onlyOffers = false, max }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const request = onlyOffers ? getProductsOnSale : getProducts;

    request()
      .then((data) => {
        if (active) setProducts(max ? data.slice(0, max) : data);
      })
      .catch((err) => {
        console.error("Error al obtener productos:", err);
        if (active) {
          setError("No pudimos cargar los productos. Intentá de nuevo en unos minutos.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [onlyOffers, max]);

  if (loading) return <Spinner text="Cargando productos" />;

  if (error) return <Alert type="error">{error}</Alert>;

  if (products.length === 0) {
    return (
      <p className="item-list-empty">
        {onlyOffers ? "No hay productos en oferta por ahora." : "Todavía no hay productos cargados."}
      </p>
    );
  }

  return <ItemList products={products} />;
};

export default ItemListContainer;
