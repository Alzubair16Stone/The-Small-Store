import { useState, useContext, createContext, useEffect } from 'react'

// 1. craete Cart Context

const CartContext = createContext();

// 2. Create Cart Provider

export const Cartprovider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        const saved = localStorage.getItem("cart");
        return saved ? JSON.parse(saved) : [];
    });

    const [total, setTotal] = useState(0)

    // 3. Add to Cart Function
    const addToCart = (product) => {
        const productWithQty = { ...product, quantity: 1 };

        // check if the product is already in the cart
        const existingProduct = cartItems.find(item => item.id === product.id);
        console.log(existingProduct);

        if (existingProduct) {
            // لو موجود، زود الكمية بواحد
            setCartItems(cartItems.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
        } else {
            // لو مش موجود، ضيفه للسلة
            setCartItems([...cartItems, productWithQty]);
        }
    };

    // 4. Remove from Cart Function (هنضيفها بعدين)
    const removeFromCart = (productId) => {
        setCartItems(cartItems.filter(item => item.id !== productId));
    }

    // 5. Update Cart Item Quantity Function (هنضيفها بعدين)
    const updateQuantity = (newQuantity, productId) => {
        if (newQuantity == 0) {
            removeFromCart(productId)
        } else {
            setCartItems(cartItems.map(item => item.id === productId ? { ...item, quantity: newQuantity } : item));
        }
    }

    // 6. Save Cart to Local Storage (هنضيفها بعدين)
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => {
    return useContext(CartContext);
};