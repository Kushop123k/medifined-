import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

// Import Contexts
import { AuthProvider } from './context/AuthContext';
// 1. We import the Cart *Provider*, not the context itself
import { CartProvider } from './context/CartContext'; 

// Import Components (with corrected, consistent paths)
import Navbar from './components/layout/Navbar';
import Home from './components/shops/pages/Home';
import Cart from './components/shops/pages/Cart';
import MyOrders from './components/shops/pages/MyOrders';
import PrescriptionScanner from './components/shops/pages/PrescriptionScanner';
import SymptomChecker from './components/shops/pages/SymptomChecker';
import Register from './components/auth/Register';
import Login from './components/auth/Login';
import Dashboard from './components/Dashboard/Dashboard';
import CreateShop from './components/shops/CreateShop';
import ManageInventory from './components/shops/ManageInventory';
import ManageOrders from './components/shops/ManageOrders';
import AdminDashboard from './components/Dashboard/Admin/AdminDashboard';
import PrivateRoute from './routing/PrivateRoute';

// Import your main stylesheet
import './App.css'; 

const App = () => {
  return (
    // The AuthProvider wraps everything
    <AuthProvider>
      {/* 2. The CartProvider is placed inside, wrapping the router */}
      <CartProvider>
        <Router>
          <Navbar />
          {/* I've removed the extra container div to allow pages like Home to be full-width */}
          <Routes>
            {/* --- Public Routes --- */}
            <Route path="/" element={<Home />} />
            <Route path="/PrescriptionScanner" element={<div className="container"><PrescriptionScanner /></div>} />
            <Route path="/SymptomChecker" element={<div className="container"><SymptomChecker /></div>} />
            <Route path="/register" element={<div className="container"><Register /></div>} />
            <Route path="/login" element={<div className="container"><Login /></div>} />

            {/* --- Private Routes (These all require a user to be logged in) --- */}
            {/* 3. All sensitive routes are now correctly protected */}
            <Route path="/dashboard" element={<PrivateRoute><div className="container"><Dashboard /></div></PrivateRoute>} />
            <Route path="/my-orders" element={<PrivateRoute><div className="container"><MyOrders /></div></PrivateRoute>} />
            <Route path="/cart" element={<PrivateRoute><div className="container"><Cart /></div></PrivateRoute>} />
            <Route path="/create-shop" element={<PrivateRoute><div className="container"><CreateShop /></div></PrivateRoute>} />
            <Route path="/ManageInventory" element={<PrivateRoute><div className="container"><ManageInventory /></div></PrivateRoute>} />
            <Route path="/manage-orders" element={<PrivateRoute><div className="container"><ManageOrders /></div></PrivateRoute>} />
            <Route path="/admin" element={<PrivateRoute><div className="container"><AdminDashboard /></div></PrivateRoute>} />
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;

