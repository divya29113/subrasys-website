function Home() {
  const programs = [
    {
      title: "Web Development",
      desc: "Learn modern frontend and backend development with practical guidance and project-based learning.",
    },
    {
      title: "Data Science",
      desc: "Build strong analytical thinking with data handling, visualization, and real-world workflows.",
    },
    {
      title: "Digital Marketing",
      desc: "Understand strategy, branding, campaigns, and digital growth through structured learning.",
    },
    {
      title: "Cloud Computing",
      desc: "Explore cloud concepts, deployment flow, and scalable system fundamentals for modern careers.",
    },
  ];

  const highlights = [
    "Premium learning experience",
    "Industry-relevant programs",
    "Career-oriented mentorship",
    "Practical skill development",
  ];

  const whyChooseUs = [
    {
      title: "Expert-Led Training",
      desc: "Guided learning from mentors with a practical teaching approach.",
    },
    {
      title: "Career-Focused Approach",
      desc: "Programs built to strengthen confidence and job readiness.",
    },
    {
      title: "Modern Domains",
      desc: "High-demand technology areas with structured learning paths.",
    },
    {
      title: "Professional Experience",
      desc: "A cleaner and sharper learning platform experience.",
    },
  ];

  return (
    <div className="sub-home">
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-6">
              <span className="hero-badge">
                Building Digital Excellence Since 2022
              </span>

              <h1 className="hero-title">
                Premium Tech
                <br />
                Education &amp;
                <br />
                Training
              </h1>

              <p className="hero-text">
                Transform your career with expert-led courses in Web Development,
                Data Science, Digital Marketing, and Cloud Computing.
              </p>

              <div className="hero-btns">
                <button className="btn hero-primary-btn">Explore Courses</button>
                <button className="btn hero-secondary-btn">Learn More</button>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="hero-image-wrap">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                  alt="Students learning together"
                  className="img-fluid hero-image"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sub-intro-section">
        <div className="container">
          <div className="row align-items-center gy-4">
            <div className="col-lg-6">
              <p className="section-label">Who We Are</p>
              <h2 className="section-title">
                Building digital excellence with focused training
              </h2>
            </div>

            <div className="col-lg-6">
              <p className="section-text">
                Subrasys is a premium tech education and training brand built
                around practical knowledge, modern technology tracks, and career
                transformation through guided learning.
              </p>
            </div>
          </div>

          <div className="row mt-4 g-3">
            {highlights.map((item, index) => (
              <div className="col-md-6 col-lg-3" key={index}>
                <div className="mini-highlight-card">{item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="programs" className="programs-section">
        <div className="container">
          <div className="text-center mb-5">
            <p className="section-label center-label">Our Programs</p>
            <h2 className="section-title center-title">
              Explore our learning tracks
            </h2>
            <p className="section-text center-text">
              Skill-focused programs designed to match modern industry demand.
            </p>
          </div>

          <div className="row g-4">
            {programs.map((program, index) => (
              <div className="col-md-6 col-lg-3" key={index}>
                <div className="program-card h-100">
                  <div className="program-icon"></div>
                  <h5 className="program-title">{program.title}</h5>
                  <p className="program-desc">{program.desc}</p>
                  <button className="program-link">Learn More</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="why-section">
        <div className="container">
          <div className="row align-items-center gy-4">
            <div className="col-lg-6">
              <p className="section-label">Why Choose Us</p>
              <h2 className="section-title">
                A learning platform built for growth
              </h2>
              <p className="section-text">
                We focus on practical training, mentor guidance, and
                career-oriented learning that helps students build confidence in
                modern technology domains.
              </p>
            </div>

            <div className="col-lg-6">
              <div className="why-grid">
                {whyChooseUs.map((item, index) => (
                  <div className="why-card" key={index}>
                    <h5>{item.title}</h5>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="cta-section">
        <div className="container text-center">
          <p className="section-label center-label">Get Started</p>
          <h2 className="cta-title">Start your learning journey today</h2>
          <p className="cta-text">
            Learn industry-relevant skills with a practical and professional
            training experience.
          </p>
          <button className="btn hero-primary-btn">Contact Us</button>
        </div>
      </section>
    </div>
  );
}

export default Home;