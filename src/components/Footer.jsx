function Footer() {
  return (
    <footer
      style={{
        background: "#ffffff",
        borderTop: "1px solid #ececf3",
        padding: "70px 0 28px",
      }}
    >
      <div className="container">
        <div className="row g-5">
          {/* Brand Info */}
          <div className="col-md-6 col-lg-3">
            <div className="d-flex align-items-center gap-3 mb-3">
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "8px",
                  background: "#f5f3ff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#6d4cff",
                  fontWeight: "800",
                  fontSize: "0.9rem",
                }}
              >
                S
              </div>

              <h4
                style={{
                  margin: "0",
                  color: "#5b5cf0",
                  fontWeight: "800",
                  fontSize: "2rem",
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
                href="#"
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
            <h4
              style={{
                color: "#111827",
                fontWeight: "700",
                marginBottom: "24px",
                fontSize: "2rem",
              }}
            >
              Follow Us
            </h4>

            <div className="d-flex gap-3">
              <a
                href="#"
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "10px",
                  background: "linear-gradient(135deg, #d946ef, #a855f7)",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                  fontWeight: "700",
                  fontSize: "1.1rem",
                }}
              >
                ig
              </a>

              <a
                href="#"
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "10px",
                  background: "linear-gradient(135deg, #ef4444, #dc2626)",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                  fontWeight: "700",
                  fontSize: "1.1rem",
                }}
              >
                ▶
              </a>

              <a
                href="#"
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "10px",
                  background: "linear-gradient(135deg, #3b82f6, #2563eb)",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                  fontWeight: "700",
                  fontSize: "1rem",
                }}
              >
                in
              </a>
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