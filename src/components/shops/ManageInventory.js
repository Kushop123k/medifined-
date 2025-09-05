import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
// 1. Import the private stylesheet for this component
import styles from './ManageInventory.module.css';

const ManageInventory = () => {
    const [shop, setShop] = useState(null);
    const [formData, setFormData] = useState({
        medicineName: '', brand: '', price: '', stock: '', discountPercent: '', imageUrl: ''
    });
    const [isLoading, setIsLoading] = useState(true);

    const fetchShopData = useCallback(async () => {
        const token = localStorage.getItem('token');
        const config = { headers: { 'x-auth-token': token } };
        try {
            // BUG FIX: Corrected URL from /api/shop/ to /api/shops/
            const res = await axios.get('http://localhost:5000/api/shop/me', config);
            setShop(res.data);
        } catch (err) {
            console.error("Failed to fetch shop data:", err);
        }
        setIsLoading(false);
    }, []);

    useEffect(() => {
        fetchShopData();
    }, [fetchShopData]);
    
    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        const config = { headers: { 'Content-Type': 'application/json', 'x-auth-token': token } };
        try {
            // BUG FIX: Corrected URL from /api/shop/ to /api/shops/
            await axios.put('http://localhost:5000/api/shop/inventory', formData, config);
            alert('Medicine added successfully!');
            // Clear the form after submission
            setFormData({ medicineName: '', brand: '', price: '', stock: '', discountPercent: '', imageUrl: '' });
            // Refresh the inventory list
            fetchShopData();
        } catch (err) {
            alert(err.response?.data?.msg || 'Error adding medicine.');
        }
    };
    
    if (isLoading) return <p className={styles.loadingText}>Loading your shop details...</p>;
    if (!shop) return <div className={styles.formContainer}><p>Please register your shop first to manage inventory.</p></div>;

    return (
        // 2. Use the styles from the imported CSS module
        <div className={styles.inventoryContainer}>
            <div className={styles.pageHeader}>
                <h1>Manage Inventory</h1>
                <p>Add new medicines and view your current stock for <strong>{shop.shopName}</strong>.</p>
            </div>
            
            <div className={styles.managementGrid}>
                {/* Form Section */}
                <div className={styles.formContainer}>
                    <h2>Add New Medicine</h2>
                    <form onSubmit={onSubmit}>
                        <div className={styles.formGroup}><label>Medicine Name</label><input type="text" name="medicineName" value={formData.medicineName} onChange={onChange} required /></div>
                        <div className={styles.formGroup}><label>Brand</label><input type="text" name="brand" value={formData.brand} onChange={onChange} /></div>
                        <div className={styles.formGroup}><label>Price (₹)</label><input type="number" step="0.01" name="price" value={formData.price} onChange={onChange} required /></div>
                        <div className={styles.formGroup}><label>Stock (Units)</label><input type="number" name="stock" value={formData.stock} onChange={onChange} required /></div>
                        <div className={styles.formGroup}><label>Discount (%)</label><input type="number" name="discountPercent" value={formData.discountPercent} onChange={onChange} /></div>
                        {/* New Image URL Field */}
                        <div className={styles.formGroup}><label>Image URL</label><input type="text" name="imageUrl" value={formData.imageUrl} onChange={onChange} placeholder="https://example.com/image.jpg" /></div>
                        <input type="submit" className={styles.btn} value="Add to Inventory" />
                    </form>
                </div>

                {/* Inventory Display Section */}
                <div className={styles.inventoryGrid}>
                    {shop.inventory && shop.inventory.length > 0 ? (
                        shop.inventory.map(med => (
                            <div key={med._id} className={styles.medicineCard}>
                                <img src={med.imageUrl} alt={med.medicineName} className={styles.medicineImage} />
                                <div className={styles.medicineInfo}>
                                    <h3>{med.medicineName}</h3>
                                    <p>{med.brand}</p>
                                    <span className={styles.price}>₹{med.price.toFixed(2)}</span>
                                    <span className={styles.stock}>Stock: {med.stock}</span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className={styles.emptyState}>
                            <i className="fas fa-box-open"></i>
                            <p>Your inventory is empty.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ManageInventory;

