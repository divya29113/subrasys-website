import "./home.css";

function HeroSection() {
  return (
    <section className="hero-section d-flex align-items-center">
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6">
            <h1 className="hero-title">
              Build Your
              <br />
              Digital Future
            </h1>

            <p className="hero-text">
              SUBRASYS delivers enterprise-grade software solutions that
              accelerate your business growth. From concept to deployment,
              we're your trusted technology partner.
            </p>

            <div className="hero-btn-group">
              <button className="btn proposal-btn hero-btn-size">
                Get Proposal
              </button>

              <button className="btn explore-btn hero-btn-size">
                Explore Services
              </button>
            </div>
          </div>

          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80"
              alt="Team collaboration"
              className="img-fluid hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;