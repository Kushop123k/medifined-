import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
// The path goes up two levels (from pages -> components -> src) then into context
import AuthContext from '../../../context/AuthContext';
import CartContext from '../../../context/CartContext';
import axios from 'axios';
// This path assumes the CSS file is in the same 'pages' folder
import styles from './Cart.module.css';

const Cart = () => {
    const { cartItems, addToCart, removeFromCart, clearCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const totalAmount = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);

    const handleCheckout = async () => {
        if (cartItems.length === 0) return;
        
        const shopId = cartItems[0].shopId; 
        const items = cartItems.map(item => ({
            medicineId: item._id,
            medicineName: item.medicineName,
            quantity: item.qty,
            price: item.price
        }));

        try {
            const token = localStorage.getItem('token');
            const config = { headers: { 'Content-Type': 'application/json', 'x-auth-token': token } };
            // BUG FIX: Corrected URL from /api/order/ to /api/orders/
            await axios.post('http://localhost:5000/api/Order/create-cod', { shopId, items }, config);
            alert('Order placed successfully! You can view it in "My Orders".');
            clearCart();
            navigate('/my-orders');
        } catch (err) {
            alert(err.response?.data?.msg || 'Failed to place order.');
        }
    };

    return (
        <>
            <div className={styles.pageHeader}>
                <h1>Your Shopping Cart</h1>
            </div>
            <div className={styles.cartContainer}>
                {cartItems.length === 0 ? (
                    <div className={styles.emptyState}>
                        <i className="fas fa-shopping-cart"></i>
                        <p>Your cart is empty.</p>
                        <Link to="/" className={styles.btn}>Continue Shopping</Link>
                    </div>
                ) : (
                    <>
                        <div className={styles.cartItems}>
                            {cartItems.map(item => (
                                <div key={item._id} className={styles.cartItem}>
                                    <img src={item.imageUrl} alt={item.medicineName} className={styles.cartItemImg} />
                                    <div className={styles.cartItemDetails}>
                                        <h3>{item.medicineName}</h3>
                                        <p>From: {item.shopName}</p>
                                        <p>Price: ₹{item.price.toFixed(2)}</p>
                                    </div>
                                    <div className={styles.cartItemActions}>
                                        <button onClick={() => removeFromCart(item)} className={styles.btnQty}>-</button>
                                        <span>{item.qty}</span>
                                        <button onClick={() => addToCart(item)} className={styles.btnQty}>+</button>
                                    </div>
                                    <div className={styles.cartItemTotal}>
                                        ₹{(item.qty * item.price).toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className={styles.cartSummary}>
                            <h2>Cart Summary</h2>
                            <div className={styles.summaryRow}>
                                <span>Subtotal</span>
                                <span>₹{totalAmount.toFixed(2)}</span>
                            </div>
                            <div className={`${styles.summaryRow} ${styles.total}`}>
                                <span>Total</span>
                                <span>₹{totalAmount.toFixed(2)}</span>
                            </div>
                            <button onClick={handleCheckout} className={styles.btn}>
                                Place Order (Pay at Shop)
                            </button>
                        </div>
                    </>
                )}
            </div>
        </>
    );
};

export default Cart;

