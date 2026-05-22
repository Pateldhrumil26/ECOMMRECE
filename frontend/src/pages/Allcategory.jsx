import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // ✅ Import navigation hook
import "../css/allcategory.css";

const AllCategories = () => {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  const API_URL = "http://localhost:5000/api/categories";

  // Fetch all categories
  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories", err);
    }
  };

  // Delete category
  const deleteCategory = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchCategories();
    } catch (err) {
      console.error("Error deleting category", err);
    }
  };

  // Navigate to AddCategory page in update mode
 const startEdit = (cat) => {
  navigate(`/admin/addcategories/${cat.id}`);
};

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="category-card">
      <h2 className="category-title">📂 All Categories</h2>

      {/* Table */}
      <table className="category-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Category Name</th>
            <th>Actions</th>
            <th>Edit</th>
          </tr>
        </thead>
        <tbody>
          {categories.length > 0 ? (
            categories.map((cat, index) => (
              <tr key={cat._id}>
                <td>{index + 1}</td>
                <td>{cat.name}</td>
                <td>
                  <button className="delete-btn" onClick={() => deleteCategory(cat.id)}>🗑</button>
                </td>
                <td>
                  <button className="edit-btn" onClick={() => startEdit(cat)}>✏</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="no-data">No categories found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AllCategories;

