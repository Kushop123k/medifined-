import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import styles from './ManageInventory.module.css';
import { FaEdit, FaTrash } from "react-icons/fa";  // ✅ React Icons

// A new, separate component for the Edit Modal, defined in the same file for simplicity
const EditModal = ({ medicine, onSave, onCancel }) => {
    const [formData, setFormData] = useState(medicine);

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });
    
    const handleSave = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
                <h2>Edit Medicine</h2>
                <form onSubmit={handleSave}>
                    <div className={styles.formGroup}><label>Medicine Name</label><input type="text" name="medicineName" value={formData.medicineName} onChange={onChange} required /></div>
                    <div className={styles.formGroup}><label>Brand</label><input type="text" name="brand" value={formData.brand} onChange={onChange} /></div>
                    <div className={styles.formGroup}><label>Price (₹)</label><input type="number" step="0.01" name="price" value={formData.price} onChange={onChange} required /></div>
                    <div className={styles.formGroup}><label>Stock (Units)</label><input type="number" name="stock" value={formData.stock} onChange={onChange} required /></div>
                    <div className={styles.formGroup}><label>Discount (%)</label><input type="number" name="discountPercent" value={formData.discountPercent} onChange={onChange} /></div>
                    <div className={styles.formGroup}><label>Image URL</label><input type="text" name="imageUrl" value={formData.imageUrl} onChange={onChange} /></div>
                    <div className={styles.modalActions}>
                        <button type="button" onClick={onCancel} className={`${styles.btn} ${styles.btnSecondary}`}>Cancel</button>
                        <button type="submit" className={styles.btn}>Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const ManageInventory = () => {
    const [shop, setShop] = useState(null);
    const [formData, setFormData] = useState({ medicineName: '', brand: '', price: '', stock: '', discountPercent: '', imageUrl: '' });
    const [isLoading, setIsLoading] = useState(true);
    
    // State to manage the modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentMedicine, setCurrentMedicine] = useState(null);

    const fetchShopData = useCallback(async () => {
        const token = localStorage.getItem('token');
        const config = { headers: { 'x-auth-token': token } };
        try {
            const res = await axios.get('http://localhost:5000/api/shop/me', config);
            setShop(res.data);
        } catch (err) {
            console.error("Failed to fetch shop data:", err);
        }
        setIsLoading(false);
    }, []);

    useEffect(() => { fetchShopData(); }, [fetchShopData]);
    
    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        const config = { headers: { 'Content-Type': 'application/json', 'x-auth-token': token } };
        try {
            await axios.put('http://localhost:5000/api/shop/inventory', formData, config);
            alert('Medicine added successfully!');
            setFormData({ medicineName: '', brand: '', price: '', stock: '', discountPercent: '', imageUrl: '' });
            fetchShopData();
        } catch (err) {
            alert(err.response?.data?.msg || 'Error adding medicine.');
        }
    };

    const handleDelete = async (medicineId) => {
        if (window.confirm('Are you sure you want to delete this medicine? This action cannot be undone.')) {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { 'x-auth-token': token } };
                await axios.delete(`http://localhost:5000/api/shop/inventory/${medicineId}`, config);
                fetchShopData(); // Refresh list after deleting
            } catch (err) { alert('Failed to delete medicine.'); }
        }
    };

    const handleEditClick = (medicine) => {
        setCurrentMedicine(medicine);
        setIsModalOpen(true);
    };

    const handleSaveEdit = async (updatedMedicine) => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { 'Content-Type': 'application/json', 'x-auth-token': token } };
            await axios.put(`http://localhost:5000/api/shop/inventory/${updatedMedicine._id}`, updatedMedicine, config);
            setIsModalOpen(false);
            fetchShopData(); // Refresh list after saving
        } catch (err) { alert('Failed to update medicine.'); }
    };
    
    if (isLoading) return <p className={styles.loadingText}>Loading your shop details...</p>;
    if (!shop) return <div className={styles.formContainer}><p>Please register your shop first to manage inventory.</p></div>;

    return (
        <div className={styles.inventoryContainer}>
            <div className={styles.pageHeader}>
                 <h1>Manage Inventory</h1>
                 <p>Add, edit, or delete medicines for <strong>{shop.shopName}</strong>.</p>
            </div>
            
            <div className={styles.managementGrid}>
                <div className={styles.formContainer}>
                    <h2>Add New Medicine</h2>
                    <form onSubmit={onSubmit}>
                        <div className={styles.formGroup}><label>Medicine Name</label><input type="text" name="medicineName" value={formData.medicineName} onChange={onChange} required /></div>
                        <div className={styles.formGroup}><label>Brand</label><input type="text" name="brand" value={formData.brand} onChange={onChange} /></div>
                        <div className={styles.formGroup}><label>Price (₹)</label><input type="number" step="0.01" name="price" value={formData.price} onChange={onChange} required /></div>
                        <div className={styles.formGroup}><label>Stock (Units)</label><input type="number" name="stock" value={formData.stock} onChange={onChange} required /></div>
                        <div className={styles.formGroup}><label>Discount (%)</label><input type="number" name="discountPercent" value={formData.discountPercent} onChange={onChange} /></div>
                        <div className={styles.formGroup}><label>Image URL</label><input type="text" name="imageUrl" value={formData.imageUrl} onChange={onChange} placeholder="https://example.com/image.jpg" /></div>
                        <input type="submit" className={styles.btn} value="Add to Inventory" />
                    </form>
                </div>

                <div className={styles.inventoryGrid}>
                    {shop.inventory && shop.inventory.map(med => (
                        <div key={med._id} className={styles.medicineCard}>
                            <img src={med.imageUrl || "https://via.placeholder.com/300x160?text=No+Image"} alt={med.medicineName} className={styles.medicineImage} />
                            <div className={styles.medicineInfo}>
                                <h3>{med.medicineName}</h3>
                                <p>{med.brand}</p>
                                <span className={styles.price}>₹{Number(med.price).toFixed(2)}</span>
                                <span className={styles.stock}>Stock: {med.stock}</span>
                            </div>
                            {/* ✅ Using React Icons */}
                            <div className={styles.cardActions}>
                                <button onClick={() => handleEditClick(med)} className={styles.editBtn} title="Edit Item"><FaEdit /></button>
                                <button onClick={() => handleDelete(med._id)} className={styles.deleteBtn} title="Delete Item"><FaTrash /></button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {/* Conditionally render the modal */}
            {isModalOpen && <EditModal medicine={currentMedicine} onSave={handleSaveEdit} onCancel={() => setIsModalOpen(false)} />}
        </div>
    );
};

export default ManageInventory;
