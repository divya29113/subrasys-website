function WhyChooseSubrasysSection() {
  const features = [
    {
      title: "Expert Development",
      desc: "Seasoned developers with 3+ years of industry experience building scalable solutions.",
      icon: "</>",
      bg: "linear-gradient(135deg, #3b82f6, #06b6d4)",
    },
    {
      title: "Fast Delivery",
      desc: "Agile methodology ensures rapid development cycles without compromising quality.",
      icon: "⚡",
      bg: "linear-gradient(135deg, #8b5cf6, #ec4899)",
    },
    {
      title: "Strategic Approach",
      desc: "We align technology with your business goals for maximum ROI.",
      icon: "◎",
      bg: "linear-gradient(135deg, #f97316, #ef4444)",
    },
    {
      title: "Dedicated Support",
      desc: "24/7 support team ensures your solutions run smoothly and efficiently.",
      icon: "◔",
      bg: "linear-gradient(135deg, #22c55e, #10b981)",
    },
  ];

  return (
    <section
      style={{
        background: "#f5f4fb",
        padding: "80px 0 90px",
      }}
    >
      <div className="container">
        <div className="text-center mb-5">
          <h2
            style={{
              fontSize: "3.4rem",
              fontWeight: "800",
              color: "#111827",
              marginBottom: "14px",
            }}
          >
            Why Choose SUBRASYS
          </h2>

          <p
            style={{
              fontSize: "1.1rem",
              color: "#5b6472",
              maxWidth: "720px",
              margin: "0 auto",
            }}
          >
            We combine technical expertise with business acumen
          </p>
        </div>

        <div className="row g-4">
          {features.map((item, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div
                style={{
                  background: "#ffffff",
                  border: "1px solid #ececf3",
                  borderRadius: "18px",
                  padding: "22px 24px",
                  height: "100%",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.04)",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: item.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#ffffff",
                    fontSize: "1.1rem",
                    fontWeight: "700",
                    marginBottom: "18px",
                  }}
                >
                  {item.icon}
                </div>

                <h3
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: "800",
                    color: "#202531",
                    marginBottom: "12px",
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    color: "#6b7280",
                    fontSize: "1rem",
                    lineHeight: "1.7",
                    marginBottom: "0",
                  }}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseSubrasysSection;