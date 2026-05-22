
import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/cart.css";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [showOrderSummary, setShowOrderSummary] = useState(false);


  const fetchCart = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/cart/cart",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCartItems(res.data.items || []);
    } catch (err) {
      console.error("Fetch cart error:", err);
    }
  };

  useEffect(() => {
    fetchCart();

    // Razorpay script
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  /* ======================
     TOTAL
  ====================== */
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  /* ======================
     UPDATE QTY
  ====================== */
  const handleQuantityChange = async (cartId, qty) => {
    if (qty < 1) return;

    try {
      await axios.put(
        `http://localhost:5000/api/cart/update/${cartId}`,
        { quantity: qty },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      fetchCart();
    } catch (err) {
      console.error("Update quantity error:", err);
    }
  };

  /* ======================
     REMOVE ITEM
  ====================== */
  const handleRemoveItem = async (cartId) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/cart/remove/${cartId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      fetchCart();
    } catch (err) {
      console.error("Remove item error:", err);
    }
  };

  /* ======================
     PAYMENT
  ====================== */
  const handlePayment = async () => {
    if (cartItems.length === 0) {
      alert("Cart is empty");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/order/create",
        { amount: totalAmount * 100 },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const order = res.data;

      const options = {
        key: "rzp_test_R8H3UeQdKtzpRV",
        amount: order.amount,
        currency: "INR",
        name: "My Shop",
        description: "Order Payment",
        order_id: order.id,
        handler: async (response) => {
          alert("Payment Successful");
          setShowOrderSummary(false);
          fetchCart();
        },
        theme: { color: "#4CAF50" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Payment error:", err);
      alert("Payment failed");
    }
  };

  /* ======================
     UI
  ====================== */
  return (
    <div className="cart-table-wrapper">
      <h1>My Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Product</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {cartItems.map((item) => (
                <tr key={item.cart_id}>
                  <td>
                    <img
                      src={`http://localhost:5000/uploads/${item.image}`}
                      alt={item.name}
                      className="cart-img"
                    />
                  </td>

                  <td>{item.name}</td>

                  <td>₹{item.price}</td>

                  <td>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        handleQuantityChange(
                          item.cart_id,
                          Number(e.target.value)
                        )
                      }
                    />
                  </td>

                  <td>₹{item.price * item.quantity}</td>

                  <td>
                    <button
                      className="remove-btn"
                      onClick={() => handleRemoveItem(item.cart_id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2 className="cart-total">Total: ₹{totalAmount}</h2>

          <button
            className="place-order-btn"
            onClick={() => setShowOrderSummary(true)}
          >
            Place Order
          </button>
        </>
      )}

      {/* ORDER SUMMARY */}
      {showOrderSummary && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>Order Summary</h2>

            {cartItems.map((item) => (
              <div key={item.cart_id} className="summary-row">
                <span>{item.name} × {item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}

            <h3>Total: ₹{totalAmount}</h3>

            <div className="summary-actions">
              <button onClick={handlePayment}>Pay Now</button>
              <button onClick={() => setShowOrderSummary(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
