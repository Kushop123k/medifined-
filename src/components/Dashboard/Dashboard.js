import React, { useContext } from 'react';
import AuthContext from '../../context/AuthContext';
import ShopOwnerDashboard from './ShopOwnerDashboard';
import CustomerDashboard from './CustomerDashboard';

const Dashboard = () => {
    const { user } = useContext(AuthContext);

    // If for some reason user info isn't loaded yet, show a loading message
    if (!user) {
        return <p>Loading user data...</p>;
    }

    // This is the important logic:
    // Check the user's role and render the appropriate dashboard component
    if (user.role === 'shop_owner') {
        return <ShopOwnerDashboard />;
    } else {
        return <CustomerDashboard />;
    }
};

export default Dashboard;

