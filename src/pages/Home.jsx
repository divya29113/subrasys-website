function Home() {
  const programs = [
    {
      title: "Web Development",
      desc: "Learn frontend and backend technologies with real-time project practice.",
    },
    {
      title: "Data Science",
      desc: "Build your knowledge in data analysis, visualization, and practical workflows.",
    },
    {
      title: "Digital Marketing",
      desc: "Understand digital strategies, content marketing, and campaign management.",
    },
    {
      title: "Cloud Computing",
      desc: "Explore cloud platforms, deployment concepts, and scalable applications.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary text-white py-5">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h1 className="display-4 fw-bold">
                Building Digital Excellence Since 2022
              </h1>
              <p className="lead mt-3">
                Transform your career with expert-led training in Web
                Development, Data Science, Digital Marketing, and Cloud
                Computing.
              </p>
              <button className="btn btn-light btn-lg mt-3 me-3">
                Explore Courses
              </button>
              <button className="btn btn-outline-light btn-lg mt-3">
                Contact Us
              </button>
            </div>

            <div className="col-md-6 text-center mt-4 mt-md-0">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                alt="team learning"
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center fw-bold mb-4">Our Programs</h2>
          <div className="row g-4">
            {programs.map((program, index) => (
              <div className="col-md-6 col-lg-3" key={index}>
                <div className="card h-100 shadow-sm border-0">
                  <div className="card-body text-center">
                    <h5 className="card-title fw-bold">{program.title}</h5>
                    <p className="card-text text-muted">{program.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-4">Why Choose Subrasys?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="p-4 shadow-sm rounded bg-white h-100">
                <h4>Industry-Oriented Training</h4>
                <p>
                  Our training focuses on practical learning to help students
                  become job-ready.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 shadow-sm rounded bg-white h-100">
                <h4>Expert Mentorship</h4>
                <p>
                  Learn from experienced mentors with strong technical and
                  industry knowledge.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 shadow-sm rounded bg-white h-100">
                <h4>Career Growth</h4>
                <p>
                  We help learners gain confidence and skills for better career
                  opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="bg-dark text-white py-5">
        <div className="container text-center">
          <h2 className="fw-bold">Start Your Learning Journey Today</h2>
          <p className="mt-3">
            Build the right skills with a practical and career-focused
            learning path.
          </p>
          <button className="btn btn-warning btn-lg mt-3">Get Started</button>
        </div>
      </section>
    </div>
  );
}

export default Home;