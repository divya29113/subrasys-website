function CoreValuesSection() {
  const coreValues = [
    {
      title: "Innovation",
      desc: "We embrace cutting-edge technologies and creative problem-solving to deliver breakthrough solutions.",
      icon: "💡",
      bg: "linear-gradient(135deg, #3b82f6, #06b6d4)",
    },
    {
      title: "Collaboration",
      desc: "We work closely with our clients as true partners, ensuring alignment at every step.",
      icon: "👥",
      bg: "linear-gradient(135deg, #a855f7, #ec4899)",
    },
    {
      title: "Excellence",
      desc: "We maintain the highest standards of quality, performance, and security in everything we build.",
      icon: "🏅",
      bg: "linear-gradient(135deg, #f97316, #ef4444)",
    },
    {
      title: "Integrity",
      desc: "We believe in transparency, accountability, and building long-term relationships based on trust.",
      icon: "♡",
      bg: "linear-gradient(135deg, #22c55e, #10b981)",
    },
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
              fontSize: "3.4rem",
              fontWeight: "800",
              color: "var(--text-main)",
              marginBottom: "16px",
            }}
          >
            Core Values
          </h2>

          <p
            style={{
              fontSize: "1.1rem",
              color: "var(--text-soft)",
              maxWidth: "760px",
              margin: "0 auto",
              lineHeight: "1.7",
            }}
          >
            These principles guide every decision we make and every solution
            we build.
          </p>
        </div>

        <div className="row g-4">
          {coreValues.map((item, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: "18px",
                  padding: "24px",
                  height: "100%",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.04)",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: item.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#ffffff",
                    fontSize: "1.3rem",
                    marginBottom: "20px",
                  }}
                >
                  {item.icon}
                </div>

                <h3
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: "800",
                    color: "var(--text-main)",
                    marginBottom: "14px",
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    color: "var(--text-soft)",
                    fontSize: "1rem",
                    lineHeight: "1.8",
                    marginBottom: "0",
                  }}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CoreValuesSection;