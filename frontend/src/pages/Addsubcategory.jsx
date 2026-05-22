import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../css/addsubcategory.css";

const AddSubcategory = () => {
  const [subcategoryName, setSubcategoryName] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [categories, setCategories] = useState([]);
  const { id } = useParams(); // If editing
  const navigate = useNavigate();

  const API_URL = "http://localhost:5000/api/subcategory/";
  const CATEGORY_API = "http://localhost:5000/api/categories";

  // Fetch categories for dropdown
  const fetchCategories = async () => {
    try {
      const res = await axios.get(CATEGORY_API);
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories", err);
    }
  };

  // Fetch subcategory data if editing
  const fetchSubcategory = async (subcategoryId) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/subcategory/${id}`);
      setSubcategoryName(res.data.name);
      setSelectedCategoryId(res.data.category_id); // Adjust based on DB column
    } catch (err) {
      console.error("Error fetching subcategory", err);
    }
  };

  

  const handleSubmit = async () => {
    if (!subcategoryName.trim() || !selectedCategoryId) {
      alert("Select a category & enter subcategory name");
      return;
    }

    try {
      if (id) {
        // Update existing subcategory
        await axios.put(`http://localhost:5000/api/subcategory/${id}`, {
          name: subcategoryName,
          category_id: selectedCategoryId,
        });
        alert("✅ Subcategory updated successfully!");
      } else {
        // Add new subcategory
        await axios.post(`http://localhost:5000/api/subcategory/`, {
          name: subcategoryName,
          category_id: selectedCategoryId,
        });
        alert("✅ Subcategory added successfully!");
      }
      navigate("/admin/allsubcategories"); // Redirect after success
    } catch (err) {
      console.error("Error saving subcategory", err);
    }
  };

  useEffect(() => {
    fetchCategories();
    if (id) fetchSubcategory(id);
  }, [id]);

  return (
    <div className="category-card">
      <h2 className="category-title">
        {id ? "✏ Update Subcategory" : "➕ Add Subcategory"}
      </h2>

      {/* Category dropdown */}
      <div className="category-form">
        <select
          value={selectedCategoryId}
          onChange={(e) => setSelectedCategoryId(e.target.value)}
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Subcategory input */}
      <div className="category-form" style={{ marginTop: "10px" }}>
        <input
          type="text"
          placeholder="Enter subcategory name"
          value={subcategoryName}
          onChange={(e) => setSubcategoryName(e.target.value)}
        />
        <button className="add-btn" onClick={handleSubmit}>
          {id ? "Update" : "Add"}
        </button>
      </div>
    </div>
  );
};

export default AddSubcategory;
