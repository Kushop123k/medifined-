import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
// The path goes up two levels (from layout -> components -> src) then into context
import AuthContext from '../../context/AuthContext';
import CartContext from '../../context/CartContext';
// 1. Import the private stylesheet for this component
import styles from './Navbar.module.css';

const Navbar = () => {
  const navigate = useNavigate();
  const authContext = useContext(AuthContext);
  const cartContext = useContext(CartContext);

  // Safely get context values to prevent crashes
  const { isAuthenticated, logout, user } = authContext || {};
  const { cartItems } = cartContext || { cartItems: [] };

  const totalCartItems = cartItems.reduce((acc, item) => acc + (item.qty || 0), 0);

  const onLogout = () => {
    if (logout) logout();
    navigate('/');
  };

  // This function determines the style for an active NavLink
  const navLinkClass = ({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink;

  const getLinks = () => {
    if (isAuthenticated && user) {
      // First, check if the user is an Admin
      if (user.role === 'admin') {
        return (
          <ul className={styles.navLinks}>
            <li><NavLink to="/admin" className={navLinkClass}>Admin Panel</NavLink></li>
            <li><button onClick={onLogout} className={`${styles.btn} ${styles.btnSecondary}`}>Logout</button></li>
          </ul>
        );
      }
      // Next, check if the user is a Shop Owner
      if (user.role === 'shop_owner') {
          return (
            <ul className={styles.navLinks}>
                <li><NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink></li>
                <li><NavLink to="/my-orders" className={navLinkClass}>My Orders</NavLink></li>
                <li>
                    <NavLink to="/cart" className={navLinkClass}>
                        <i className="fas fa-shopping-cart"></i>
                        {totalCartItems > 0 && <span className={styles.cartBadge}>{totalCartItems}</span>}
                    </NavLink>
                </li>
                <li><button onClick={onLogout} className={`${styles.btn} ${styles.btnSecondary}`}>Logout</button></li>
            </ul>
          );
      }
      // Otherwise, they are a Customer
      return (
        <ul className={styles.navLinks}>
          <li><NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink></li>
          <li><NavLink to="/my-orders" className={navLinkClass}>My Orders</NavLink></li>
          <li>
            <NavLink to="/cart" className={navLinkClass}>Cart
              <i className="fas fa-shopping-cart"></i>
              {totalCartItems > 0 && <span className={styles.cartBadge}>{totalCartItems}</span>}
            </NavLink>
          </li>
          <li><button onClick={onLogout} className={`${styles.btn} ${styles.btnSecondary}`}>Logout</button></li>
        </ul>
      );
    }
    // If not logged in, show Guest links
    return (
      <ul className={styles.navLinks}>
        <li><NavLink to="/PrescriptionScanner" className={navLinkClass}>Scan Rx</NavLink></li>
        <li><NavLink to="/SymptomChecker" className={navLinkClass}>Symptoms</NavLink></li>
        <li><NavLink to="/login" className={navLinkClass}>Login</NavLink></li>
        <li><NavLink to="/register" className={navLinkClass}>Sign In</NavLink></li>
        <li><NavLink to="/" className={styles.btn}>Home</NavLink></li>
      </ul>
    );
  };

  return (
    // 2. Use the styles from the imported object
    <nav className={styles.navbar}>
      <div className={styles.navbarContainer}>
        <div className={styles.logo}>
            <h1><NavLink to="/">MediFind</NavLink></h1>
        </div>
        <div>{getLinks()}</div>
      </div>
    </nav>
  );
};

export default Navbar;

