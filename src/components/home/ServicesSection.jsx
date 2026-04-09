import "./home.css";

function ServicesSection() {
  const services = [
    {
      title: "Custom Software Solutions",
      desc: "Tailored software built to your exact specifications and business needs.",
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
      points: ["Scalable Architecture", "Clean Code", "Full Documentation"],
    },
    {
      title: "E-Commerce Platform Development",
      desc: "Build powerful online stores with modern payment and inventory solutions.",
      image:
        "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80",
      points: ["Payment Integration", "Inventory Management", "Mobile Optimized"],
    },
    {
      title: "Mobile App Development",
      desc: "Native and cross-platform solutions for iOS and Android.",
      image:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
      points: ["Native Performance", "Cross-Platform", "App Store Ready"],
    },
    {
      title: "Cloud Infrastructure",
      desc: "Secure and scalable cloud solutions with AWS and Azure.",
      image:
        "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80",
      points: ["High Availability", "Auto Scaling", "24/7 Monitoring"],
    },
    {
      title: "API Development",
      desc: "RESTful and GraphQL APIs built for performance and security.",
      image:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
      points: ["Fast Endpoints", "Rate Limiting", "API Documentation"],
    },
    {
      title: "DevOps Services",
      desc: "CI/CD pipelines and infrastructure automation for modern teams.",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
      points: ["Automated Deployment", "Monitoring & Alerts", "Cost Optimization"],
    },
  ];

  return (
    <section className="services-section">
      <div className="container">
        <div className="services-header">
          <h2 className="services-title">Our Services</h2>
          <p className="services-subtitle">
            Comprehensive software solutions tailored to your business needs
          </p>
        </div>

        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="service-card">
                <img
                  src={service.image}
                  alt={service.title}
                  className="img-fluid service-card-img"
                />

                <h3 className="service-card-title">{service.title}</h3>

                <p className="service-card-desc">{service.desc}</p>

                <ul className="service-points">
                  {service.points.map((point, pointIndex) => (
                    <li className="service-point" key={pointIndex}>
                      <span className="service-check">✓</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;