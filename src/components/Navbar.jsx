import { Link, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const goToSection = (sectionId) => {
    if (location.pathname !== "/") {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav className="navbar navbar-expand-lg sub-navbar sticky-top">
      <div className="container">
        <Link className="navbar-brand sub-brand" to="/">
          SUBRASYS
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon navbar-dark"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <Link className="nav-link sub-nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link sub-nav-link" to="/about">
                About
              </Link>
            </li>

            <li className="nav-item">
              <button
                className="nav-link sub-nav-link nav-btn-link"
                onClick={() => goToSection("programs")}
              >
                Programs
              </button>
            </li>

            <li className="nav-item">
              <button
                className="nav-link sub-nav-link nav-btn-link sub-contact-btn"
                onClick={() => goToSection("contact")}
              >
                Contact
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;