import { useCart } from '../context/CartContext'

const ProductCard = ({ product }) => {

    const { addToCart, updateQuantity, cartItems } = useCart();
    const handleAdd = () => {
        addToCart(product);
    }

    const productQty = cartItems.find(item => item.id === product.id);

    return (
        <div className="product-card">
            <img src={product.thumbnail} alt={product.title} />
            <h3>{product.title}</h3>
            <p className="price">${product.price}</p>
            {productQty?.quantity}
            {productQty?.quantity > 0 ? <div>
                <button onClick={handleAdd}>+</button>
                <button onClick={() => updateQuantity(product.quantity - 1, product.id)}> -</button>
            </div> : <button onClick={handleAdd}>أضف إلى السلة</button>}
        </div >
    )
}

export default ProductCard