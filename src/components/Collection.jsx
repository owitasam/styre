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
    <div className="bg-text-primary py-10">
      <h1 className="pt-2 text-4xl text-bg-secondary text-center mb-8 font-Lato font-bold">
        COLLECTIONS
      </h1>

      {isLoading ? (
        <p className="text-center text-text-secondary">Loading products...</p>
      ) : posts.length === 0 ? (
        <p className="text-center text-text-secondary">No products available</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-10 max-w-7xl mx-auto">
          {posts.map((product) => (
            // product card
            <div
              key={product._id}
              className=" rounded-lg overflow-hidden hover:shadow-xl transition duration-300 cursor-pointer mx-auto "
            >
              {/* upper section of product card image */}
              <div className="bg-gray-300 flex items-center justify-center w-full drop-shadow-sm">
                {product.images?.[0] ? (
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-text-muted">No image</span>
                )}
              </div>

              {/* lower section of product card desc, price, in stock */}
              <div className="p-4 font-lato">
                <h4 className="text-lg font-Montserrat font-bold mb-1">
                  {product.price.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                    maximumFractionDigits: 0,
                  })}
                </h4>
                <p className="text-lg font-Montserrat font-medium">
                  {product.name}
                </p>
                <div>
                  <p className="text-gray-400 font-light text-md">{product.category}</p>
                  <p className="text-gray-400 font-light text-md">
                    {product.description.length > 100
                      ? product.description.substring(0, 100) + "..."
                      : product.description}
                  </p>
                  <p className="text-bg-tertiary font-light">
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </p>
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
