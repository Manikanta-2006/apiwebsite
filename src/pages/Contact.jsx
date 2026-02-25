import { useState } from "react";

function Contact() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="contact-page-container">
            <div className="container py-5 animate-up min-vh-100 d-flex align-items-center justify-content-center">
                <div className="col-lg-5 col-md-8">
                    <div className="card contact-glass-card border-0 shadow-lg p-4 p-md-5">
                        <div className="text-center mb-5">
                            <h1 className="fw-bold text-white mb-3">Get in Touch</h1>
                            <p className="text-white-50 lead">Drop us a line and we'll get back to you shortly.</p>
                        </div>

                        {submitted ? (
                            <div className="text-center py-5 text-white animate-up">
                                <div className="display-1 mb-4">✨</div>
                                <h3 className="fw-bold mb-3">Message Received!</h3>
                                <p className="text-white-50">Thank you for reaching out. We'll be in touch soon.</p>
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="btn btn-outline-light rounded-pill mt-4 px-5 fw-bold"
                                >
                                    Send Another
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="text-white">
                                <div className="mb-4">
                                    <label className="form-label small fw-bold text-uppercase opacity-75 ms-2">Full Name</label>
                                    <input
                                        type="text"
                                        className="form-control custom-input"
                                        placeholder="Enter Name"
                                        required
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label small fw-bold text-uppercase opacity-75 ms-2">Email Address</label>
                                    <input
                                        type="email"
                                        className="form-control custom-input"
                                        placeholder="Enter Email"
                                        required
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label small fw-bold text-uppercase opacity-75 ms-2">Your Message</label>
                                    <textarea
                                        className="form-control custom-input"
                                        rows="5"
                                        placeholder="Tell us what's on your mind..."
                                        required
                                    ></textarea>
                                </div>
                                <div className="text-center mt-5">
                                    <button
                                        type="submit"
                                        className="btn btn-primary btn-lg w-100 rounded-pill fw-bold shadow-lg py-3"
                                    >
                                        Send Message
                                    </button>
                                </div>
                            </form>
                        )}

                        <div className="mt-5 pt-4 border-top border-white border-opacity-10 text-center text-white-50 small">
                            <div className="d-flex justify-content-center gap-4">
                                <span><i className="bi bi-envelope me-2"></i>support@multiapi.com</span>
                                <span><i className="bi bi-telephone me-2"></i>+91 9876543210</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .contact-page-container {
          background: linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1600&auto=format&fit=crop');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          min-height: 100vh;
        }
        .contact-glass-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 2.5rem;
        }
        .custom-input {
          background: rgba(255, 255, 255, 0.07) !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          border-radius: 15px !important;
          color: white !important;
          padding: 14px 20px !important;
          transition: all 0.3s ease;
        }
        .custom-input:focus {
          background: rgba(255, 255, 255, 0.12) !important;
          border-color: rgba(255, 255, 255, 0.4) !important;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2) !important;
          transform: translateY(-2px);
        }
        .custom-input::placeholder {
          color: rgba(255, 255, 255, 0.3);
        }
      `}</style>
        </div>
    );
}

export default Contact;