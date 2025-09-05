import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
// 1. Import the new stylesheet
import styles from './MyOrders.module.css';

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchOrders = useCallback(async () => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { 'x-auth-token': token } };
            const res = await axios.get('http://localhost:5000/api/order/my-orders', config);
            setOrders(res.data);
        } catch (err) {
            console.error("Failed to fetch orders:", err);
        }
        setIsLoading(false);
    }, []);

    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    // A helper function to get the right style for each order status
    const getStatusClass = (status) => {
        switch (status) {
            case 'Completed':
                return styles.statusCompleted;
            case 'Ready for Pickup':
                return styles.statusReady;
            case 'Cancelled':
                return styles.statusCancelled;
            default:
                return styles.statusPending;
        }
    };

    if (isLoading) return <p className={styles.loadingText}>Loading your orders...</p>;

    return (
        // 2. Use the styles from the imported object
        <div className={styles.myOrdersContainer}>
            <div className={styles.pageHeader}>
                <h1>My Orders</h1>
                <p>Here is a history of all your orders placed on MediFind.</p>
            </div>

            {orders.length === 0 ? (
                <div className={styles.emptyState}>
                    <i className="fas fa-receipt"></i>
                    <p>You have not placed any orders yet.</p>
                    <Link to="/" className={styles.btn}>Start Shopping</Link>
                </div>
            ) : (
                <div className={styles.ordersGrid}>
                    {orders.map(order => (
                        <div key={order._id} className={styles.orderCard}>
                            <div className={styles.orderCardHeader}>
                                <h3>Order at {order.shop.shopName}</h3>
                                <span className={`${styles.statusBadge} ${getStatusClass(order.status)}`}>
                                    {order.status}
                                </span>
                            </div>
                            <div className={styles.orderCardBody}>
                                <p><strong>Date:</strong> {new Date(order.orderDate).toLocaleDateString()}</p>
                                <p><strong>Total:</strong> ₹{order.finalAmount.toFixed(2)}</p>
                                <div className={styles.orderCardItems}>
                                    <h4>Items:</h4>
                                    <ul>
                                        {order.items.map(item => (
                                            <li key={item._id}>{item.medicineName} (x{item.quantity})</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyOrders;

