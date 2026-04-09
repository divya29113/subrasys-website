function FinalCtaSection() {
  return (
    <section
      style={{
        background: "#ffffff",
        padding: "100px 0 110px",
        borderBottom: "1px solid #ececf3",
      }}
    >
      <div className="container text-center">
        <h2
          style={{
            fontSize: "4rem",
            fontWeight: "800",
            color: "#111827",
            lineHeight: "1.1",
            marginBottom: "24px",
          }}
        >
          Ready to Transform Your
          <br />
          Business?
        </h2>

        <p
          style={{
            fontSize: "1.15rem",
            color: "#5b6472",
            maxWidth: "900px",
            margin: "0 auto 34px",
            lineHeight: "1.7",
          }}
        >
          Let's discuss how we can help you achieve your goals with cutting-edge
          technology solutions.
        </p>

        <div className="d-flex justify-content-center flex-wrap gap-3">
          <button
            className="btn"
            style={{
              background: "linear-gradient(90deg, #7c3aed, #3b82f6)",
              color: "#ffffff",
              fontWeight: "700",
              padding: "14px 32px",
              borderRadius: "8px",
              minWidth: "190px",
              boxShadow: "0 10px 22px rgba(91, 92, 240, 0.2)",
            }}
          >
            Contact Sales →
          </button>

          <button
            className="btn"
            style={{
              background: "#ffffff",
              color: "#202531",
              border: "1px solid #d9dce8",
              fontWeight: "600",
              padding: "14px 32px",
              borderRadius: "8px",
              minWidth: "160px",
            }}
          >
            View Portfolio
          </button>
        </div>
      </div>
    </section>
  );
}

export default FinalCtaSection;