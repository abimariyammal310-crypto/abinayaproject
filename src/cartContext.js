import React from 'react'
import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

  export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]); // கார்ட் பொருட்கள்
    const [totalPrice, setTotalPrice] = useState(0); // மொத்த விலை

    // 1. கார்ட்டில் பொருளைச் சேர்த்தல்
    const addToCart = (product) => {
        const exist = cartItems.find((item) => item.id === product.id);
        if (exist) {
            // ஏற்கனவே இருந்தால் எண்ணிக்கையை மட்டும் கூட்டவும்
            setCartItems(cartItems.map((item) => 
                item.id === product.id ? { ...exist, qty: exist.qty + 1 } : item
            ));
        } else {
            // புது பொருள் என்றால் qty: 1 எனச் சேர்க்கவும்
            setCartItems([...cartItems, { ...product, qty: 1 }]);
        }
    };

    // 2. பொருளை நீக்குதல்
    const removeFromCart = (id) => {
        setCartItems(cartItems.filter((item) => item.id !== id));
    };

    // 3. எண்ணிக்கையை அப்டேட் செய்தல் (Update Qty)
    const updateCart = (id, amount) => {
        setCartItems(cartItems.map((item) =>
            item.id === id ? { ...item, qty: Math.max(1, item.qty + amount) } : item
        ));
    };

    // 4. மொத்த விலையைக் கணக்கிடுதல்
    useEffect(() => {
        const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
        setTotalPrice(total);
    }, [cartItems]);

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateCart, totalPrice }}>
            {children}
        </CartContext.Provider>
    );
};



export default cartContext
