import { Link } from "react-router-dom";

function Home() {
    const features = [
        { title: "Movie Search", icon: "bi-film", text: "Browse millions of movies with OMDb.", link: "/movies" },
        { title: "Food Finder", icon: "bi-egg-fried", text: "Discover recipes from around the globe.", link: "/food" },
        { title: "Smart Shopping", icon: "bi-cart3", text: "A sleek store experience with FakeStore.", link: "/shopping" },
        { title: "Live Weather", icon: "bi-cloud-sun", text: "Get accurate local forecasts.", link: "/weather" },
    ];

    return (
        <div className="animate-up">
            <div id="homeCarousel" className="carousel slide carousel-fade mb-5 shadow" data-bs-ride="carousel">
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#homeCarousel" data-bs-slide-to="0" className="active"></button>
                    <button type="button" data-bs-target="#homeCarousel" data-bs-slide-to="1"></button>
                    <button type="button" data-bs-target="#homeCarousel" data-bs-slide-to="2"></button>
                </div>
                <div className="carousel-inner" style={{ maxHeight: "600px" }}>
                    <div className="carousel-item active" data-bs-interval="4000">
                        <img
                            src="https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1600&auto=format&fit=crop"
                            className="d-block w-100 object-fit-cover"
                            alt="Cinema"
                            style={{ filter: "brightness(50%)" }}
                        />
                        <div className="carousel-caption d-none d-md-block text-start mb-5 pb-5">
                            <h1 className="display-3 fw-bold">Explore Global Cinema</h1>
                            <p className="fs-4">Search movies and shows with the powerful OMDb API integration.</p>
                            <Link to="/movies" className="btn btn-primary btn-lg mt-3">Start Browsing</Link>
                        </div>
                    </div>
                    <div className="carousel-item" data-bs-interval="4000">
                        <img
                            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600&auto=format&fit=crop"
                            className="d-block w-100 object-fit-cover"
                            alt="Food"
                            style={{ filter: "brightness(50%)" }}
                        />
                        <div className="carousel-caption d-none d-md-block text-start mb-5 pb-5">
                            <h1 className="display-3 fw-bold">Discover Culinary Delights</h1>
                            <p className="fs-4">Find your next favorite meal with our integrated TheMealDB recipes.</p>
                            <Link to="/food" className="btn btn-success btn-lg mt-3">Explore Food</Link>
                        </div>
                    </div>
                    <div className="carousel-item" data-bs-interval="4000">
                        <img
                            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop"
                            className="d-block w-100 object-fit-cover"
                            alt="Shop"
                            style={{ filter: "brightness(50%)" }}
                        />
                        <div className="carousel-caption d-none d-md-block text-start mb-5 pb-5">
                            <h1 className="display-3 fw-bold">Modern Shopping Experience</h1>
                            <p className="fs-4">A showcase of seamless e-commerce with the FakeStore API.</p>
                            <Link to="/shopping" className="btn btn-warning btn-lg mt-3">Shop Now</Link>
                        </div>
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#homeCarousel" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon"></span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#homeCarousel" data-bs-slide="next">
                    <span className="carousel-control-next-icon"></span>
                </button>
            </div>

            <div className="container py-5">
                <div className="row text-center mb-5">
                    <div className="col-lg-8 mx-auto">
                        <h2 className="fw-bold mb-4">Integrated API Dashboards</h2>
                        <p className="text-muted lead">
                            Powerful integrations providing real-time data across various domains.
                            Built with React, Bootstrap, and multiple external services.
                        </p>
                    </div>
                </div>

                <div className="row g-4 justify-content-center">
                    {features.map((f, i) => (
                        <div key={i} className="col-md-6 col-lg-3">
                            <div className="card h-100 border-0 shadow-sm text-center p-4">
                                <div className="card-body">
                                    <h3 className="h4 card-title mb-3">{f.title}</h3>
                                    <p className="card-text text-muted small">{f.text}</p>
                                </div>
                                <div className="card-footer bg-transparent border-0">
                                    <Link to={f.link} className="btn btn-outline-primary btn-sm rounded-pill px-4">Visit Page</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-light py-5 mt-5">
                <div className="container text-center">
                    <p className="mb-0 text-muted">© 2024 MultiAPI Dashboard. Powering modern web experiences.</p>
                </div>
            </div>
        </div>
    );
}

export default Home;