import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPosts } from "../actions/posts.js";

const Collection = () => {
  const dispatch = useDispatch();
  const { posts, isLoading } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(getPosts());
  }, [dispatch]);

  return (
    <div className="bg-bg-tertiary py-10">
      <h1 className="pt-2 text-4xl text-text-primary text-center mb-8">
        COLLECTIONS
      </h1>

      {isLoading ? (
        <p className="text-center text-text-primary">Loading products...</p>
      ) : posts.length === 0 ? (
        <p className="text-center text-text-primary">No products available</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-10 max-w-7xl mx-auto">
          {posts.map((product) => (
            // product card
            <div
              key={product._id}
              className="bg-bg-secondary rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition w-80 mx-auto"
            >
              {/* upper section of product card image */}
              <div className="bg-gray-300 flex items-center justify-center">
                {product.images?.[0] ? (
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-80 h-full object-cover"
                  />
                ) : (
                  <span className="text-text-muted">No image</span>
                )}
              </div>

              {/* lower section of product card desc, price, in stock */}
              <div className="p-4">
                {/* product name */}
                <h3 className="text-xl text-text-primary font-Montserrat font-bold mb-2">
                  {product.name}
                </h3>
                {/* product description */}
                <p className="text-text-secondary text-sm mb-2">
                  {product.description}
                </p>
                {/* product price and stock status */}
                <div className="flex justify-between items-center">
                  <span className="text-accent text-lg font-bold">
                    ${product.price}
                  </span>
                  <span
                    className={`text-sm ${product.inStock ? "text-green-500" : "text-red-500"}`}
                  >
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Collection;
