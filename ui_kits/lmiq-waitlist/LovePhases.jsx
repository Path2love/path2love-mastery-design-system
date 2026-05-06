function LovePhases() {
  const phases = [
    { l: "L", w: "Learn & Leverage", b: "Find the exact pattern running the show. Map your Relationship DNA. Name your primary block." },
    { l: "O", w: "Overcome & Optimise", b: "Pattern interrupts for the moment you usually shut down, spiral, or overgive. Protocols that stop the old script mid-scene." },
    { l: "V", w: "Visualize & Validate", b: "Singles: build your partner-fit blueprint. Couples: build the relationship-as-a-team blueprint, running on agreements, not hope." },
    { l: "E", w: "Engage & Evolve", b: "Conflict navigation. Repair rhythms. Intimacy practices. Communication that lands. Maintenance that keeps love alive past the honeymoon." },
  ];
  return (
    <section className="section section--deep">
      <div className="section__inner">
        <span className="p2l-eyebrow" style={{ color: "var(--p2l-gold)" }}>Section 05 · The L.O.V.E. method</span>
        <h2 className="p2l-h2">A system for people who think in systems.</h2>
        <div className="phases">
          {phases.map((p) => (
            <div key={p.l} className="phase">
              <div className="phase__head">{p.l}.</div>
              <h3>{p.w}</h3>
              <p>{p.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
window.LovePhases = LovePhases;
