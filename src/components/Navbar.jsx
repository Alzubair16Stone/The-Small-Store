import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Home from '../pages/Home.jsx'
import Cart from '../pages/Cart.jsx'

const Navbar = () => {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/cart">Cart</Link>
            </nav>

            {/* Routes */}
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/cart" element={<Cart />} />
            </Routes>
        </BrowserRouter>
    )
}

export default Navbar