import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../css/allsubcategory.css";

const ListSubcategories = () => {
  const [subcategories, setSubcategories] = useState([]);
  const navigate = useNavigate();

  const API_URL = "http://localhost:5000/api/subcategory";

  // Fetch all subcategories
  const fetchSubcategories = async () => {
    try {
      const res = await axios.get(API_URL);
      setSubcategories(res.data);
    } catch (err) {
      console.error("Error fetching subcategories", err);
    }
  };

  // Delete subcategory
  const deleteSubcategory = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setSubcategories(subcategories.filter((s) => s._id !== id));
    } catch (error) {
      console.error("Error deleting subcategory:", error);
    }
  };

  const startEdit = (sub) => {
    navigate(`/admin/subcategories/${sub._id}`);
  };

  useEffect(() => {
    fetchSubcategories();
  }, []);

  return (
    <div className="category-card">
      <h2 className="category-title">📂 All Subcategories</h2>

      <table className="category-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Subcategory Name</th>
            <th>Category Name</th>
            <th>Delete</th>
            <th>Edit</th>
          </tr>
        </thead>

        <tbody>
          {subcategories.length > 0 ? (
            subcategories.map((sub, index) => (
              <tr key={sub._id}>
                <td>{index + 1}</td>
                <td>{sub.name}</td>
                <td>{sub.category_id?.name}</td>

                <td>
                  <button className="delete-btn" onClick={() => deleteSubcategory(sub._id)}>
                    🗑
                  </button>
                </td>

                <td>
                  <button className="edit-btn" onClick={() => startEdit(sub)}>
                    ✏
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="no-data">No subcategories found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ListSubcategories;
