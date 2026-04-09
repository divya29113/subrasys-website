import "./home.css";

function WhyChooseSubrasysSection() {
  const features = [
    {
      title: "Expert Development",
      desc: "Seasoned developers with 3+ years of industry experience building scalable solutions.",
      icon: "</>",
      bg: "linear-gradient(135deg, #3b82f6, #06b6d4)",
    },
    {
      title: "Fast Delivery",
      desc: "Agile methodology ensures rapid development cycles without compromising quality.",
      icon: "⚡",
      bg: "linear-gradient(135deg, #8b5cf6, #ec4899)",
    },
    {
      title: "Strategic Approach",
      desc: "We align technology with your business goals for maximum ROI.",
      icon: "◎",
      bg: "linear-gradient(135deg, #f97316, #ef4444)",
    },
    {
      title: "Dedicated Support",
      desc: "24/7 support team ensures your solutions run smoothly and efficiently.",
      icon: "◔",
      bg: "linear-gradient(135deg, #22c55e, #10b981)",
    },
  ];

  return (
    <section className="why-subrasys-section">
      <div className="container">
        <div className="why-subrasys-header">
          <h2 className="why-subrasys-title">Why Choose SUBRASYS</h2>
          <p className="why-subrasys-subtitle">
            We combine technical expertise with business acumen
          </p>
        </div>

        <div className="row g-4">
          {features.map((item, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div className="feature-box">
                <div className="feature-icon" style={{ background: item.bg }}>
                  {item.icon}
                </div>

                <h3 className="feature-title">{item.title}</h3>

                <p className="feature-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseSubrasysSection;