function MissionVisionSection() {
  return (
    <section
      style={{
        background: "var(--bg-main)",
        padding: "90px 0 110px",
      }}
    >
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-6">
            <div className="d-flex align-items-start gap-3">
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "12px",
                  background: "linear-gradient(135deg, #3b82f6, #7c3aed)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#ffffff",
                  fontSize: "1.6rem",
                  fontWeight: "700",
                  flexShrink: 0,
                }}
              >
                🚀
              </div>

              <div>
                <h2
                  style={{
                    fontSize: "2.1rem",
                    fontWeight: "800",
                    color: "var(--text-main)",
                    marginBottom: "18px",
                  }}
                >
                  Our Mission
                </h2>

                <p
                  style={{
                    fontSize: "1.05rem",
                    color: "var(--text-soft)",
                    lineHeight: "1.9",
                    marginBottom: "0",
                  }}
                >
                  To empower businesses of all sizes by delivering cutting-edge
                  software solutions that drive growth, streamline operations,
                  and unlock new possibilities. We believe technology should be
                  a catalyst for transformation.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="d-flex align-items-start gap-3">
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "12px",
                  background: "linear-gradient(135deg, #3b82f6, #7c3aed)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#ffffff",
                  fontSize: "1.6rem",
                  fontWeight: "700",
                  flexShrink: 0,
                }}
              >
                👁
              </div>

              <div>
                <h2
                  style={{
                    fontSize: "2.1rem",
                    fontWeight: "800",
                    color: "var(--text-main)",
                    marginBottom: "18px",
                  }}
                >
                  Our Vision
                </h2>

                <p
                  style={{
                    fontSize: "1.05rem",
                    color: "var(--text-soft)",
                    lineHeight: "1.9",
                    marginBottom: "0",
                  }}
                >
                  To be the globally recognized leader in software development,
                  known for delivering innovative solutions that set industry
                  standards for quality, performance, and customer success.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MissionVisionSection;