import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
// 1. Import the new stylesheet. This connects the CSS to this component.
import styles from './AdminDashboard.module.css';

const AdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const [shops, setShops] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState('users'); // State to manage tabs

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        setError('');
        const token = localStorage.getItem('token');
        const config = { headers: { 'x-auth-token': token } };
        try {
            const [usersRes, shopsRes] = await Promise.all([
                axios.get('http://localhost:5000/api/admin/users', config),
                axios.get('http://localhost:5000/api/admin/shops', config)
            ]);
            setUsers(usersRes.data);
            setShops(shopsRes.data);
        } catch (err) {
            setError('You do not have permission to view this page, or an error occurred.');
        }
        setIsLoading(false);
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    if (isLoading) return <p style={{textAlign: 'center'}}>Loading admin data...</p>;
    if (error) return <p style={{textAlign: 'center', color: 'red'}}>{error}</p>;

    return (
        // 2. Use the styles from the imported object.
        <div className={styles.adminDashboardContainer}>
            <div className={styles.pageHeader}>
                <h1>Admin Dashboard</h1>
                <p>Platform Overview & Management</p>
            </div>

            <div className={styles.statCardGrid}>
                <div className={styles.statCard}>
                    <i className="fas fa-users"></i>
                    <div className={styles.statCardInfo}>
                        <h3>{users.length}</h3>
                        <p>Total Users</p>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <i className="fas fa-store"></i>
                    <div className={styles.statCardInfo}>
                        <h3>{shops.length}</h3>
                        <p>Total Shops</p>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <i className="fas fa-receipt"></i>
                     <div className={styles.statCardInfo}>
                        <h3>0</h3>
                        <p>Total Orders</p>
                    </div>
                </div>
            </div>

            <div className={styles.adminSection}>
                <div className={styles.adminTabs}>
                    <button 
                        className={`${styles.adminTab} ${activeTab === 'users' ? styles.active : ''}`}
                        onClick={() => setActiveTab('users')}
                    >
                        Manage Users
                    </button>
                    <button 
                        className={`${styles.adminTab} ${activeTab === 'shops' ? styles.active : ''}`}
                        onClick={() => setActiveTab('shops')}
                    >
                        Manage Shops
                    </button>
                </div>

                {activeTab === 'users' && (
                    <div className={styles.tabContent}>
                        <h2>All Registered Users ({users.length})</h2>
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(user => (
                                    <tr key={user._id}>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>{user.role}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'shops' && (
                    <div className={styles.tabContent}>
                        <h2>All Registered Shops ({shops.length})</h2>
                        <table>
                            <thead>
                                <tr>
                                    <th>Shop Name</th>
                                    <th>Owner</th>
                                    <th>License Number</th>
                                    <th>City</th>
                                </tr>
                            </thead>
                            <tbody>
                                {shops.map(shop => (
                                    <tr key={shop._id}>
                                        <td>{shop.shopName}</td>
                                        <td>{shop.owner?.name || 'N/A'}</td>
                                        <td>{shop.licenseNumber}</td>
                                        <td>{shop.address.city}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;

