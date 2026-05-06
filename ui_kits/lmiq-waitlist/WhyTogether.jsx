function WhyTogether() {
  const items = [
    { n: "01", h: "Same wiring, different chapter.", b: "The wiring under singles dating struggles and couples disconnection is the same wiring. The shutdown that ends a third date is the same shutdown that lands in a fifteen-year marriage. Different chapter, same mechanism." },
    { n: "02", h: "The witness effect.", b: "Hearing someone at a different relationship stage describe the same pattern is the fastest path to \u201Coh, that is me.\u201D Mixed groups outperform same-stage groups for pattern recognition." },
    { n: "03", h: "Pressure off couples.", b: "A mixed room normalises that this is ongoing work, not a marriage-rescue clinic. Couples participate without the framing of \u201Cwe're broken.\u201D" },
    { n: "04", h: "Real role modelling for singles.", b: "Singles see real couples doing real repair work. Not idealised couples on a podcast. Real members, mid-pattern, mid-fix. That is rare, and it is what changes you." },
  ];
  return (
    <section className="section section--wine">
      <div className="section__inner">
        <span className="p2l-eyebrow">Section 04 · Why singles and couples together</span>
        <h2 className="p2l-h2">Why singles and couples do this work together.</h2>
        <p style={{ maxWidth: "60ch" }}>Most relationship programs split singles and couples into separate worlds. We don't. Here is why.</p>
        <div className="together__grid">
          {items.map((it) => (
            <div key={it.n} className="together__item">
              <div className="together__num">{it.n}</div>
              <h3>{it.h}</h3>
              <p>{it.b}</p>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 32, fontFamily: "var(--p2l-font-quote)", fontStyle: "italic", color: "var(--p2l-wine)", fontSize: "1.125rem" }}>You do the deepest work in your private space. You learn the most in the mixed room.</p>
      </div>
    </section>
  );
}
window.WhyTogether = WhyTogether;
