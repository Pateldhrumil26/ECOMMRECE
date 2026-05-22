import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import "../css/products.css";

const Home = () => {

  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/api/products/')
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  const handleAddToCart = async (product) => {

    try {

      await axios.post(
        "http://localhost:5000/api/cart/add",
        {
          product_id: product._id,
          quantity: 1
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      alert(`${product.name} Added To Cart`);

    } catch (err) {

      console.log(err);
      alert("Add To Cart Failed");

    }

  };

  return (

    <section className="products-section">

      {/* HEADING */}

      <div className="products-header">

        <h1>Trending Products</h1>

        <p>
          Discover premium fashion collections with modern style.
        </p>

      </div>

      {/* PRODUCTS */}

      <div className="products-grid">

        {products.map((product) => (

          <div key={product._id} className="product-card">

            {/* IMAGE */}

            <div className="product-image">

              <img
                src={`http://localhost:5000/uploads/${product.image}`}
                alt={product.name}
              />

            </div>

            {/* INFO */}

            <div className="product-info">

              <h3>{product.name}</h3>

              <p>₹{product.price}</p>

              <button
                onClick={() => handleAddToCart(product)}
              >
                Add To Cart
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* CART BUTTON */}

      <div className="cart-btn-box">

        <button
          className="cart-btn"
          onClick={() => navigate('/cart')}
        >
          Go To Cart
        </button>

      </div>

    </section>

  );

};

export default Home;