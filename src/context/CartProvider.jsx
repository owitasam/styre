import { useCallback, useMemo, useState } from "react";
import CartContext from "./CartContext.jsx";

const STORAGE_KEY = "styre-cart";

const isValidCartItem = (item) =>
  item &&
  typeof item.id === "string" &&
  typeof item.name === "string" &&
  Number.isFinite(item.price) &&
  item.price >= 0 &&
  Number.isInteger(item.quantity) &&
  item.quantity > 0;

const readStoredCart = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return { items: [], error: null };

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      throw new TypeError("Saved cart data is not a list.");
    }

    const items = parsed.filter(isValidCartItem);
    const error =
      items.length === parsed.length
        ? null
        : "Some saved cart items were invalid and could not be restored.";
    return { items, error };
  } catch (error) {
    console.error("Unable to restore the saved cart:", error);
    return {
      items: [],
      error: "Your saved cart could not be restored. You can start a new cart.",
    };
  }
};

export const CartProvider = ({ children }) => {
  const [initialCart] = useState(readStoredCart);
  const [cartItems, setCartItems] = useState(initialCart.items);
  const [cartError, setCartError] = useState(initialCart.error);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const saveCartItems = useCallback((nextItems) => {
    setCartItems(nextItems);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextItems));
      setCartError(null);
    } catch (error) {
      console.error("Unable to save the cart:", error);
      setCartError("Cart changes could not be saved on this device.");
    }
  }, []);

  const addToCart = useCallback((product) => {
    const id = String(product._id);
    const image = product.images?.[0] || "";
    const item = {
      id,
      name: product.name,
      price: Number(product.price),
      image: image.startsWith("data:") ? "" : image,
      quantity: 1,
    };

    const existingItem = cartItems.find((cartItem) => cartItem.id === id);
    const nextItems = existingItem
      ? cartItems.map((cartItem) =>
          cartItem.id === id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        )
      : [...cartItems, item];
    saveCartItems(nextItems);
  }, [cartItems, saveCartItems]);

  const setQuantity = useCallback((id, quantity) => {
    if (!Number.isInteger(quantity) || quantity < 1) return;
    saveCartItems(
      cartItems.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  }, [cartItems, saveCartItems]);

  const removeFromCart = useCallback((id) => {
    saveCartItems(cartItems.filter((item) => item.id !== id));
  }, [cartItems, saveCartItems]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const value = useMemo(
    () => ({
      cartItems,
      cartCount,
      subtotal,
      cartError,
      isCartOpen,
      addToCart,
      setQuantity,
      removeFromCart,
      openCart,
      closeCart,
    }),
    [
      cartItems,
      cartCount,
      subtotal,
      cartError,
      isCartOpen,
      addToCart,
      setQuantity,
      removeFromCart,
      openCart,
      closeCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
