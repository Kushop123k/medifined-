import React, { useState, useEffect, useCallback, useContext } from 'react';
import axios from 'axios';
// The path goes up three levels (from Admin -> Dashboard -> components -> src) then into context
import AuthContext from '../../../context/AuthContext';
// 1. Import the private stylesheet for this page
import styles from './AdminDashboard.module.css';

const AdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const [shops, setShops] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState('users');

    const { user: currentUser } = useContext(AuthContext);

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

    const handleDeleteUser = async (userId) => {
        if (window.confirm('Are you sure you want to delete this user? This will also delete their shop (if any) and cannot be undone.')) {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { 'x-auth-token': token } };
                await axios.delete(`http://localhost:5000/api/admin/users/${userId}`, config);
                fetchData(); // Refresh the user and shop lists
            } catch (err) {
                alert(err.response?.data?.msg || 'Failed to delete user.');
            }
        }
    };
    
    // 2. New function to handle deleting a shop
    const handleDeleteShop = async (shopId) => {
        if (window.confirm('Are you sure you want to delete this shop? This action cannot be undone.')) {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { 'x-auth-token': token } };
                await axios.delete(`http://localhost:5000/api/admin/shops/${shopId}`, config);
                fetchData(); // Refresh the user and shop lists
            } catch (err) {
                alert(err.response?.data?.msg || 'Failed to delete shop.');
            }
        }
    };

    if (isLoading) return <p className={styles.loadingText}>Loading admin data...</p>;
    if (error) return <p className={styles.errorText}>{error}</p>;

    return (
        <div className={styles.adminDashboardContainer}>
            <div className={styles.pageHeader}>
                <h1>Admin Dashboard</h1>
                <p>Platform Overview & Management</p>
            </div>

            <div className={styles.statCardGrid}>
                <div className={styles.statCard}><i className="fas fa-users"></i><div className={styles.statCardInfo}><h3>{users.length}</h3><p>Total Users</p></div></div>
                <div className={styles.statCard}><i className="fas fa-store"></i><div className={styles.statCardInfo}><h3>{shops.length}</h3><p>Total Shops</p></div></div>
                <div className={styles.statCard}><i className="fas fa-receipt"></i><div className={styles.statCardInfo}><h3>0</h3><p>Total Orders</p></div></div>
            </div>

            <div className={styles.adminSection}>
                <div className={styles.adminTabs}>
                    <button className={`${styles.adminTab} ${activeTab === 'users' ? styles.active : ''}`} onClick={() => setActiveTab('users')}>Manage Users</button>
                    <button className={`${styles.adminTab} ${activeTab === 'shops' ? styles.active : ''}`} onClick={() => setActiveTab('shops')}>Manage Shops</button>
                </div>

                {activeTab === 'users' && (
                    <div className={styles.tabContent}>
                        <h2>All Registered Users ({users.length})</h2>
                        <table>
                            <thead>
                                <tr><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr>
                            </thead>
                            <tbody>
                                {users.map(user => (
                                    <tr key={user._id}>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>{user.role}</td>
                                        <td>
                                            {currentUser && user._id !== currentUser.id && (
                                                <button onClick={() => handleDeleteUser(user._id)} className={styles.deleteBtn} title="Delete User">
                                                    <i className="fas fa-trash"></i>
                                                </button>
                                            )}
                                        </td>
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
                                <tr><th>Shop Name</th><th>Owner</th><th>License Number</th><th>Actions</th></tr>
                            </thead>
                            <tbody>
                                {shops.map(shop => (
                                    <tr key={shop._id}>
                                        <td>{shop.shopName}</td>
                                        <td>{shop.owner?.name || 'N/A'}</td>
                                        <td>{shop.licenseNumber}</td>
                                        <td>
                                            {/* 3. Add the delete button for shops */}
                                            <button onClick={() => handleDeleteShop(shop._id)} className={styles.deleteBtn} title="Delete Shop">
                                                <i className="fas fa-trash"></i>
                                            </button>
                                        </td>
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

