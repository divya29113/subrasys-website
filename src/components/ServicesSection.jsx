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
    <section className="py-5" style={{ background: "#ffffff" }}>
      <div className="container">
        <div className="text-center mb-5">
          <h2
            style={{
              fontSize: "3.2rem",
              fontWeight: "800",
              color: "#111827",
              marginBottom: "14px",
            }}
          >
            Our Services
          </h2>
          <p
            style={{
              fontSize: "1.1rem",
              color: "#5b6472",
              maxWidth: "720px",
              margin: "0 auto",
            }}
          >
            Comprehensive software solutions tailored to your business needs
          </p>
        </div>

        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div
                style={{
                  background: "#ffffff",
                  border: "1px solid #e7e7ef",
                  borderRadius: "18px",
                  padding: "24px",
                  height: "100%",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.04)",
                }}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="img-fluid"
                  style={{
                    width: "100%",
                    height: "160px",
                    objectFit: "cover",
                    borderRadius: "14px",
                    marginBottom: "18px",
                  }}
                />

                <h3
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: "800",
                    color: "#202531",
                    lineHeight: "1.4",
                    marginBottom: "10px",
                  }}
                >
                  {service.title}
                </h3>

                <p
                  style={{
                    color: "#6b7280",
                    fontSize: "1rem",
                    lineHeight: "1.7",
                    marginBottom: "16px",
                  }}
                >
                  {service.desc}
                </p>

                <div>
                  {service.points.map((point, pointIndex) => (
                    <div
                      key={pointIndex}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        marginBottom: "10px",
                        color: "#374151",
                        fontSize: "1rem",
                      }}
                    >
                      <span
                        style={{
                          width: "16px",
                          height: "16px",
                          borderRadius: "50%",
                          border: "2px solid #7c3aed",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#7c3aed",
                          fontSize: "10px",
                          fontWeight: "700",
                          flexShrink: 0,
                        }}
                      >
                        ✓
                      </span>
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;