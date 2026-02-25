function About() {
    return (
        <div className="about-page-container">
            <div className="container py-5 animate-up min-vh-100 d-flex align-items-center justify-content-center">
                <div className="row justify-content-center w-100">
                    <div className="col-lg-10 col-xl-8">
                        <div className="card border-0 shadow-lg p-5 about-glass-card text-center text-white">
                            <h1 className="display-4 fw-bold mb-4">About MultiAPI Dashboard</h1>
                            <p className="lead text-white-50 mb-5">
                                A comprehensive showcase of modern web technologies, integrating live weather,
                                global cinema, culinary databases, and real-time marketplaces into one seamless dashboard.
                            </p>

                            <div className="row g-4 mb-5">
                                {[
                                    { label: "Responsive", icon: "bi-phone", text: "Built with Bootstrap 5 for all devices." },
                                    { label: "Real-time", icon: "bi-lightning-charge", text: "Integrates with live RESTful APIs." },
                                    { label: "Modern", icon: "bi-box-seam", text: "Developed using React 18 & Vite." }
                                ].map((item, i) => (
                                    <div key={i} className="col-md-4">
                                        <div className="p-3 border border-white border-opacity-25 rounded-4 bg-white bg-opacity-10 h-100 glass-hover-effect">
                                            <h5 className="fw-bold">{item.label}</h5>
                                            <p className="small text-white-50 mb-0">{item.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="p-4 rounded-4 bg-white bg-opacity-10 text-start shadow-sm mb-4 border border-white border-opacity-10">
                                <h5 className="fw-bold mb-3 border-bottom pb-2 border-white border-opacity-25">Tech Stack Integration</h5>
                                <div className="row g-2">
                                    <div className="col-md-6 opacity-85">✅ React + React Router</div>
                                    <div className="col-md-6 opacity-85">✅ Bootstrap Styling</div>
                                    <div className="col-md-6 opacity-85">✅ Axios API Client</div>
                                    <div className="col-md-6 opacity-85">✅ OMDb & MealDB APIs</div>
                                    <div className="col-md-6 opacity-85">✅ FakeStore API</div>
                                    <div className="col-md-6 opacity-85">✅ Open-Meteo GeoData</div>
                                </div>
                            </div>

                            <p className="text-white-50 small">
                                This dashboard is designed to demonstrate clean architecture, modular component design,
                                and premium UI/UX principles in a unified React environment.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .about-page-container {
          background: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?q=80&w=1600&auto=format&fit=crop');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          min-height: 100vh;
        }
        .about-glass-card {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 3rem;
        }
        .glass-hover-effect {
          transition: 0.3s ease;
        }
        .glass-hover-effect:hover {
          background: rgba(255, 255, 255, 0.15);
          transform: translateY(-5px);
        }
      `}</style>
        </div>
    );
}

export default About;
