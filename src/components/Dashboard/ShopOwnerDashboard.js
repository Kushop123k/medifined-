import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const ShopOwnerDashboard = () => {
    const [shop, setShop] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const getShop = useCallback(async () => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { 'x-auth-token': token } };
            const res = await axios.get('http://localhost:5000/api/shop/me', config);
            setShop(res.data);
        } catch (err) {
            setShop(null);
        }
        setIsLoading(false);
    }, []);

    useEffect(() => {
        getShop();
    }, [getShop]);

    if (isLoading) {
        return <p>Loading your dashboard...</p>;
    }

    return (
        <div>
            <h1 className="text-primary">Shop Owner Dashboard</h1>
            <div className="form-container" style={{ marginTop: '2rem' }}>
                <h2>Shop Actions</h2>
                {shop ? (
                    <div>
                        <p>You have registered your shop: <strong>{shop.shopName}</strong></p>
                        <Link to="/ManageInventory" className="btn" style={{ textDecoration: 'none', marginTop: '1rem', backgroundColor: '#28a745' }}>
                            Manage Inventory
                        </Link>
                    </div>
                ) : (
                    <div>
                        <p>You have not registered a pharmacy yet. Please add your shop to get started.</p>
                        <Link to="/create-shop" className="btn" style={{ textDecoration: 'none', marginTop: '1rem' }}>
                            Register Your Pharmacy
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ShopOwnerDashboard;

