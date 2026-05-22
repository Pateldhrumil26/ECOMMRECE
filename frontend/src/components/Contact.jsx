import React, { useState } from "react";
import "../css/contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Message sent successfully");
        setFormData({
          name: "",
          phone: "",
          email: "",
          service: "",
          message: "",
        });
      } else {
        alert("Failed to send message");
      }
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <div className="contact-wrapper">
      {/* LEFT FORM */}
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="row">
          <div>
            <label>Your Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </div>

          <div>
            <label>Your Phone</label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              required
            />
          </div>
        </div>

        <div className="row">
          <div>
            <label>Your Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@email.com"
              required
            />
          </div>

          <div>
            <label>Services</label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
            >
              <option value="">Choose services</option>
              <option>Web Development</option>
              <option>E-Commerce</option>
              <option>UI Design</option>
            </select>
          </div>
        </div>

        <div>
          <label>Message</label>
          <textarea
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your message"
            required
          />
        </div>

        <button type="submit">Send Message</button>
      </form>

      {/* RIGHT INFO */}
      <div className="contact-info">
        <h2>Get In Touch</h2>
        <p>
          We’d love to hear from you. Fill out the form and our team will get
          back to you shortly.
        </p>

        <div className="info-item">📞 +91 98765 43210</div>
        <div className="info-item">✉ support@yourdomain.com</div>
        <div className="info-item">
          📍 Ahmedabad, Gujarat, India
        </div>
      </div>
    </div>
  );
};

export default Contact;
