import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import "./ProductDetail.scss";

function ProductDetail() {
  const { slug } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [productQty, setProductQty] = useState(0);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch("/data/products.json")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error:", error);
        setLoading(false);
      });
  }, []);

  const product = products.find(
    (product) => product.slug === slug
  );

  const increaseProductsQty = () => {
    if (product && productQty < product.stock) {
      setProductQty(productQty + 1);
    }
  };

  const decreaseProductsQty = () => {
    if (productQty > 0) {
      setProductQty(productQty - 1);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, productQty);
  };

  if (loading) {
    return <h1 className="product-detail__status">Cargando producto...</h1>;
  }

  if (!product) {
    return <h1 className="product-detail__status">Producto no encontrado</h1>;
  }

  return (
    <section className="product-detail">
      <div className="product-detail__image">
        <img
          src={product.image}
          alt={product.name}
        />
        {product.badge && (
          <span className="product-detail__badge">{product.badge}</span>
        )}
      </div>

      <div className="product-detail__content">
        <span className="product-detail__category">{product.category}</span>

        <h1 className="product-detail__title">{product.name}</h1>

        <p className="product-detail__price">${product.price}</p>

        <p className="product-detail__description">{product.description}</p>

        {product.stock !== undefined && (
          <span className="product-detail__stock">Stock: {product.stock}</span>
        )}

        <div className="product-detail__actions">
          <div className="product-detail__counter">
            <button
              type="button"
              onClick={decreaseProductsQty}
              aria-label="Restar una unidad"
            >
              -
            </button>
            <span>{productQty}</span>
            <button
              type="button"
              onClick={increaseProductsQty}
              aria-label="Sumar una unidad"
            >
              +
            </button>
          </div>

          <button
            type="button"
            className="product-detail__button"
            onClick={handleAddToCart}
            disabled={productQty === 0}
          >
            Agregar al carrito
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
