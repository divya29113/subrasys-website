function AboutHeroSection() {
  return (
    <section
      style={{
        background: "var(--bg-hero)",
        padding: "120px 0 130px",
        textAlign: "center",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "inline-block",
            background: "var(--accent-grad)",
            color: "#ffffff",
            padding: "6px 14px",
            borderRadius: "8px",
            fontSize: "0.85rem",
            fontWeight: "600",
            marginBottom: "20px",
          }}
        >
          About SUBRASYS
        </div>

        <h1
          style={{
            fontSize: "4rem",
            fontWeight: "800",
            color: "var(--text-main)",
            lineHeight: "1.2",
            marginBottom: "20px",
          }}
        >
          Building Digital Excellence Since 2022
        </h1>

        <p
          style={{
            fontSize: "1.1rem",
            color: "var(--text-soft)",
            maxWidth: "750px",
            margin: "0 auto",
            lineHeight: "1.8",
          }}
        >
          SUBRASYS is a leading software development company committed to
          transforming businesses through innovative technology solutions.
        </p>
      </div>
    </section>
  );
}

export default AboutHeroSection;