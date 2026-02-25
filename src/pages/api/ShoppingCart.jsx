import { useCart } from "../../CartContext";

const PRODUCTS = [
  { id: 101, name: "Premium Coffee Beans", price: 25.00, image: "https://images.unsplash.com/photo-1559056191-7237f11b7d5a?q=80&w=200" },
  { id: 102, name: "Artisan Chocolate", price: 12.50, image: "https://images.unsplash.com/photo-1548907040-4baa42d10079?q=80&w=200" },
  { id: 103, name: "Organic Green Tea", price: 18.00, image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?q=80&w=200" },
];

function ShoppingCart() {
  const { items, addToCart, removeFromCart, clearCart, total } = useCart();

  return (
    <div className="container animate-fade-in">
      <h1 style={{ textAlign: 'center', marginBottom: '3rem' }}>Shopping Express</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem' }}>
        <section>
          <h2 style={{ marginBottom: '1.5rem' }}>Available Products</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {PRODUCTS.map(product => (
              <div key={product.id} className="glass" style={{ display: 'flex', alignItems: 'center', padding: '1rem' }}>
                <img src={product.image} alt={product.name} style={{ width: '80px', height: '80px', borderRadius: '12px', marginRight: '1.5rem' }} />
                <div style={{ flex: 1 }}>
                  <h3>{product.name}</h3>
                  <p style={{ color: 'var(--primary)', fontWeight: 'bold' }}>${product.price.toFixed(2)}</p>
                </div>
                <button onClick={() => addToCart(product)} className="btn-add">Add to Cart</button>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="glass" style={{ padding: '2rem', position: 'sticky', top: '100px' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Your Cart</h2>
            {items.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>Cart is empty</p>
            ) : (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                  {items.map(item => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <p style={{ fontSize: '0.9rem', fontWeight: '600' }}>{item.name}</p>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.quantity} x ${item.price}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} style={{ color: '#f87171', background: 'none' }}>Remove</button>
                    </div>
                  ))}
                </div>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem', marginBottom: '2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold' }}>
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
                <button onClick={() => alert('Checkout demo successful!')} className="btn-primary" style={{ width: '100%', marginBottom: '0.5rem' }}>Checkout</button>
                <button onClick={clearCart} style={{ width: '100%', color: 'var(--text-muted)', background: 'none' }}>Clear Cart</button>
              </>
            )}
          </div>
        </section>
      </div>

      <style jsx>{`
        .btn-add {
          background: rgba(99, 102, 241, 0.1);
          color: var(--primary);
          padding: 0.5rem 1.2rem;
          border: 1px solid var(--primary);
        }
        .btn-add:hover {
          background: var(--primary);
          color: white;
        }
        .btn-primary {
          background: var(--primary);
          color: white;
          padding: 1rem;
        }
      `}</style>
    </div>
  );
}

export default ShoppingCart;