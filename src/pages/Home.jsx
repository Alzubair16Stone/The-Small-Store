import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'

const Home = () => {
    // 1. States بسيطة
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [searchTerm, setSearchTerm] = useState('') // للبحث

    // 2. جلب البيانات (مرة واحدة)
    useEffect(() => {
        fetch('https://dummyjson.com/products?limit=20')
            .then(res => res.json())
            .then(data => {
                setProducts(data.products) // ⚠️ تذكر: البيانات جوه .products
                setLoading(false)
            })
            .catch(err => {
                setError(err.message)
                setLoading(false)
            })
    }, [])

    // 3. فلترة المنتجات (على الطاير - بدون state إضافي)
    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
    )

    // 4. العرض
    if (loading) return <p>جاري التحميل...</p>
    if (error) return <p style={{ color: 'red' }}>خطأ: {error}</p>

    return (
        <div>
            {/* خانة البحث البسيطة */}
            <form>
                <input
                    type="text"
                    placeholder="ابحث عن منتج..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    // style={{ padding: '10px', width: '100%', marginBottom: '20px' }}
                    className="search-input"
                />
            </form>

            {/* عرض المنتجات */}
            <div className="products-grid">
                {filteredProducts.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <p>لا توجد نتائج لـ "{searchTerm}"</p>
            )}
        </div>
    )
}

export default Home