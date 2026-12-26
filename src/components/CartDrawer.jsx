import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import CartContext from "../context/CartContext.jsx";

const formatPrice = (price) =>
  Number(price).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });

const CartDrawer = () => {
  const {
    cartItems,
    subtotal,
    cartError,
    isCartOpen,
    setQuantity,
    removeFromCart,
    closeCart,
  } = useContext(CartContext);

  useEffect(() => {
    if (!isCartOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeCart();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeCart, isCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/70"
      onClick={closeCart}
      role="presentation"
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        onClick={(event) => event.stopPropagation()}
        className="ml-auto flex h-full w-full max-w-md flex-col border-l border-border bg-bg-primary text-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 id="cart-title" className="font-adineu text-2xl uppercase">
            Your cart
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            autoFocus
            className="rounded px-3 py-1 text-2xl text-text-secondary hover:text-white"
          >
            ×
          </button>
        </div>

        {cartError && (
          <p role="alert" className="border-b border-accent/50 bg-accent/10 px-5 py-3 text-sm text-red-200">
            {cartError}
          </p>
        )}

        {cartItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <p className="text-lg font-semibold">Your cart is empty.</p>
            <p className="mt-2 text-sm text-text-secondary">
              Find a piece that feels like you.
            </p>
            <Link
              to="/shop"
              onClick={closeCart}
              className="mt-6 rounded-full bg-accent px-6 py-3 text-sm font-bold uppercase tracking-wider hover:bg-accent-hover"
            >
              Shop the collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-4 overflow-y-auto p-5">
              {cartItems.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-4 border-b border-border pb-4"
                >
                  <div className="flex h-24 w-20 shrink-0 items-center justify-center overflow-hidden rounded bg-bg-tertiary">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="font-adineu text-xs text-text-muted">
                        STYRE
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-2">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="shrink-0 text-sm">{formatPrice(item.price)}</p>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center rounded border border-border">
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name} quantity`}
                          disabled={item.quantity <= 1}
                          onClick={() => setQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          −
                        </button>
                        <span
                          aria-label={`Quantity: ${item.quantity}`}
                          className="min-w-8 text-center text-sm"
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() => setQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs text-text-muted underline hover:text-white"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-border p-5">
              <div className="flex justify-between text-base font-semibold">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-2 text-xs text-text-muted">
                Checkout and payment are not set up yet.
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
