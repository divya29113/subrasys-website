import { NavLink } from "react-router-dom";
import "./navbar.css";

function Navbar({ darkMode, setDarkMode }) {
  const getNavClass = ({ isActive }) =>
    isActive ? "nav-link sub-home-link" : "nav-link sub-nav-link";

  return (
    <nav className="navbar navbar-expand-lg sub-navbar">
      <div className="container">
        {/* Logo */}
        <NavLink
          className="navbar-brand d-flex align-items-center gap-2 sub-brand"
          to="/"
        >
          <span className="sub-brand-icon"></span>
          SUBRASYS
        </NavLink>

        {/* Mobile Toggle */}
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

        {/* Navbar Links */}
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
              <a className="nav-link sub-nav-link" href="#">
                Services
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link sub-nav-link" href="#">
                Courses
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link sub-nav-link" href="#">
                Careers
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link sub-nav-link" href="#">
                Portfolio
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link sub-nav-link" href="#contact">
                Contact
              </a>
            </li>
          </ul>

          {/* Right Side */}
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