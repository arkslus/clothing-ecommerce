import { createContext, useReducer } from "react";
import { DUMMY_PRODUCTS } from "../dummy-products.js";

export const CartContext = createContext({
  items: [],
  addItemToCart: () => {}, // Add a method to update the quantity of an item in the cart
  updateItemQuantity: () => {}, // Add a method to edit an item from the cart
});

function shoppingCartReducer(state, action) {
  // Add logic to handle other actions here
  if (action.type === "ADD_ITEM") {
    // Update the existing cart item quantity
    const updatedItems = [...state.items];

    const existingCartItemIndex = updatedItems.findIndex(
      (cartItem) => cartItem.id === action.payload
    );

    // If the item doesn't exist, add it to the cart with a quantity of 1
    const existingCartItem = updatedItems[existingCartItemIndex];

    // If the item already exists, increment its quantity
    if (existingCartItem) {
      const updatedItem = {
        ...existingCartItem,
        quantity: existingCartItem.quantity + 1,
      };
      updatedItems[existingCartItemIndex] = updatedItem;
    } else {
      const product = DUMMY_PRODUCTS.find(
        (product) => product.id === action.payload
      );
      updatedItems.push({
        id: action.payload,
        name: product.title,
        price: product.price,
        quantity: 1,
      });
    }

    // Sort the items by price in ascending order
    return {
      items: updatedItems,
    };
  }

  // Handle the updateItemQuantity action
  if (action.type === "UPDATE_ITEM") {
    const updatedItems = [...state.items];
    const updatedItemIndex = updatedItems.findIndex(
      (item) => item.id === action.payload.productId
    );

    // If the item quantity becomes negative, remove it from the cart
    const updatedItem = {
      ...updatedItems[updatedItemIndex],
    };

    updatedItem.quantity += action.payload.amount;

    if (updatedItem.quantity <= 0) {
      updatedItems.splice(updatedItemIndex, 1);
    } else {
      updatedItems[updatedItemIndex] = updatedItem;
    }

    return {
      ...state, // Update the state with the updated items
      items: updatedItems,
    };
  }
  return state;
}

export default function CartContextProvider({ children }) {
  const [shoppingCartState, shoppingCartDispatch] = useReducer(
    shoppingCartReducer,
    { items: [] }
  );

  // Add logic to handle cart updates
  function handleAddItemToCart(id) {
    // Add the specified product to the shopping cart
    shoppingCartDispatch({
      type: "ADD_ITEM",
      payload: id,
    });

    // Scroll to the top of the page after adding an item
    if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
      try {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (e) {
        // fallback for environments that don't support smooth behavior
        window.scrollTo(0, 0);
      }
    }
  }

  // Add a method to handle updating the quantity of an item in the cart
  function handleUpdateCartItemQuantity(productId, amount) {
    shoppingCartDispatch({
      type: "UPDATE_ITEM",
      payload: { productId, amount },
    });
  }

  // Render the app with the shopping cart context provider
  const ctxValues = {
    items: shoppingCartState.items,
    addItemToCart: handleAddItemToCart,
    updateItemQuantity: handleUpdateCartItemQuantity,
  };

  // Return the provider component with the context values and children
  return <CartContext value={ctxValues}>{children}</CartContext>;
}
