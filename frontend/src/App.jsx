import { Routes, Route } from "react-router-dom";

import { PrivateRoute, AdminRoute } from "./layout/PrivateRoute";
import AdminLayout from "./layout/Adminlayout";
import UserLayout from "./layout/Userlayout";
import { ThemeProvider } from "./context/ThemeContext";

// User pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import About from "./components/About";
import Contact from "./components/Contact";

// Admin pages
import Addproduct from "./pages/Addproduct";
import Addcategory from "./pages/Addcategory";
import AllCategories from "./pages/Allcategory";
import AllProducts from "./pages/Allproduct";
import Allsubcategory from "./pages/Allsubcategory";
import AddSubcategory from "./pages/Addsubcategory";
import Order from "./pages/Order";
import Admincontact from "./pages/Admincontact";

function App() {
  return (
    <ThemeProvider>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User Layout */}
        <Route path="/" element={<UserLayout />}>
          <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
          <Route path="/cart" element={<PrivateRoute><Cart /></PrivateRoute>} />
          <Route path="/about" element={<PrivateRoute><About /></PrivateRoute>} />
          <Route path="/contact" element={<PrivateRoute><Contact /></PrivateRoute>} />
        </Route>

        {/* Admin Layout */}
        <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
          <Route index element={<AllProducts />} />
          <Route path="addproduct" element={<Addproduct />} />
          <Route path="product/:id" element={<Addproduct />} />
          <Route path="allproduct" element={<AllProducts />} />
          <Route path="addcategories" element={<Addcategory />} />
          <Route path="addcategories/:id" element={<Addcategory />} />
          <Route path="allcategories" element={<AllCategories />} />
          <Route path="allsubcategories" element={<Allsubcategory />} />
          <Route path="subcategories/:id" element={<Allsubcategory />} />
          <Route path="subcategories" element={<AddSubcategory />} />
          <Route path="orderproduct" element={<Order />} />
          <Route path="admincontact" element={<Admincontact />} />
        </Route>

      </Routes>
    </ThemeProvider>
  );
}

export default App;
