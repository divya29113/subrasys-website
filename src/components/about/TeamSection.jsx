function TeamSection() {
  const teamMembers = [
    {
      name: "Vetri Vell",
      role: "Founder & CEO",
      desc: "Visionary leader with 5+ years in enterprise software development.",
    },
    {
      name: "",
      role: "Project Management Lead",
      desc: "Ensures seamless delivery and exceptional client satisfaction.",
    },
    {
      name: "",
      role: "Senior Developers",
      desc: "Experienced engineers building scalable and robust solutions.",
    },
    {
      name: "",
      role: "QA & Testing Specialists",
      desc: "Rigorous quality assurance ensuring zero-defect deliverables.",
    },
    {
      name: "",
      role: "DevOps & Infrastructure",
      desc: "Cloud infrastructure experts ensuring optimal performance and security.",
    },
  ];

  return (
    <section
      style={{
        background: "var(--bg-main)",
        padding: "90px 0 110px",
      }}
    >
      <div className="container">
        <div className="text-center mb-5">
          <h2
            style={{
              fontSize: "3.2rem",
              fontWeight: "800",
              color: "var(--text-main)",
              marginBottom: "14px",
            }}
          >
            Our Team
          </h2>

          <p
            style={{
              fontSize: "1.1rem",
              color: "var(--text-soft)",
            }}
          >
            Experienced professionals dedicated to delivering excellence in
            every project.
          </p>
        </div>

        <div className="row g-4">
          {teamMembers.map((member, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: "18px",
                  padding: "28px",
                  textAlign: "center",
                  height: "100%",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.04)",
                }}
              >
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    background: "#ede9fe",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 18px",
                    fontSize: "2rem",
                    color: "#7c3aed",
                  }}
                >
                  👥
                </div>

                {member.name && (
                  <p
                    style={{
                      color: "#7c3aed",
                      fontWeight: "600",
                      marginBottom: "4px",
                    }}
                  >
                    {member.name}
                  </p>
                )}

                <h4
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: "800",
                    color: "var(--text-main)",
                    marginBottom: "10px",
                  }}
                >
                  {member.role}
                </h4>

                <p
                  style={{
                    color: "var(--text-soft)",
                    fontSize: "1rem",
                    lineHeight: "1.7",
                    marginBottom: "0",
                  }}
                >
                  {member.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TeamSection;