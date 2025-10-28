import { useRef, useContext } from "react";

import CartModal from "./CartModal.jsx";
import { CartContext } from "../store/ShoppingCartContext.jsx";

export default function Header() {
  const modal = useRef();
  // Add logic to retrieve the cart state from the context
  const { items } = useContext(CartContext);

  // Add logic to handle cart updates
  const cartQuantity = items.length;

  // Add logic to handle the openCartClick event and open the modal
  function handleOpenCartClick() {
    modal.current.open();
  }

  // Add logic to handle modal actions based on the cart quantity
  let modalActions = <button>Close</button>;

  if (cartQuantity > 0) {
    modalActions = (
      <>
        <button>Close</button>
        <button>Checkout</button>
      </>
    );
  }

  return (
    <>
      <CartModal ref={modal} title="Your Cart" actions={modalActions} />
      <header id="main-header">
        <div id="main-title">
          <img className="logo" src="logo1.png" alt="Elegant model" />
          <h1>SixtinDev Clothing</h1>
        </div>
        <p>
          <button onClick={handleOpenCartClick}>Cart ({cartQuantity})</button>
        </p>
      </header>
    </>
  );
}
