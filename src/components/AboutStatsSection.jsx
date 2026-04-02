function AboutStatsSection() {
  const stats = [
    { value: "3+", label: "Years in Business" },
    { value: "40+", label: "Projects Delivered" },
    { value: "15+", label: "Enterprise Clients" },
    { value: "98%", label: "Client Satisfaction" },
  ];

  return (
    <section
      style={{
        background: "var(--bg-soft)",
        padding: "90px 0 110px",
      }}
    >
      <div className="container">
        <div className="text-center mb-5">
          <h2
            style={{
              fontSize: "3.3rem",
              fontWeight: "800",
              color: "var(--text-main)",
              marginBottom: "18px",
            }}
          >
            By The Numbers
          </h2>
        </div>

        <div className="row g-4">
          {stats.map((item, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: "18px",
                  padding: "30px 20px",
                  textAlign: "center",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.04)",
                }}
              >
                <h3
                  style={{
                    fontSize: "3.2rem",
                    fontWeight: "800",
                    color: "#7c3aed",
                    marginBottom: "10px",
                    lineHeight: "1",
                  }}
                >
                  {item.value}
                </h3>

                <p
                  style={{
                    color: "var(--text-soft)",
                    fontSize: "1.05rem",
                    marginBottom: "0",
                  }}
                >
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutStatsSection;