import React, { createContext, useState, useEffect } from 'react';

// Helper function to decode JWT token without an external library
// This will resolve the "jwt-decode" module error.
const parseJwt = (token) => {
    try {
        return JSON.parse(atob(token.split('.')[1]));
    } catch (e) {
        return null;
    }
};

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [authState, setAuthState] = useState({
        token: localStorage.getItem('token'),
        isAuthenticated: null,
        isLoading: true,
        user: null // Will hold user info like { id, role }
    });

    const login = (token) => {
        localStorage.setItem('token', token);
        const decodedUser = parseJwt(token).user; // Use our helper function
        setAuthState({
            token,
            isAuthenticated: true,
            isLoading: false,
            user: decodedUser
        });
    };

    const logout = () => {
        localStorage.removeItem('token');
        setAuthState({ token: null, isAuthenticated: false, isLoading: false, user: null });
    };

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) { login(token); }
        else { setAuthState({ token: null, isAuthenticated: false, isLoading: false, user: null }); }
    }, []);

    return (
        <AuthContext.Provider value={{ ...authState, login, logout }}>
            {!authState.isLoading && children}
        </AuthContext.Provider>
    );
};

export default AuthContext;

