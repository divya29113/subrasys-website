function Footer() {
  return (
    <footer className="sub-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <h4 className="sub-footer-brand">SUBRASYS</h4>
            <p className="sub-footer-text">
              Premium Tech Education & Training
            </p>
            <p className="sub-footer-text">
              Building digital excellence through practical and career-focused learning.
            </p>
          </div>

          <div className="col-md-4">
            <h5 className="sub-footer-title">Quick Links</h5>
            <ul className="list-unstyled sub-footer-links">
              <li>Home</li>
              <li>About Us</li>
              <li>Services</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="col-md-4">
            <h5 className="sub-footer-title">Contact Info</h5>
            <p className="sub-footer-text mb-2">subrasysinfo@gmail.com</p>
            <p className="sub-footer-text mb-2">+91 9003537984</p>
            <p className="sub-footer-text mb-0">
              21A, South Street, Sitra, Coimbatore
            </p>
          </div>
        </div>

        <hr className="sub-footer-line" />

        <div className="text-center sub-footer-copy">
          © 2026 Subrasys. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;