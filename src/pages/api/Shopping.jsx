import { useState, useEffect } from "react";
import axios from "axios";

function Shopping() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get("https://fakestoreapi.com/products");
                setProducts(res.data);
            } catch (err) {
                setError("Failed to load products. Our shelves might be bare.");
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div className="shopping-page-container">
            <div className="container py-5 animate-up">
                <div className="text-center mb-5">
                    <h1 className="fw-bold mb-3 text-white">FakeStore Marketplace</h1>
                    <p className="text-white-50">A premium shopping experience powered by FakeStore API.</p>
                </div>

                {loading ? (
                    <div className="text-center my-5 py-5">
                        <div className="spinner-border text-white" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                ) : error ? (
                    <div className="alert alert-danger text-center shadow-lg border-0 bg-white bg-opacity-75" role="alert">
                        {error}
                    </div>
                ) : (
                    <div className="row g-4">
                        {products.map((product) => (
                            <div key={product.id} className="col-sm-6 col-lg-3">
                                <div className="card h-100 border-0 shadow-lg shop-glass-card">
                                    <div className="p-4 text-center bg-white rounded-top-4 mx-2 mt-2" style={{ background: "rgba(255,255,255,0.95)" }}>
                                        <img src={product.image} className="card-img-top object-fit-contain" alt={product.title} style={{ height: "180px" }} />
                                    </div>
                                    <div className="card-body text-white">
                                        <span className="badge bg-primary mb-2">{product.category}</span>
                                        <h6 className="card-title fw-bold text-truncate-2" title={product.title}>{product.title}</h6>
                                        <p className="card-text fw-bold text-info fs-5">${product.price.toFixed(2)}</p>
                                        <div className="d-flex align-items-center mb-2">
                                            <span className="text-warning small me-2">★ {product.rating.rate}</span>
                                            <span className="text-white-50 tiny">({product.rating.count} reviews)</span>
                                        </div>
                                    </div>
                                    <div className="card-footer bg-transparent border-0 pb-3">
                                        <button className="btn btn-primary btn-sm w-100 rounded-pill shadow-sm">Add to Cart</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <style jsx>{`
        .shopping-page-container {
          background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          min-height: 100vh;
        }
        .shop-glass-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          transition: transform 0.3s ease;
          border-radius: 1.5rem;
        }
        .shop-glass-card:hover {
          transform: translateY(-8px);
          background: rgba(255, 255, 255, 0.15);
        }
        .text-truncate-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .tiny { font-size: 0.75rem; }
      `}</style>
        </div>
    );
}

export default Shopping;
