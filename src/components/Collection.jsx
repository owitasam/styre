import { useContext, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import { getPosts } from "../actions/posts.js";
import CartContext from "../context/CartContext.jsx";

const formatPrice = (price) =>
  Number(price).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

const Collection = ({ featuredOnly = false, title = "Shop all" }) => {
  const dispatch = useDispatch();
  const { addToCart, cartItems, openCart } = useContext(CartContext);
  const { posts, isLoading, error } = useSelector((state) => state.posts);
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const [category, setCategory] = useState("All");

  useEffect(() => {
    dispatch(getPosts());
  }, [dispatch]);

  const categories = useMemo(
    () => ["All", ...new Set(posts.map((product) => product.category).filter(Boolean))],
    [posts],
  );
  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return posts.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesSearch =
        !query ||
        [product.name, product.category, product.description]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [category, posts, search]);
  const featuredPosts = filteredPosts.filter((product) => product.featured);
  const visiblePosts = featuredOnly
    ? (featuredPosts.length ? featuredPosts : filteredPosts).slice(0, 3)
    : filteredPosts;

  return (
    <section className="bg-bg-secondary px-5 py-16 text-white sm:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-accent">
              The latest from STYRE
            </p>
            <h2 className="font-adineu text-4xl uppercase sm:text-5xl">{title}</h2>
          </div>
          {featuredOnly ? (
            <Link
              to="/shop"
              className="w-fit border-b border-accent pb-1 text-sm font-semibold uppercase tracking-wider hover:text-accent"
            >
              View all
            </Link>
          ) : (
            <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-wider text-text-secondary">
              Filter by category
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="min-w-48 rounded border border-border bg-bg-primary px-3 py-2 text-sm normal-case tracking-normal text-white focus:border-accent focus:outline-none"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>

        {search && !featuredOnly && (
          <p className="mb-5 text-sm text-text-secondary">
            Search results for <span className="text-white">&ldquo;{search}&rdquo;</span>
          </p>
        )}

        {isLoading ? (
          <p role="status" className="py-16 text-center text-text-secondary">
            Loading products...
          </p>
        ) : error ? (
          <div
            role="alert"
            className="rounded border border-accent/50 bg-accent/10 p-6 text-center"
          >
            <p>We couldn&apos;t load the collection. Please try again.</p>
            <button
              type="button"
              onClick={() => dispatch(getPosts())}
              className="mt-4 font-semibold text-accent underline"
            >
              Try again
            </button>
          </div>
        ) : visiblePosts.length === 0 ? (
          <p className="py-16 text-center text-text-secondary">
            {search
              ? "No products match your search. Try another term."
              : "The collection is on its way. Check back soon."}
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map((product) => {
              const quantityInCart =
                cartItems.find((item) => item.id === product._id)?.quantity || 0;

              return (
                <article
                  key={product._id}
                  className="group overflow-hidden rounded-lg border border-border bg-bg-primary transition duration-300 hover:-translate-y-1 hover:border-text-muted"
                >
                <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-bg-tertiary">
                  {product.images?.[0] ? (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <span className="font-adineu text-2xl uppercase text-text-muted">
                      STYRE
                    </span>
                  )}
                  {!product.inStock && (
                    <span className="absolute left-3 top-3 rounded bg-bg-primary/90 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                      Sold out
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="mb-1 text-xs uppercase tracking-wider text-text-muted">
                        {product.category}
                      </p>
                      <h3 className="text-lg font-semibold">
                        {product.name}
                      </h3>
                    </div>
                    <p className="shrink-0 font-semibold">{formatPrice(product.price)}</p>
                  </div>
                  {product.description && (
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-text-secondary">
                      {product.description}
                    </p>
                  )}
                  {product.sizes?.length > 0 && (
                    <p className="mt-4 text-xs uppercase tracking-wider text-text-muted">
                      Sizes: {product.sizes.join(" / ")}
                    </p>
                  )}
                  <div className="mt-5">
                    <button
                      type="button"
                      disabled={!product.inStock}
                      onClick={() => {
                        addToCart(product);
                        openCart();
                      }}
                      className="w-full rounded bg-accent px-4 py-3 text-sm font-bold uppercase tracking-wider transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:bg-bg-tertiary disabled:text-text-muted"
                    >
                      {product.inStock ? "Add to cart" : "Sold out"}
                    </button>
                    {quantityInCart > 0 && (
                      <p className="mt-2 text-center text-xs text-text-muted">
                        {quantityInCart} in your cart
                      </p>
                    )}
                  </div>
                </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Collection;
