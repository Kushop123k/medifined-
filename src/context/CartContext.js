import React, { createContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    // We will store the cart in localStorage to remember it
    const [cartItems, setCartItems] = useState(() => {
        try {
            const localData = localStorage.getItem('cart');
            return localData ? JSON.parse(localData) : [];
        } catch (error) {
            console.error("Error parsing cart from localStorage", error);
            return [];
        }
    });

    // Save to localStorage whenever the cart changes
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (medicine) => {
        // Check if the item is already in the cart
        const exist = cartItems.find((x) => x._id === medicine._id);
        if (exist) {
            // If it exists, just increase the quantity
            setCartItems(
                cartItems.map((x) =>
                    x._id === medicine._id ? { ...exist, qty: exist.qty + 1 } : x
                )
            );
        } else {
            // If it's a new item, add it to the cart with quantity 1
            setCartItems([...cartItems, { ...medicine, qty: 1 }]);
        }
        alert(`${medicine.medicineName} added to cart!`);
    };

    const removeFromCart = (medicine) => {
        const exist = cartItems.find((x) => x._id === medicine._id);
        if (exist.qty === 1) {
            // If quantity is 1, remove the item completely
            setCartItems(cartItems.filter((x) => x._id !== medicine._id));
        } else {
            // Otherwise, just decrease the quantity
            setCartItems(
                cartItems.map((x) =>
                    x._id === medicine._id ? { ...exist, qty: exist.qty - 1 } : x
                )
            );
        }
    };
    
    const clearCart = () => {
        setCartItems([]);
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export default CartContext;

