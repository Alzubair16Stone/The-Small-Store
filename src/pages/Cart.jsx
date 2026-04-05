import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";

const Cart = () => {
    const { cartItems, updateQuantity, removeFromCart } = useCart();

    if (cartItems.length === 0) {
        return (
            <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <p style={{ background: "#db1717e0", padding: "10px", borderRadius: "5px", color: "white" }}>Your Cart is Empty</p>
            </div>
        )

    }

    const total = cartItems.reduce((total, product) => {
        return total += product.price * product.quantity
    }, 0)

    return (
        <div>
            <h1>🛒 سلة التسوق</h1>
            <p>{total.toFixed(2)}$</p>
            <div className="products-grid">
                {
                    cartItems.map(item => (
                        <div className="product-card" key={item.id}>
                            <img src={item.thumbnail} alt={item.title} />
                            <h3>{item.title}</h3>
                            <p className="price">${item.price}</p>
                            <p>{item.quantity}</p>
                            <div>
                                <button onClick={() => updateQuantity(item.quantity - 1, item.id)}>-</button>
                                <button onClick={() => updateQuantity(item.quantity + 1, item.id)}>+</button>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} style={{ background: "red" }}>Delete</button>
                        </div>
                    ))
                }

            </div>
        </div >
    )
}

export default Cart