import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? "active" : "";

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Multi<span>API</span> Dashboard
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/")}`} to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/about")}`} to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/contact")}`} to="/contact">Contact</Link>
            </li>

            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown">
                Browse APIs
              </a>
              <ul className="dropdown-menu dropdown-menu-dark shadow border-0 mt-2">
                <li><Link className={`dropdown-item ${isActive("/movies")}`} to="/movies">🎬 Movies (OMDb)</Link></li>
                <li><Link className={`dropdown-item ${isActive("/food")}`} to="/food">🍲 Food (MealDB)</Link></li>
                <li><Link className={`dropdown-item ${isActive("/shopping")}`} to="/shopping">🛒 Shopping (Market)</Link></li>
                <li><Link className={`dropdown-item ${isActive("/weather")}`} to="/weather">🌦️ Weather (Live)</Link></li>
                <li><hr className="dropdown-divider" /></li>
                <li><Link className={`dropdown-item ${isActive("/about")}`} to="/about">ℹ️ API Docs</Link></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
