function About() {
  return (
    <div>
      {/* About Hero */}
      <section className="bg-dark text-white py-5">
        <div className="container py-5 text-center">
          <h1 className="display-5 fw-bold">About Subrasys</h1>
          <p className="lead mt-3">
            Premium Tech Education & Training platform focused on building
            future-ready skills.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
                alt="about subrasys"
                className="img-fluid rounded shadow"
              />
            </div>

            <div className="col-md-6 mt-4 mt-md-0">
              <h2 className="fw-bold">Building Digital Excellence Since 2022</h2>
              <p className="mt-3 text-muted">
                Subrasys is a modern technology training platform that helps
                learners build practical knowledge and industry-ready skills.
              </p>
              <p className="text-muted">
                We provide high-quality learning experiences in Web Development,
                Data Science, Digital Marketing, and Cloud Computing through
                structured courses and mentorship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="p-4 bg-white shadow-sm rounded h-100">
                <h3 className="fw-bold">Our Mission</h3>
                <p className="text-muted mt-3">
                  To make technology education practical, accessible, and useful
                  for career transformation.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="p-4 bg-white shadow-sm rounded h-100">
                <h3 className="fw-bold">Our Vision</h3>
                <p className="text-muted mt-3">
                  To become a trusted learning platform that prepares students
                  for the evolving digital world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-4">Our Core Values</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="p-4 border rounded h-100 text-center">
                <h5 className="fw-bold">Learning</h5>
                <p className="text-muted">
                  We believe in continuous skill development.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 border rounded h-100 text-center">
                <h5 className="fw-bold">Innovation</h5>
                <p className="text-muted">
                  We encourage modern thinking and practical solutions.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 border rounded h-100 text-center">
                <h5 className="fw-bold">Growth</h5>
                <p className="text-muted">
                  We focus on helping learners grow personally and professionally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;