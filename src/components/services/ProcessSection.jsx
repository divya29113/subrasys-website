function ProcessSection() {
  const steps = [
    {
      number: "1",
      title: "Discovery",
      description:
        "We understand your business, goals, and challenges through detailed consultation.",
    },
    {
      number: "2",
      title: "Strategy",
      description:
        "We create a comprehensive roadmap and technical architecture for your solution.",
    },
    {
      number: "3",
      title: "Development",
      description:
        "Our expert team builds your solution using agile methodologies and best practices.",
    },
    {
      number: "4",
      title: "Testing",
      description:
        "Rigorous QA and testing ensure quality, security, and performance standards.",
    },
    {
      number: "5",
      title: "Deployment",
      description:
        "We handle smooth deployment, monitoring, and continuous optimization.",
    },
    {
      number: "6",
      title: "Support",
      description:
        "Ongoing maintenance, updates, and support keep your solution running smoothly.",
    },
  ];

  return (
    <section className="process-section">
      <div className="container">
        <div className="process-header">
          <h2 className="process-main-title">Our Development Process</h2>
          <p className="process-main-text">
            Proven methodologies that ensure successful project delivery every
            time.
          </p>
        </div>

        <div className="row g-4">
          {steps.map((step, index) => (
            <div className="col-md-6 col-xl-4" key={index}>
              <div className="process-card">
                <div className="process-top">
                  <div className="process-number">{step.number}</div>
                  <h3 className="process-title">{step.title}</h3>
                </div>

                <p className="process-description">{step.description}</p>

                <span className="process-line"></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProcessSection;