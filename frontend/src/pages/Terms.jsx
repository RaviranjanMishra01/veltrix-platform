import "./Legal.css";

export default function Terms() {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <span className="eyebrow">User Agreement</span>
        <h1>Terms & <em>Conditions</em></h1>
        <p className="sub">Last Modified: May 24, 2026</p>
      </header>

      <article className="legal-content">
        <h2>1. Marketplace Operations</h2>
        <p>
          Veltrix provides an interactive merchant catalog facilitating supplement listing and retail purchasing. All uploaded items must represent legitimate, safe consumer health formulations.
        </p>

        <h2>2. Listing Guidelines</h2>
        <p>
          Merchants list supplements under their designated category emojis. All listing descriptions, ingredient contents, and prices (natively represented in INR or formatted currencies) must be accurate and truthful.
        </p>

        <h2>3. Transaction & Billing Terms</h2>
        <p>
          Purchasing creates a transactional record inside the buyer's purchases log and updates the seller's sales ledger. The platform simulated transaction processes occur instantly in accordance with database records.
        </p>

        <h2>4. Account Conduct</h2>
        <p>
          Accounts promoting fraudulent listings, spamming fake transactions, or tampering with cookie security systems will face permanent platform deletion.
        </p>

        <h2>5. Limitation of Liability</h2>
        <p>
          Veltrix acts as a matching directory portal and is not liable for formulations, ingredients, shipping delays, or physical outcomes resulting from merchant-created products.
        </p>
      </article>
    </main>
  );
}
