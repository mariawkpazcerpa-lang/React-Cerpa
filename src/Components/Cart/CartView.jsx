import { useCart } from "../../context/CartContext";
import "./Cart.css";
import { CartList } from "./CartList";
import { CartSummary } from "./CartSummary";
import { Link } from "react-router-dom";
import { Helmet } from 'react-helmet-async';


export const CartView = () => {
  const { cart } = useCart();
  console.log("Carrito recibido en CartView:", cart);
  

  return (
    <section className="cart-container">
      <Helmet>
        <title>Tu Carrito | Oniric</title>
        <meta name="description" content="Revisa las prendas seleccionadas en tu carrito de compras de Oniric." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <h1>Tu carrito de compras</h1>

      {cart.length ? (
        <>
          <CartList />
          
          <CartSummary />
        </>
      ) : (
        <>
          <p className="empty-cart">El carrito esta vacío 😕</p>
          <Link className="btn primary bg-primary" to={"/"}>
            Volver
          </Link>
        </>
      )}
    </section>
  );
};
