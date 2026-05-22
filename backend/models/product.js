const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,

    category_id: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    subcategory_id: { type: mongoose.Schema.Types.ObjectId, ref: "Subcategory" },

    price: { type: Number, required: true },
    bestseller: { type: Boolean, default: false },

    image: { type: String, required: true },
    size: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", ProductSchema);
