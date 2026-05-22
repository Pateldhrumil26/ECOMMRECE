import { useEffect, useState } from "react";
import axios from "axios";
import "../css/order.css";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/order/admin",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOrders(res.data);
    };

    fetchOrders();
  }, []);

  return (
    <div className="orders-page">
      <h2 className="page-title">📦 All Orders</h2>

      <div className="table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>#</th>
              <th>User</th>
              <th>Product Name</th>
              <th>Total (₹)</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {orders.length > 0 ? (
              orders.map((o, index) => (
                <tr key={o._id}>
                  <td>{index + 1}</td>

                  <td>
                    <div className="user-info">
                      <strong>{o.user?.username}</strong>
                      <br />
                      <small>{o.user?.email}</small>
                    </div>
                  </td>

                  <td>
                    <ul className="items-list">
                      {o.items.length > 0 ? (
                        o.items.map((i, idx) => (
                          <li key={idx}>
                            {i.product?.name || i.name} × {i.quantity}

                          </li>
                        ))
                      ) : (
                        <li>No items</li>
                      )}
                    </ul>
                  </td>

                 
                  <td className="price">
                    ₹{(o.amount / 100).toFixed(2)}
                  </td>

                  <td>
                    <span className={`status ${o.status.toLowerCase()}`}>
                      {o.status}
                    </span>
                  </td>

                  <td>
                    {new Date(o.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="no-data">
                  No orders found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrders;
