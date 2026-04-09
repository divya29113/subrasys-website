function Footer() {
  const socialIconStyle = {
    width: "44px",
    height: "44px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textDecoration: "none",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    transition: "transform 0.3s ease",
  };

  return (
    <footer
      style={{
        background: "#ffffff",
        borderTop: "1px solid #ececf3",
        padding: "70px 0 28px",
      }}
    >
      <div className="container">
        <div className="row g-5 align-items-start">
          {/* Brand Info */}
          <div className="col-md-6 col-lg-3">
            <div className="d-flex align-items-center gap-3 mb-3">
              <img
                src="/logo.png"
                alt="Subrasys Logo"
                style={{
                  width: "52px",
                  height: "52px",
                  objectFit: "contain",
                }}
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />

              <h4
                style={{
                  margin: "0",
                  color: "#5b5cf0",
                  fontWeight: "800",
                  fontSize: "2rem",
                  letterSpacing: "0.5px",
                }}
              >
                SUBRASYS
              </h4>
            </div>

            <p
              style={{
                color: "#5b6472",
                fontSize: "1.05rem",
                lineHeight: "1.9",
                marginBottom: "0",
              }}
            >
              Transforming businesses through innovative software solutions,
              cutting-edge technology, and expert development services.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-6 col-lg-3">
            <h4
              style={{
                color: "#111827",
                fontWeight: "700",
                marginBottom: "24px",
                fontSize: "2rem",
              }}
            >
              Quick Links
            </h4>

            <div className="d-flex flex-column gap-3">
              <a
                href="/"
                style={{
                  color: "#4b5563",
                  fontSize: "1.05rem",
                  textDecoration: "none",
                }}
              >
                Home
              </a>

              <a
                href="/about"
                style={{
                  color: "#4b5563",
                  fontSize: "1.05rem",
                  textDecoration: "none",
                }}
              >
                About Us
              </a>

              <a
                href="#services"
                style={{
                  color: "#4b5563",
                  fontSize: "1.05rem",
                  textDecoration: "none",
                }}
              >
                Services
              </a>

              <a
                href="#contact"
                style={{
                  color: "#4b5563",
                  fontSize: "1.05rem",
                  textDecoration: "none",
                }}
              >
                Contact
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="col-md-6 col-lg-3">
            <h4
              style={{
                color: "#111827",
                fontWeight: "700",
                marginBottom: "24px",
                fontSize: "2rem",
              }}
            >
              Contact Info
            </h4>

            <div className="d-flex flex-column gap-3">
              <div className="d-flex align-items-center gap-3">
                <span style={{ color: "#7c3aed", fontSize: "1.35rem" }}>✉</span>
                <span style={{ color: "#4b5563", fontSize: "1.05rem" }}>
                  subrasysinfo@gmail.com
                </span>
              </div>

              <div className="d-flex align-items-center gap-3">
                <span style={{ color: "#7c3aed", fontSize: "1.35rem" }}>✆</span>
                <span style={{ color: "#4b5563", fontSize: "1.05rem" }}>
                  +91 9003537984
                </span>
              </div>

              <div className="d-flex align-items-start gap-3">
                <span style={{ color: "#7c3aed", fontSize: "1.35rem" }}>⌖</span>
                <span style={{ color: "#4b5563", fontSize: "1.05rem" }}>
                  21A, South Street, Sitra, Coimbatore
                </span>
              </div>
            </div>
          </div>

          {/* Follow Us */}
          <div className="col-md-6 col-lg-3">
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <h4
                style={{
                  color: "#111827",
                  fontWeight: "700",
                  marginBottom: "28px",
                  fontSize: "2rem",
                  textAlign: "center",
                }}
              >
                Follow Us
              </h4>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "14px",
                  width: "100%",
                }}
              >
                {/* Instagram */}
                <a
                  href="#"
                  aria-label="Instagram"
                  style={{
                    ...socialIconStyle,
                    background: "linear-gradient(135deg, #d946ef, #a855f7)",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="5"
                      stroke="white"
                      strokeWidth="2"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="4"
                      stroke="white"
                      strokeWidth="2"
                    />
                    <circle cx="17.5" cy="6.5" r="1.2" fill="white" />
                  </svg>
                </a>

                {/* YouTube */}
                <a
                  href="#"
                  aria-label="YouTube"
                  style={{
                    ...socialIconStyle,
                    background: "linear-gradient(135deg, #ef4444, #dc2626)",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="3"
                      y="6"
                      width="18"
                      height="12"
                      rx="3"
                      fill="white"
                      opacity="0.18"
                    />
                    <path d="M10 9L16 12L10 15V9Z" fill="white" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="#"
                  aria-label="LinkedIn"
                  style={{
                    ...socialIconStyle,
                    background: "linear-gradient(135deg, #3b82f6, #2563eb)",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect x="4" y="9" width="3" height="11" fill="white" />
                    <circle cx="5.5" cy="5.5" r="1.5" fill="white" />
                    <path
                      d="M10 9H13V10.5C13.5 9.6 14.7 8.8 16.3 8.8C19.3 8.8 20 10.8 20 13.5V20H17V14.2C17 12.8 16.7 11.8 15.3 11.8C13.9 11.8 13 12.7 13 14.6V20H10V9Z"
                      fill="white"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            textAlign: "center",
            marginTop: "70px",
            color: "#5b6472",
            fontSize: "1.05rem",
          }}
        >
          © 2022 All rights reserved. Building Digital Excellence.
        </div>
      </div>
    </footer>
  );
}

export default Footer;