import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCarrito } from "@/context/useCarrito";
import { getProductBySlug } from "@/services/products";
import Spinner from "@/components/ui/Spinner/Spinner";
import Alert from "@/components/ui/Alert/Alert";
import "./ProductDetail.scss";

function ProductDetail() {
  const { slug } = useParams();
  // Guardamos el resultado junto con el slug pedido: si el slug cambia,
  // la vista vuelve a "cargando" sin tener que resetear estados en el efecto.
  const [result, setResult] = useState({ slug: null, product: null, error: null });
  const [qtyState, setQtyState] = useState({ slug, qty: 0, added: false });
  const { addToCart } = useCarrito();

  useEffect(() => {
    let active = true;

    getProductBySlug(slug)
      .then((data) => {
        if (active) setResult({ slug, product: data, error: null });
      })
      .catch((err) => {
        console.error("Error al obtener el producto:", err);
        if (active) {
          setResult({
            slug,
            product: null,
            error: "No pudimos cargar el producto. Intentá de nuevo en unos minutos.",
          });
        }
      });

    return () => {
      active = false;
    };
  }, [slug]);

  const loading = result.slug !== slug;
  const { product, error } = result;

  // Si cambia el producto, el contador vuelve a 0
  const currentQty = qtyState.slug === slug ? qtyState : { slug, qty: 0, added: false };
  const productQty = currentQty.qty;
  const added = currentQty.added;
  const setProductQty = (qty) => setQtyState({ slug, qty, added: false });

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
    if (productQty < 1 || productQty > product.stock) return;
    addToCart(product, productQty);
    setQtyState({ slug, qty: 0, added: true });
  };

  if (loading) {
    return <Spinner text="Cargando producto" />;
  }

  if (error) {
    return <Alert type="error">{error}</Alert>;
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
            {product.stock > 0 ? "Agregar al carrito" : "Sin stock"}
          </button>
        </div>

        {added && (
          <p className="product-detail__added" role="status">
            Producto agregado al carrito.
          </p>
        )}
      </div>
    </section>
  );
}

export default ProductDetail;
