function About() {
  const values = [
    {
      title: "Practical Learning",
      desc: "We focus on real-world learning that helps students build useful and job-oriented skills.",
    },
    {
      title: "Expert Mentorship",
      desc: "Students get guidance from mentors who support structured and practical learning.",
    },
    {
      title: "Career Growth",
      desc: "Our learning approach is designed to improve confidence, knowledge, and career readiness.",
    },
  ];

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container text-center">
          <p className="section-label center-label">About Us</p>
          <h1 className="about-title">Building Digital Excellence Since 2022</h1>
          <p className="about-text mx-auto">
            Subrasys is a premium tech education and training brand focused on
            helping learners transform their careers through practical learning,
            modern tools, and mentor support.
          </p>
        </div>
      </section>

      <section className="about-content">
        <div className="container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
                alt="About Subrasys"
                className="img-fluid about-image"
              />
            </div>

            <div className="col-lg-6">
              <p className="section-label">Who We Are</p>
              <h2 className="section-title">Premium Tech Education & Training</h2>
              <p className="section-text">
                Subrasys is a modern training platform that focuses on practical
                knowledge, career-oriented learning, and skill development in
                high-demand technology domains.
              </p>
              <p className="section-text">
                Our goal is to help learners build confidence through structured
                programs, guided support, and industry-relevant training paths.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="why-section">
        <div className="container">
          <div className="text-center mb-5">
            <p className="section-label center-label">Our Values</p>
            <h2 className="section-title center-title">
              What makes our learning approach different
            </h2>
          </div>

          <div className="row g-4">
            {values.map((item, index) => (
              <div className="col-md-4" key={index}>
                <div className="why-card h-100">
                  <h5>{item.title}</h5>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;