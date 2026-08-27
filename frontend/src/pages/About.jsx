import "./About.css";

export default function About() {
  const values = [
    { emoji: "🌿", title: "Premium Sourcing", desc: "We source our wellness ingredients from certified organic growers globally." },
    { emoji: "🧪", title: "Lab Tested", desc: "Every batch is independent laboratory verified for purity, metals, and quality." },
    { emoji: "🚫", title: "Zero Fillers", desc: "Strictly zero chemical additives, flow agents, sugars, or artificial colors." }
  ];

  const team = [
    { avatar: "🧬", name: "Dr. Elena Rostova", role: "Chief Scientific Officer" },
    { avatar: "🌱", name: "Rohan Sharma", role: "Head of Product Formulation" },
    { avatar: "💼", name: "Aria Sterling", role: "VP of Quality Control" }
  ];

  return (
    <main className="about-page">
      <header className="about-header">
        <span className="eyebrow">The Veltrix Standard</span>
        <h1>Science-backed <em>Wellness</em></h1>
        <p className="sub">
          We are dedicated to formulating premium nutrition supplements using clean, sustainable, and laboratory-verified ingredients.
        </p>
      </header>

      {/* Philosophy Section */}
      <section className="about-section philosophy">
        <div className="about-grid split">
          <div className="about-card philosophy-text">
            <h2>Our Core Mission</h2>
            <p>
              In a crowded market of generic vitamins, Veltrix was built to offer clarity, transparency, and elite quality. We believe that wellness is not about complex routines, but about trust.
            </p>
            <p>
              By bypassing brokers and connecting directly with state-of-the-art labs, we ensure that every customer receives the exact nutritional bio-availability promised on the bottle.
            </p>
          </div>
          <div className="philosophy-visual">
            <span className="philosophy-emoji">🧬</span>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="about-section values-section">
        <h2>Our Principles</h2>
        <div className="about-grid three-col">
          {values.map((v, i) => (
            <div className="about-card value-card" key={i}>
              <span className="value-emoji">{v.emoji}</span>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="about-section team-section">
        <h2>Scientific Advisory Board</h2>
        <div className="about-grid three-col">
          {team.map((t, i) => (
            <div className="about-card team-card" key={i}>
              <div className="team-avatar">{t.avatar}</div>
              <h3>{t.name}</h3>
              <p className="team-role">{t.role}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
