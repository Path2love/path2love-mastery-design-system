function WaitlistForm() {
  const [first, setFirst] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [done, setDone] = React.useState(false);
  return (
    <section id="waitlist" className="waitlist-form">
      <div className="section__inner section__inner--narrow">
        <span className="p2l-eyebrow" style={{ color: "var(--p2l-gold)" }}>Final step</span>
        <h2 className="p2l-h2">Ready to stop meeting the same wall?</h2>
        <p>Join the Love Mastery IQ waitlist and be first in line for the Founding 100.</p>
        {done ? (
          <p style={{ color: "var(--p2l-gold)", fontFamily: "var(--p2l-font-quote)", fontStyle: "italic", fontSize: "1.25rem" }}>You're on the list, {first || "friend"}. Watch your inbox.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
            <input type="text" placeholder="First name" value={first} onChange={(e) => setFirst(e.target.value)} required />
            <input type="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <button type="submit" className="p2l-btn p2l-btn--primary p2l-btn--lg">Join the Waitlist</button>
            <p className="micro">One email when doors open. No spam.</p>
          </form>
        )}
      </div>
    </section>
  );
}
window.WaitlistForm = WaitlistForm;
