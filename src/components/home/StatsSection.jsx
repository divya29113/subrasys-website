import "./home.css";

function StatsSection() {
  const stats = [
    { value: "40+", label: "Projects Delivered" },
    { value: "15+", label: "Enterprise Clients" },
    { value: "3+", label: "Years Experience" },
    { value: "98%", label: "Client Satisfaction" },
  ];

  return (
    <section className="stats-gradient-section">
      <div className="container">
        <div className="row text-center g-4">
          {stats.map((item, index) => (
            <div className="col-6 col-lg-3" key={index}>
              <h2 className="stats-value">{item.value}</h2>
              <p className="stats-label">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsSection;