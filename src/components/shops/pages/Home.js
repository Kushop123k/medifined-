import React, { useState, useContext } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
// The path goes up two levels (from pages -> components -> src) then into context
import AuthContext from '../../../context/AuthContext';
import CartContext from '../../../context/CartContext';

const Home = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    
    const { isAuthenticated } = useContext(AuthContext);
    const { addToCart } = useContext(CartContext);
    const navigate = useNavigate();

    const onSearch = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        setResults([]);
        try {
            const res = await axios.get(`http://localhost:5000/api/shop/search/${searchTerm}?longitude=88.37&latitude=22.69`);
            setResults(res.data);
        } catch (err) {
            setError(err.response?.data?.msg || 'An error occurred.');
        }
        setIsLoading(false);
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

    return (
        <>
            {/* Hero Section */}
            <div className="hero-section-1mg">
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <h1>Your Local Pharmacy, Online.</h1>
                    <p>Find medicines from shops in Panihati, compare prices, and order for pickup.</p>
                    <form onSubmit={onSearch} className="hero-search-form">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search for medicines like Crocin, Dolo..."
                            required
                        />
                        <button type="submit" className="btn" disabled={isLoading}>
                            <i className="fas fa-search" style={{marginRight: '8px'}}></i>
                            {isLoading ? 'Searching...' : 'Search'}
                        </button>
                    </form>
                </div>
            </div>
            
            {/* Features Section */}
            <div className="features-section">
                <Link to="/PrescriptionScanner" className="feature-card">
                    <i className="fas fa-prescription"></i>
                    <h3>Scan Prescription</h3>
                </Link>
                <Link to="/SymptomChecker" className="feature-card">
                    <i className="fas fa-stethoscope"></i>
                    <h3>Symptom Checker</h3>
                </Link>
                <Link to="/register" className="feature-card">
                    <i className="fas fa-store"></i>
                    <h3>For Pharmacy Owners</h3>
                </Link>
            </div>

            {/* Offers Section */}
            <div className="container">
                 <h2 className="section-title">Offers & Coupons</h2>
                 <div className="offers-grid">
                    <div className="coupon-card">
                        <div className="coupon-content">
                            <h3>FLAT 15% OFF</h3>
                            <p>On your first medicine order</p>
                        </div>
                    </div>
                     <div className="coupon-card coupon-alt">
                        <div className="coupon-content">
                            <h3>SAVE 20%</h3>
                            <p>On all healthcare products</p>
                        </div>
                    </div>
                 </div>
            </div>

            {/* Search Results Section */}
            <div className="container search-results">
                {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
                {results.length > 0 && (
                    <div>
                        <h2 className="section-title">Search Results for "{searchTerm}"</h2>
                        {results.map(shop => (
                            <div key={shop.matchedMedicine._id} className="result-card">
                                <div>
                                    <h3>{shop.shopName}</h3>
                                    <p>{shop.address.street}</p>
                                    <p className="price">₹{shop.matchedMedicine.price.toFixed(2)}</p>
                                </div>
                                <button onClick={() => handleAddToCart(shop, shop.matchedMedicine)} className="btn">
                                    Add to Cart
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Footer */}
            <footer className="footer-1mg">
                <div className="footer-container">
                    <div className="footer-col"><h4>MediFind</h4><ul><li><a href="#">About Us</a></li></ul></div>
                    <div className="footer-col"><h4>For Patients</h4><ul><li><Link to="/">Search</Link></li></ul></div>
                    <div className="footer-col"><h4>For Pharmacies</h4><ul><li><Link to="/register">Partner With Us</Link></li></ul></div>
                </div>
                <div className="footer-bottom"><p>&copy; 2025 MediFind    Develope :-kush</p></div>
            </footer>
        </>
    );
};

export default Home;

