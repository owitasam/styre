import mongoose from "mongoose";

const productSchema = mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  category: { type: String, required: true }, // e.g., "T-Shirts", "Hoodies", "Pants"
  sizes: [String], // e.g., ["S", "M", "L", "XL"]
  colors: [String], // e.g., ["Black", "White", "Red"]
  images: [String], // array of image URLs
  inStock: { type: Boolean, default: true },
  featured: { type: Boolean, default: false },
  createdAt: {
    type: Date,
    default: new Date(),
  },
  updatedAt: {
    type: Date,
    default: new Date(),
  },
});

const Product = mongoose.model("Product", productSchema);

export default Product;
