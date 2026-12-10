import './Cart.scss';
import { Link } from "react-router-dom";
import { useCarrito } from "@/context/useCarrito";
import { Trash, Minus, Plus } from "lucide-react";

const formatPrice = (value) => `$${Number(value).toLocaleString("es-AR")}`;

const Cart = () => {
  const { items, removeFromCart, updateQuantity, clearCart } = useCarrito();

  const handleClear = () => {
    if (window.confirm("¿Vaciar el carrito? Se quitan todos los productos.")) {
      clearCart();
    }
  };

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div className="cart cart--empty">
        <h2 className="cart__empty-title">Tu carrito está vacío</h2>
        <p className="cart__empty-text">
          Todavía no agregaste productos. Descubrí nuestra colección.
        </p>
        <Link to="/productos" className="primary-button cart__empty-button">
          Ver productos
        </Link>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart__list">
        <div className="cart__list-header">
          <span>Producto</span>
          <div className="cart__list-header-actions">
            <span>{totalItems} {totalItems === 1 ? "artículo" : "artículos"}</span>
            <button type="button" className="cart-item__remove" onClick={handleClear}>
              <Trash size={14} />
              <span>Vaciar carrito</span>
            </button>
          </div>
        </div>

        {items.map((item) => (
          <article key={item.product.id} className="cart-item">
            <Link
              to={`/productos/${item.product.slug}`}
              className="cart-item__image"
            >
              <img src={item.product.image} alt={item.product.name} />
            </Link>

            <div className="cart-item__info">
              <span className="cart-item__category">{item.product.category}</span>
              <h2 className="cart-item__name">
                <Link to={`/productos/${item.product.slug}`}>{item.product.name}</Link>
              </h2>
              <span className="cart-item__unit-price">
                {formatPrice(item.product.price)} c/u
              </span>
              <div className="cart-item__qty">
                <span>Cantidad:</span>
                <button
                  type="button"
                  className="cart-item__qty-btn"
                  aria-label={`Quitar una unidad de ${item.product.name}`}
                  disabled={item.quantity <= 1}
                  onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                >
                  <Minus size={12} />
                </button>
                <span className="cart-item__qty-value">{item.quantity}</span>
                <button
                  type="button"
                  className="cart-item__qty-btn"
                  aria-label={`Agregar una unidad de ${item.product.name}`}
                  disabled={item.quantity >= Number(item.product.stock)}
                  onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                >
                  <Plus size={12} />
                </button>
              </div>
            </div>

            <div className="cart-item__side">
              <span className="cart-item__total">
                {formatPrice(item.product.price * item.quantity)}
              </span>
              <button
                type="button"
                className="cart-item__remove"
                onClick={() => removeFromCart(item.product.id)}
              >
                <Trash size={14} />
                <span>Eliminar</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      <aside className="cart-resume">
        <h2 className="cart-resume__title">Resumen del pedido</h2>
        <ul className="cart-resume__rows">
          <li>
            <span className="light-text">Subtotal ({totalItems})</span>
            <span>{formatPrice(subtotal)}</span>
          </li>
          <li>
            <span className="light-text">Envío</span>
            <span>Gratuito</span>
          </li>
          <li className="cart-resume__total">
            <span>Total</span>
            <span className="cart-resume__total-amount">{formatPrice(subtotal)}</span>
          </li>
        </ul>
        <span className="light-text text-xs">IVA incluido</span>

        <div className="cart-resume__buttons">
          <button type="button" className="primary-button">Finalizar compra</button>
          <Link to="/productos" className="tertiary-button">Seguir comprando</Link>
        </div>

        <ul className="cart-resume__features">
          <li>✓ Pago 100% seguro</li>
          <li>✓ Devolución gratuita 30 días</li>
        </ul>
      </aside>
    </div>
  );
};

export default Cart;
