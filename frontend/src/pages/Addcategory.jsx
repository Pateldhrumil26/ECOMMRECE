import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../css/addcategory.css";

const AddCategory = () => {
  const [categoryName, setCategoryName] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();
  const API_URL = "http://localhost:5000/api/categories";

  useEffect(() => {
    if (id) {
      axios
        .get(`${API_URL}/${id}`)
        .then((res) => {
          setCategoryName(res.data.name);
        })
        .catch((err) => {
          console.error("Error fetching category", err);
        });
    }
  }, [id]);

  const handleSubmit = async () => {
    if (!categoryName.trim()) {
      alert("Enter category name");
      return;
    }

    try {
      if (id) {
        await axios.put(`${API_URL}/${id}`, { name: categoryName });
        alert("✅ Category updated successfully!");
      } else {
        await axios.post(API_URL, { name: categoryName });
        alert("✅ Category added successfully!");
      }
      navigate("/admin/allcategories");
    } catch (err) {
      console.error("Error saving category", err);
    }
  };

  return (
    <div className="category-card">
      <h2 className="category-title">
        {id ? "✏ Update Category" : "➕ Add Category"}
      </h2>
      <div className="category-form">
        <input
          type="text"
          placeholder="Enter category name"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
        />
        <button className="add-btn" onClick={handleSubmit}>
          {id ? "Update" : "Add"}
        </button>
      </div>
    </div>
  );
};

export default AddCategory;
