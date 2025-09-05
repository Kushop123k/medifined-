import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CreateShop = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        shopName: '',
        street: '',
        city: 'Panihati', // Default value
        state: 'West Bengal', // Default value
        pincode: '',
        licenseNumber: '',
        contactNumber: '',
        longitude: '',
        latitude: ''
    });

    const { shopName, street, city, state, pincode, licenseNumber, contactNumber, longitude, latitude } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        
        const shopData = {
            shopName,
            address: { street, city, state, pincode },
            coordinates: [parseFloat(longitude), parseFloat(latitude)],
            licenseNumber,
            contactNumber
        };

        try {
            // We need to send the token with this request
            const token = localStorage.getItem('token');
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': token
                }
            };

            await axios.post('http://localhost:5000/api/shop', shopData, config);

            alert('Shop registered successfully!');
            navigate('/dashboard'); // Redirect to dashboard after creation

        } catch (err) {
            console.error(err.response.data);
            alert(err.response.data.msg || 'An error occurred. Please check your inputs.');
        }
    };

    return (
        <div className="form-container">
            <h1>Register Your <span className="text-primary">Pharmacy</span></h1>
            <p>Fill out the details below to list your shop on MediFind.</p>
            <form onSubmit={onSubmit} className="mt-2">
                <div className="form-group">
                    <label>Shop Name</label>
                    <input type="text" name="shopName" value={shopName} onChange={onChange} required />
                </div>
                <div className="form-group">
                    <label>Street Address</label>
                    <input type="text" name="street" value={street} onChange={onChange} required />
                </div>
                <div className="form-group">
                    <label>Pincode</label>
                    <input type="text" name="pincode" value={pincode} onChange={onChange} required />
                </div>
                <div className="form-group">
                    <label>Contact Number</label>
                    <input type="text" name="contactNumber" value={contactNumber} onChange={onChange} required />
                </div>
                 <div className="form-group">
                    <label>License Number</label>
                    <input type="text" name="licenseNumber" value={licenseNumber} onChange={onChange} required />
                </div>
                <p className="text-muted small">Please provide coordinates for accurate map placement.</p>
                 <div className="form-group">
                    <label>Longitude</label>
                    <input type="number" step="any" name="longitude" value={longitude} onChange={onChange} placeholder="e.g., 88.3751" required />
                </div>
                 <div className="form-group">
                    <label>Latitude</label>
                    <input type="number" step="any" name="latitude" value={latitude} onChange={onChange} placeholder="e.g., 22.6952" required />
                </div>
                
                <input type="submit" value="Register Shop" className="btn" />
            </form>
        </div>
    );
};

export default CreateShop;
