import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
// 1. Import the new stylesheet. This connects the CSS to this component.
import styles from './ManageOrders.module.css';

const ManageOrders = () => {
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchShopOrders = useCallback(async () => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { 'x-auth-token': token } };
            const res = await axios.get('http://localhost:5000/api/order/shop-orders', config);
            setOrders(res.data);
        } catch (err) {
            console.error("Failed to fetch shop orders:", err);
            alert('Could not fetch orders. Make sure you have registered a shop.');
        }
        setIsLoading(false);
    }, []);

    useEffect(() => {
        fetchShopOrders();
    }, [fetchShopOrders]);

    const handleStatusUpdate = async (orderId, newStatus) => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { 'x-auth-token': token } };
            await axios.put(`http://localhost:5000/api/order/update-status/${orderId}`, { status: newStatus }, config);
            // Refresh the orders list to show the new status
            fetchShopOrders();
        } catch (err) {
            alert('Failed to update order status.');
        }
    };

    // This helper function now returns the imported style classes
    const getStatusClass = (status) => {
        switch (status) {
            case 'Completed': return styles.statusCompleted;
            case 'Ready for Pickup': return styles.statusReady;
            case 'Packed': return styles.statusPacked;
            case 'Confirmed': return styles.statusConfirmed;
            case 'Cancelled': return styles.statusCancelled;
            default: return styles.statusPending;
        }
    };

    if (isLoading) return <p className={styles.loadingText}>Loading incoming orders...</p>;

    return (
        // 2. Use the styles from the imported object
        <div className={styles.manageOrdersContainer}>
            <div className={styles.pageHeader}>
                <h1>Manage Incoming Orders</h1>
                <p>Review and update the status of orders placed at your pharmacy.</p>
            </div>

            {orders.length === 0 ? (
                <div className={styles.emptyState}>
                     <i className="fas fa-inbox"></i>
                    <p>You have no incoming orders at the moment.</p>
                </div>
            ) : (
                <div className={styles.ordersGrid}>
                    {orders.map(order => (
                        <div key={order._id} className={styles.orderCard}>
                            <div className={styles.orderCardHeader}>
                                <h3>Order from: {order.customer.name}</h3>
                                <span className={`${styles.statusBadge} ${getStatusClass(order.status)}`}>
                                    {order.status}
                                </span>
                            </div>
                            <div className={styles.orderCardBody}>
                                <p><strong>Email:</strong> {order.customer.email}</p>
                                <p><strong>Date:</strong> {new Date(order.orderDate).toLocaleString()}</p>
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
                            <div className={styles.orderCardFooter}>
                                <strong>Update Status:</strong>
                                <div>
                                    <button onClick={() => handleStatusUpdate(order._id, 'Confirmed')} className={styles.btnSmall}>Confirm</button>
                                    <button onClick={() => handleStatusUpdate(order._id, 'Packed')} className={styles.btnSmall}>Packed</button>
                                    <button onClick={() => handleStatusUpdate(order._id, 'Ready for Pickup')} className={styles.btnSmall}>Ready</button>
                                    <button onClick={() => handleStatusUpdate(order._id, 'Completed')} className={`${styles.btnSmall} ${styles.btnSuccess}`}>Completed</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ManageOrders;

