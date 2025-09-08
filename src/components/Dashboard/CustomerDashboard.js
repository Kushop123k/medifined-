import React, { useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
// 1. Import the new stylesheet. This connects the CSS to this component.
import styles from './CustomerDashboard.module.css';
//import AuthContext from '../../../context/AuthContext';
import CartContext from '../../context/CartContext';


const CustomerDashboard = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [selectedItem, setSelectedItem] = useState(null); 
    const [quantity, setQuantity] = useState(1);
//const { isAuthenticated } = useContext(AuthContext);
    const { addToCart } = useContext(CartContext);
   // const navigate = useNavigate();

    const { isAuthenticated } = useContext(AuthContext);
    const navigate = useNavigate();

    const onSearch = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        setResults([]);
        setSelectedItem(null);
        try {
            // BUG FIX: Corrected URL from /shop/ to /shops/
            const res = await axios.get(`http://localhost:5000/api/shop/search/${searchTerm}?longitude=88.37&latitude=22.69`);
            setResults(res.data);
        } catch (err) {
            setError(err.response?.data?.msg || 'An error occurred during search.');
        }
        setIsLoading(false);
    };

    const handleSelectToBuy = (itemId) => {
        setSelectedItem(itemId);
        setQuantity(1);
    };
 const handleAddToCart = (shop, medicine) => {
        if (!isAuthenticated) {
            alert('Please log in to add items to your cart.');
            navigate('/login');
            return;
        }
        addToCart({
            _id: medicine._id,
            medicineName: medicine.medicineName,
            price: medicine.price,
            imageUrl: medicine.imageUrl,
            shopId: shop._id,
            shopName: shop.shopName
        });
    };

    const handlePlaceOrder = async (shop, medicine) => {
        if (!isAuthenticated) { navigate('/login'); return; }
        if (quantity <= 0) { alert('Please enter a valid quantity.'); return; }

        const orderDetails = {
            shopId: shop._id,
            items: [{ medicineId: medicine._id, medicineName: medicine.medicineName, quantity, price: medicine.price }]
        };

        try {
            const token = localStorage.getItem('token');
            const config = { headers: { 'Content-Type': 'application/json', 'x-auth-token': token } };
            await axios.post('http://localhost:5000/api/orders/create-cod', orderDetails, config);
            alert('Order placed successfully! You can view your order status on the "My Orders" page.');
            navigate('/my-orders');
        } catch (err) {
            alert(err.response?.data?.msg || 'Failed to place order.');
        }
    };

    return (
        // 2. Use the styles from the imported CSS module object
        <div className={styles.dashboardContainer}>
            <div className={styles.pageHeader}>
                <h1>Customer Dashboard</h1>
                <p>Search for medicines and place an order for pickup from a local pharmacy.</p>
            </div>
            <div className={styles.formContainer}>
                <form onSubmit={onSearch}>
                    <div className={styles.formGroup}>
                        <input 
                            type="text" 
                            value={searchTerm} 
                            onChange={(e) => setSearchTerm(e.target.value)} 
                            placeholder="Search for medicines like Crocin, Dolo 650..." 
                            required
                        />
                    </div>
                    <button type="submit" className={styles.btn} disabled={isLoading}>{isLoading ? 'Searching...' : 'Search Medicines'}</button>
                </form>
            </div>
            
            <div className={styles.searchResults}>
                {error && <p className={styles.errorText}>{error}</p>}
                {results.length > 0 && (
                    <div>
                        <h2 className={styles.resultsTitle}>Search Results for "{searchTerm}"</h2>
                        <div className={styles.resultsGrid}>
                            {results.map(shop => (
                                <div key={shop.matchedMedicine._id} className={styles.medicineCard}>
                                    <img 
                                        src={shop.matchedMedicine.imageUrl} 
                                        alt={shop.matchedMedicine.medicineName} 
                                        className={styles.medicineImage} 
                                    />
                                    <div className={styles.medicineInfo}>
                                        <h3>{shop.matchedMedicine.medicineName}</h3>
                                        <p>from {shop.shopName}</p>
                                        <span className={styles.price}>₹{shop.matchedMedicine.price.toFixed(2)}</span>
                                        <div className={styles.resultActions}>
                                            {selectedItem === shop.matchedMedicine._id ? (
                                                <div className={styles.quantitySelector}>
                                                    <input type="number" value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value))} min="1" className={styles.quantityInput}/>
                                                    <button onClick={() => handlePlaceOrder(shop, shop.matchedMedicine)} className={`${styles.btn} ${styles.btnConfirm}`}>Place Order</button>
                                                    <button onClick={() => setSelectedItem(null)} className={styles.btnCancel}>Cancel</button>
                                                </div>
                                            ) : (
                                                <button onClick={() => handleAddToCart(shop, shop.matchedMedicine)} className={styles.btn}>Add to cart</button>
                                            )}
                                            
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CustomerDashboard;

