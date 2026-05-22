import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "../css/addproduct.css";

const AdminAddProduct = () => {
  const { id } = useParams(); // id for editing
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    category_id: "",
    subcategory_id: "",
    price: "",
    sizes: [],
    bestseller: false,
    image: null, 
  });

  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [existingImage, setExistingImage] = useState(null);

  // Load categories on mount
  useEffect(() => {
    fetchCategories();
  }, []);

  // Load product details when editing
  useEffect(() => {
    if (id) fetchProductDetails(id);
  }, [id]);

  // Fetch All Categories
  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/categories/");
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories", err);
    }
  };

  // Fetch Subcategories (Filtered by Category for MongoDB)
  const fetchSubcategories = async (categoryId) => {
    if (!categoryId) {
      setSubcategories([]);
      return;
    }

    try {
      const res = await axios.get("http://localhost:5000/api/subcategory/");
      const filtered = res.data.filter((sub) => sub.category_id?._id === categoryId);
      setSubcategories(filtered);
    } catch (err) {
      console.error("Error fetching subcategories", err);
    }
  };

  // Fetch Product (Edit Mode)
  const fetchProductDetails = async (productId) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/products/${productId}`);
      const product = res.data;

      setForm({
        name: product.name || "",
        description: product.description || "",
        category_id: product.category_id?._id || "",
        subcategory_id: product.subcategory_id?._id || "",
        price: product.price || "",
        sizes: product.sizes || [],
        bestseller: product.bestseller || false,
        image: null,
      });

      setExistingImage(product.image || null);

      if (product.category_id?._id) {
        fetchSubcategories(product.category_id._id);
      }
    } catch (err) {
      console.error("Error fetching product details", err);
    }
  };

  // Toggle size selection
  const handleSizeToggle = (size) => {
    setForm((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  // Select image
  const handleImageChange = (e) => {
    setForm({ ...form, image: e.target.files[0] });
  };

  // Submit Product
  const handleSubmit = async () => {
    if (
      !form.name ||
      !form.category_id ||
      !form.subcategory_id ||
      !form.price ||
      (!form.image && !existingImage)
    ) {
      alert("Please fill all required fields and select an image.");
      return;
    }

    const data = new FormData();

    if (form.image) data.append("image", form.image);

    data.append("name", form.name);
    data.append("description", form.description);
    data.append("category_id", form.category_id);
    data.append("subcategory_id", form.subcategory_id);
    data.append("price", form.price);
    data.append("sizes", form.sizes.join(","));
    data.append("bestseller", form.bestseller ? 1 : 0);

    try {
      if (id) {
        // Update product
        await axios.put(`http://localhost:5000/api/products/${id}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("✅ Product updated successfully!");
      } else {
        // Add new product
        await axios.post("http://localhost:5000/api/products", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("✅ Product added successfully!");
      }

      // Reset form
      setForm({
        name: "",
        description: "",
        category_id: "",
        subcategory_id: "",
        price: "",
        sizes: [],
        bestseller: false,
        image: null,
      });

      setSubcategories([]);
      setExistingImage(null);

      navigate("/admin/allproduct");

    } catch (error) {
      alert("❌ Error saving product.");
      console.error("Save error", error);
    }
  };

  return (
    <div className="admin-form-container">
      <h2 className="text-2xl font-bold mb-4">
        {id ? "Edit Product" : "Add Product"}
      </h2>

      {/* IMAGE */}
      <div className="form-group">
        <label>Upload Image</label>

        {existingImage && !form.image && (
          <div>
            <img
              src={`http://localhost:5000/uploads/${existingImage}`}
              alt="Existing Product"
              style={{ width: 120, marginBottom: 10 }}
            />
          </div>
        )}

        <input type="file" onChange={handleImageChange} />
      </div>

      {/* NAME */}
      <div className="form-group">
        <label>Product Name</label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>

      {/* DESCRIPTION */}
      <div className="form-group">
        <label>Description</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        ></textarea>
      </div>

      {/* CATEGORY */}
      <div className="form-group">
        <label>Category</label>
        <select
          value={form.category_id}
          onChange={(e) => {
            const selectedCategoryId = e.target.value;
            setForm({ ...form, category_id: selectedCategoryId, subcategory_id: "" });
            fetchSubcategories(selectedCategoryId);
          }}
        >
          <option value="">-- Select Category --</option>

          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* SUBCATEGORY */}
      <div className="form-group">
        <label>Subcategory</label>
        <select
          value={form.subcategory_id}
          onChange={(e) => setForm({ ...form, subcategory_id: e.target.value })}
        >
          <option value="">-- Select Subcategory --</option>

          {subcategories.map((sub) => (
            <option key={sub._id} value={sub._id}>
              {sub.name}
            </option>
          ))}
        </select>
      </div>

      {/* PRICE */}
      <div className="form-group">
        <label>Price</label>
        <input
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
      </div>

      {/* SIZES */}
      <div className="form-group size-selector">
        <label>Sizes</label>
        <div className="size-buttons">
          {["S", "M", "L", "XL", "XXL"].map((size) => (
            <button
              type="button"
              key={size}
              className={form.sizes.includes(size) ? "active" : ""}
              onClick={() => handleSizeToggle(size)}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* BESTSELLER */}
      <div className="form-group checkbox-group">
        <label>
          <input
            type="checkbox"
            checked={form.bestseller}
            onChange={(e) => setForm({ ...form, bestseller: e.target.checked })}
          />
          Add to Bestseller
        </label>
      </div>

      {/* SUBMIT */}
      <button className="submit-btn" onClick={handleSubmit}>
        {id ? "✏️ Update Product" : "➕ Add Product"}
      </button>
    </div>
  );
};

export default AdminAddProduct;
