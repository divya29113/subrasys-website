function ServicesCardsSection() {
  const services = [
    {
      icon: "</>",
      title: "Custom Software Development",
      description:
        "Bespoke applications tailored to your unique business needs. From concept to deployment, we build software that drives growth.",
      points: [
        "Enterprise architecture",
        "Scalable backend systems",
        "API integration",
        "Legacy modernization",
      ],
      buttonText: "Start Your Project",
    },
    {
      icon: "💡",
      title: "Web Development",
      description:
        "Modern, responsive web applications built with cutting-edge technologies. SEO-optimized and performance-driven.",
      points: [
        "React, Vue, Angular",
        "Node.js & Python backends",
        "Progressive Web Apps",
        "E-commerce platforms",
      ],
      buttonText: "Build Your Web App",
    },
    {
      icon: "📱",
      title: "Mobile App Development",
      description:
        "Native and cross-platform mobile solutions for iOS and Android. User-centric design with seamless functionality.",
      points: [
        "iOS & Android development",
        "Cross-platform solutions",
        "App store deployment",
        "Real-time synchronization",
      ],
      buttonText: "Create Mobile App",
    },
    {
      icon: "☁️",
      title: "Cloud & DevOps",
      description:
        "Infrastructure solutions leveraging AWS, Azure, and Google Cloud. Secure, scalable, and cost-effective deployments.",
      points: [
        "Cloud migration",
        "Infrastructure as Code",
        "CI/CD pipelines",
        "Kubernetes orchestration",
      ],
      buttonText: "Modernize Your Infra",
    },
    {
      icon: "🧠",
      title: "AI & Automation",
      description:
        "Intelligent solutions powered by machine learning and AI. Automate processes and unlock insights from your data.",
      points: [
        "Machine learning models",
        "Process automation",
        "Data analytics",
        "Computer vision",
      ],
      buttonText: "Implement AI Solution",
    },
    {
      icon: "🔗",
      title: "API & Integration",
      description:
        "Seamless integration of third-party services and APIs. Build powerful ecosystems that work together efficiently.",
      points: [
        "REST & GraphQL APIs",
        "Third-party integrations",
        "Payment gateways",
        "Real-time APIs",
      ],
      buttonText: "Integrate Systems",
    },
  ];

  return (
    <section className="services-cards-section">
      <div className="container">
        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-md-6 col-xl-4" key={index}>
              <div className="service-detail-card">
                <div className="service-detail-icon">{service.icon}</div>

                <h3 className="service-detail-title">{service.title}</h3>

                <p className="service-detail-description">
                  {service.description}
                </p>

                <ul className="service-detail-list">
                  {service.points.map((point, pointIndex) => (
                    <li className="service-detail-item" key={pointIndex}>
                      <span className="service-detail-check">✓</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <button className="service-detail-btn">
                  {service.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesCardsSection;