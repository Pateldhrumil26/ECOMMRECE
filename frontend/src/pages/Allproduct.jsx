import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../css/allproduct.css";

const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); // For search input
  const [filteredProducts, setFilteredProducts] = useState([]);

  const navigate = useNavigate();


  useEffect(() => {
    fetchProducts();
  }, []);


  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(
        products.filter((product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
  }, [products, searchTerm]);

  // Fetch all products from backend
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
      setFilteredProducts(res.data);
    } catch (err) {
      console.error("Error fetching products", err);
    }
  };

  // Delete product
  const deleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      fetchProducts(); // Refresh list
    } catch (err) {
      console.error("Failed to delete product", err);
    }
  };

  const editProduct = (id) => {
    navigate(`/admin/product/${id}`);
  };

  // Handle Enter key in search input
  const handleSearchKey = (e) => {
    if (e.key === "Enter") {
      // Filtering is already handled in useEffect
      console.log("Search triggered for:", searchTerm);
    }
  };

  return (
    <div className="products-container">
      <h2>All Products</h2>

      {/* Search input */}
      <input
        type="text"
        placeholder="Search by product name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyDown={handleSearchKey}
        className="search-input"
        style={{ marginBottom: "15px", padding: "5px", width: "500px" }}
      />

      <table className="products-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Image</th>
            <th>Product Name</th>
            <th>Category</th>
            <th>Subcategory</th>
            <th>Price (₹)</th>
            <th>Edit</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <tr key={product._id}>
                <td>{index + 1}</td>
                <td>
                  <img
                    src={`http://localhost:5000/uploads/${product.image}`}
                    alt={product.name}
                    className="product-img"
                  />
                </td>
                <td>{product.name}</td>
                <td>{product.category_id?.name || "-"}</td>
                <td>{product.subcategory_id?.name || "-"}</td>

                <td>{product.price}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => editProduct(product._id)}
                  >
                    Edit
                  </button>{" "}
                  </td>
                  <td>

                  <button
                    className="delete-btn"
                    onClick={() => deleteProduct(product._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No products found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AllProducts;
