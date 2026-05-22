const express = require('express');
const cors = require('cors');
require('dotenv').config();
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/product');
const path = require('path');
const categoryRoutes = require("./routes/category");
const SubcategoryRoutes = require("./routes/subcategory");
const cartRoutes = require("./routes/cart")
const orderRoutes = require('./routes/order');
const contactRoutes = require("./routes/contact");
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));


app.use('/api/user', authRoutes);
app.use('/api/products', productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/subcategory", SubcategoryRoutes);
app.use('/api/cart', cartRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/contact", contactRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


connectDB();

