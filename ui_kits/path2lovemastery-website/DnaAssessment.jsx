function DnaAssessment() {
  return (
    <section className="dna" id="dna" data-screen-label="DNA Assessment">
      <div className="dna__inner">
        <div>
          <span className="p2l-eyebrow p2l-eyebrow--teal">FREE. 8 MINUTES.</span>
          <h2 className="p2l-h2" style={{marginTop: 20}}>Start with your Relationship DNA.</h2>
          <p className="p2l-lead">Eight minutes. Personalized blueprint. Instant results.</p>
        </div>
        <div>
          <p>The free Relationship DNA Assessment maps:</p>
          <ul>
            <li>Your attachment pattern in plain language.</li>
            <li>Your primary love block (the one running the show).</li>
            <li>Which phase of L.O.V.E. Engineering you start in.</li>
            <li>The three shifts that change your pattern fastest.</li>
          </ul>
          <p style={{marginTop: 24, color: 'var(--p2l-ink-mute)', fontSize: 15}}>
            You keep the results whether you join anything else or not.
          </p>
          <a href="#" className="p2l-btn p2l-btn--primary" style={{marginTop: 24}}>Take the DNA Assessment</a>
        </div>
      </div>
    </section>
  );
}
window.DnaAssessment = DnaAssessment;
