import "./About.css";
import { LeafIcon, BeakerIcon, BanIcon, DnaIcon, BriefcaseIcon } from "../components/SvgIcons";

export default function About() {
  const values = [
    { iconName: "leaf", title: "Premium Sourcing", desc: "We source our wellness ingredients from certified organic growers globally." },
    { iconName: "beaker", title: "Lab Tested", desc: "Every batch is independent laboratory verified for purity, metals, and quality." },
    { iconName: "ban", title: "Zero Fillers", desc: "Strictly zero chemical additives, flow agents, sugars, or artificial colors." }
  ];

  const team = [
    { iconName: "dna", name: "Dr. Elena Rostova", role: "Chief Scientific Officer" },
    { iconName: "leaf", name: "Rohan Sharma", role: "Head of Product Formulation" },
    { iconName: "briefcase", name: "Aria Sterling", role: "VP of Quality Control" }
  ];

  const renderIcon = (name, size = 28, className = "") => {
    if (name === "leaf") return <LeafIcon size={size} className={className} />;
    if (name === "beaker") return <BeakerIcon size={size} className={className} />;
    if (name === "ban") return <BanIcon size={size} className={className} />;
    if (name === "dna") return <DnaIcon size={size} className={className} />;
    if (name === "briefcase") return <BriefcaseIcon size={size} className={className} />;
    return null;
  };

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
          <div className="philosophy-visual" style={{ display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)" }}>
            <DnaIcon size={64} />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="about-section values-section">
        <h2>Our Principles</h2>
        <div className="about-grid three-col">
          {values.map((v, i) => (
            <div className="about-card value-card" key={i}>
              <div className="value-emoji" style={{ display: "flex", justifyContent: "center", color: "var(--accent)", marginBottom: "16px" }}>
                {renderIcon(v.iconName, 32)}
              </div>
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
              <div className="team-avatar" style={{ display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)" }}>
                {renderIcon(t.iconName, 28)}
              </div>
              <h3>{t.name}</h3>
              <p className="team-role">{t.role}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
