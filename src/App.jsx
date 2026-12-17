import { useState } from 'react'

const products = [
  { id: 1, name: 'Premium Black Shirt', price: 899, category: 'Men', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600' },
  { id: 2, name: 'Classic White Shirt', price: 799, category: 'Men', image: 'https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=600' },
  { id: 3, name: 'Stylish Denim Jacket', price: 1499, category: 'Men', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600' },
  { id: 4, name: 'Elegant Fashion Dress', price: 1299, category: 'Women', image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600' },
  { id: 5, name: 'Casual Outfit', price: 999, category: 'Women', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600' },
  { id: 6, name: 'Premium T-Shirt', price: 599, category: 'Men', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600' },
]

export default function App() {
  const [category, setCategory] = useState('All')
  const [cart, setCart] = useState([])

  const filtered = category === 'All'
    ? products
    : products.filter(p => p.category === category)

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Arial, sans-serif; background: #faf8f5; color: #222; }
        header { background: #171717; color: white; padding: 20px 7%; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 15px; }
        header h2 { margin: 0; letter-spacing: 2px; }
        header span { color: #d6b77a; }
        nav { display: flex; gap: 22px; }
        nav a { color: white; text-decoration: none; }
        .hero { background: linear-gradient(90deg, #171717dd, #17171755), url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600') center/cover; color: white; padding: 100px 8%; min-height: 390px; display: flex; flex-direction: column; justify-content: center; }
        .hero h1 { font-size: clamp(36px, 6vw, 65px); margin: 10px 0; max-width: 650px; }
        .hero p { font-size: 18px; }
        .hero button, .buy { background: #d6b77a; color: #171717; border: 0; padding: 14px 24px; cursor: pointer; font-weight: bold; border-radius: 4px; }
        main { padding: 55px 7%; }
        .heading { text-align: center; margin-bottom: 30px; }
        .heading h2 { font-size: 32px; margin-bottom: 8px; }
        .filters { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; margin-bottom: 35px; }
        .filters button { padding: 10px 22px; border: 1px solid #222; background: white; cursor: pointer; border-radius: 25px; }
        .filters button.active { background: #171717; color: white; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 25px; }
        .card { background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 3px 15px #00000012; }
        .card img { width: 100%; height: 270px; object-fit: cover; display: block; }
        .info { padding: 17px; }
        .info h3 { margin: 0 0 10px; }
        .price { font-size: 20px; font-weight: bold; margin-bottom: 15px; }
        .buy { width: 100%; }
        .cart { text-align: center; background: #eee9df; padding: 35px 15px; margin-top: 55px; border-radius: 8px; }
        footer { background: #171717; color: white; text-align: center; padding: 35px 15px; }
        @media(max-width:600px) { header { justify-content: center; } nav { gap: 13px; font-size: 13px; } .hero { padding: 70px 7%; } main { padding: 40px 5%; } }
      `}</style>

      <header>
        <h2>STYLE <span>HUB.</span></h2>
        <nav>
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#contact">Contact</a>
        </nav>
        <div>🛍️ Cart ({cart.length})</div>
      </header>

      <section className="hero" id="home">
        <p>NEW COLLECTION 2026</p>
        <h1>Wear Your Style. Own Your Look.</h1>
        <p>Discover fashion that makes you stand out.</p>
        <div>
          <button onClick={() => document.getElementById('shop').scrollIntoView({ behavior: 'smooth' })}>
            SHOP NOW →
          </button>
        </div>
      </section>

      <main id="shop">
        <div className="heading">
          <h2>Our Collection</h2>
          <p>Find your perfect style</p>
        </div>

        <div className="filters">
          {['All', 'Men', 'Women'].map(c => (
            <button key={c} className={category === c ? 'active' : ''} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>

        <div className="grid">
          {filtered.map(p => (
            <div className="card" key={p.id}>
              <img src={p.image} alt={p.name} />
              <div className="info">
                <h3>{p.name}</h3>
                <div className="price">₹{p.price}</div>
                <button className="buy" onClick={() => setCart([...cart, p])}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart">
          <h2>🛒 Your Cart</h2>
          <p>{cart.length} items | Total: ₹{cart.reduce((sum, p) => sum + p.price, 0)}</p>
          <button className="buy" onClick={() => alert('Please add your WhatsApp number to enable orders.')}>
            Order Now
          </button>
        </div>
      </main>

      <footer id="contact">
        <h2>STYLE HUB.</h2>
        <p>Your Style, Our Passion.</p>
        <p>Contact us for orders and enquiries.</p>
        <p>© 2026 STYLE HUB. All Rights Reserved.</p>
      </footer>
    </>
  )
}