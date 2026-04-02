function StatsSection() {
  const stats = [
    { value: "40+", label: "Projects Delivered" },
    { value: "15+", label: "Enterprise Clients" },
    { value: "3+", label: "Years Experience" },
    { value: "98%", label: "Client Satisfaction" },
  ];

  return (
    <section
      style={{
        background: "linear-gradient(90deg, #7c3aed, #3b82f6, #7c3aed)",
        padding: "90px 0",
      }}
    >
      <div className="container">
        <div className="row text-center g-4">
          {stats.map((item, index) => (
            <div className="col-6 col-lg-3" key={index}>
              <h2
                style={{
                  color: "#ffffff",
                  fontSize: "4rem",
                  fontWeight: "800",
                  marginBottom: "10px",
                  lineHeight: "1",
                }}
              >
                {item.value}
              </h2>
              <p
                style={{
                  color: "#f3f4f6",
                  fontSize: "1.1rem",
                  marginBottom: "0",
                  fontWeight: "500",
                }}
              >
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsSection;