import { useState } from "react";
import { useDispatch } from "react-redux";
import { createPost } from "../actions/posts.js";

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const [productData, setProductData] = useState({
    name: "",
    description: "",
    price: "",
    category: "T-Shirts",
    sizes: "S,M,L,XL",
    colors: "Black,White,Red",
    images: [],
    inStock: true,
    featured: false,
  });
  const [feedback, setFeedback] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProductData({ ...productData, images: [reader.result] });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);
    setError(null);

    if (!productData.name || !productData.category || !productData.price) {
      setError("Name, category, and price are required.");
      return;
    }

    if (isNaN(productData.price) || Number(productData.price) <= 0) {
      setError("Enter a valid positive price.");
      return;
    }

    const payload = {
      ...productData,
      price: Number(productData.price),
      sizes: productData.sizes
        .split(",")
        .map((size) => size.trim())
        .filter(Boolean),
      colors: productData.colors
        .split(",")
        .map((color) => color.trim())
        .filter(Boolean),
    };

    try {
      await dispatch(createPost(payload));
      setFeedback("Product uploaded successfully.");
      setProductData({
        name: "",
        description: "",
        price: "",
        category: "T-Shirts",
        sizes: "S,M,L,XL",
        colors: "Black,White,Red",
        images: [],
        inStock: true,
        featured: false,
      });
    } catch {
      setError("Unable to upload product. Please try again.");
    }
  };

  return (
    <div className="bg-bg-secondary px-10 py-10">
      <h2 className="text-3xl text-text-primary font-semibold mb-6">
        Admin Dashboard
      </h2>
      {error && (
        <div className="mb-4 rounded border border-red-500 bg-red-500/10 px-4 py-3 text-red-500">
          {error}
        </div>
      )}
      {feedback && (
        <div className="mb-4 rounded border border-green-500 bg-green-500/10 px-4 py-3 text-green-500">
          {feedback}
        </div>
      )}
      <form onSubmit={handleSubmit} className="grid gap-4 max-w-3xl mx-auto">
        <input
          type="text"
          name="name"
          value={productData.name}
          onChange={(e) =>
            setProductData({ ...productData, name: e.target.value })
          }
          placeholder="Product Name"
          className="w-full rounded border border-gray-700 bg-bg-primary px-4 py-3 text-text-primary focus:outline-none"
          required
        />
        <input
          type="text"
          name="category"
          value={productData.category}
          onChange={(e) =>
            setProductData({ ...productData, category: e.target.value })
          }
          placeholder="Category"
          className="w-full rounded border border-gray-700 bg-bg-primary px-4 py-3 text-text-primary focus:outline-none"
          required
        />
        <input
          type="number"
          name="price"
          value={productData.price}
          onChange={(e) =>
            setProductData({ ...productData, price: e.target.value })
          }
          placeholder="Price"
          className="w-full rounded border border-gray-700 bg-bg-primary px-4 py-3 text-text-primary focus:outline-none"
          required
        />
        <textarea
          name="description"
          value={productData.description}
          onChange={(e) =>
            setProductData({ ...productData, description: e.target.value })
          }
          placeholder="Product Description"
          rows="4"
          className="w-full rounded border border-gray-700 bg-bg-primary px-4 py-3 text-text-primary focus:outline-none"
        />
        <input
          type="text"
          name="sizes"
          value={productData.sizes}
          onChange={(e) =>
            setProductData({ ...productData, sizes: e.target.value })
          }
          placeholder="Sizes (comma-separated)"
          className="w-full rounded border border-gray-700 bg-bg-primary px-4 py-3 text-text-primary focus:outline-none"
        />
        <input
          type="text"
          name="colors"
          value={productData.colors}
          onChange={(e) =>
            setProductData({ ...productData, colors: e.target.value })
          }
          placeholder="Colors (comma-separated)"
          className="w-full rounded border border-gray-700 bg-bg-primary px-4 py-3 text-text-primary focus:outline-none"
        />
        <div className="grid gap-2 rounded border border-gray-700 bg-bg-primary px-4 py-3 text-text-primary">
          <label className="text-text-primary">Upload product image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full text-text-primary"
          />
          {productData.images?.[0] && (
            <img
              src={productData.images[0]}
              alt="Selected product"
              className="mt-2 h-48 w-full object-cover rounded"
            />
          )}
        </div>
        <label className="inline-flex items-center gap-2 text-text-primary">
          <input
            type="checkbox"
            checked={productData.inStock}
            onChange={(e) =>
              setProductData({ ...productData, inStock: e.target.checked })
            }
          />
          In Stock
        </label>
        <label className="inline-flex items-center gap-2 text-text-primary">
          <input
            type="checkbox"
            checked={productData.featured}
            onChange={(e) =>
              setProductData({ ...productData, featured: e.target.checked })
            }
          />
          Featured Product
        </label>
        <button
          type="submit"
          className="w-full rounded bg-accent px-4 py-3 text-white font-semibold hover:bg-accent-hover transition"
        >
          Upload Product
        </button>
      </form>
    </div>
  );
};

export default AdminDashboard;
