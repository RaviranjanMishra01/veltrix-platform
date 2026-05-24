import "./Legal.css";

export default function Privacy() {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <span className="eyebrow">Data Governance</span>
        <h1>Privacy <em>Policy</em></h1>
        <p className="sub">Last Modified: May 24, 2026</p>
      </header>

      <article className="legal-content">
        <h2>1. Information Gathered</h2>
        <p>
          We collect account registration credentials (name, email, shipping addresses) and marketplace interaction records (wishlist catalogs, orders created, sales completed) in order to support core platform transactional mechanics.
        </p>

        <h2>2. Use of Information</h2>
        <p>
          Your personal data is used to secure your session tokens, coordinate shipments between buyers and merchants, calculate dashboard revenues, and process product transactions securely. We never sell user data to advertising entities.
        </p>

        <h2>3. Data Security & Cryptography</h2>
        <p>
          All account passwords are encrypted using bcrypt hashing protocols. Tokens are set inside secure HTTP-only cookies to eliminate Cross-Site Scripting (XSS) intercept access vulnerabilities.
        </p>

        <h2>4. Cookies & Persistent Tokens</h2>
        <p>
          We utilize cookie cookies to retain authentication sessions for up to 7 days. By logging in to Veltrix, you consent to our use of functional cookies to verify your dashboard session access.
        </p>

        <h2>5. Your Rights</h2>
        <p>
          Users maintain full authority to adjust profile variables (addresses, merchant business names, email configs) directly through the Account settings section.
        </p>
      </article>
    </main>
  );
}
