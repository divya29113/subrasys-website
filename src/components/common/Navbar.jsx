import { NavLink } from "react-router-dom";
import "./navbar.css";

function Navbar({ darkMode, setDarkMode }) {
  const getNavClass = ({ isActive }) =>
    isActive ? "nav-link sub-home-link" : "nav-link sub-nav-link";

  return (
    <nav className="navbar navbar-expand-lg sub-navbar">
      <div className="container">
        <NavLink
          className="navbar-brand d-flex align-items-center gap-2 sub-brand"
          to="/"
        >
          <span className="sub-brand-icon"></span>
          SUBRASYS
        </NavLink>

        <button
          className="navbar-toggler sub-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto align-items-lg-center gap-lg-3">
            <li className="nav-item">
              <NavLink to="/" end className={getNavClass}>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/about" className={getNavClass}>
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/services" className={getNavClass}>
                Services
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/courses" className={getNavClass}>
                Courses
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/careers" className={getNavClass}>
                Careers
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/portfolio" className={getNavClass}>
                Portfolio
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/contact" className={getNavClass}>
                Contact
              </NavLink>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="theme-toggle-btn"
              type="button"
            >
              {darkMode ? "☀" : "🌙"}
            </button>

            <button className="btn proposal-btn">Get Proposal</button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;