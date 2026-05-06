function AppsGrid() {
  const phases = [
    { letter: "L", title: "Learn & Leverage", apps: [
      "See your exact attachment pattern in plain language.",
      "Map your Relationship DNA blueprint.",
      "Identify your primary love block.",
    ]},
    { letter: "O", title: "Overcome & Optimise", apps: [
      "Interrupt the pattern in real time \u2014 a protocol you can run in the moment, not three days later in therapy.",
      "Regulate your nervous system when conflict lands as threat, so you stay in the conversation instead of leaving the room.",
      "Clear the blocks that surface when things get real (\u201Cdon't need anyone,\u201D \u201Cthis won't last,\u201D \u201CI'll get hurt if I let them in\u201D).",
    ]},
    { letter: "V", title: "Visualize & Validate", apps: [
      "Design the partnership you actually want, with non-negotiables you can name and flex points you actually mean.",
      "Test your match fit before you're in too deep.",
      "Map your attraction patterns \u2014 why you keep choosing the same type, what it gives you, what it costs.",
    ]},
    { letter: "E", title: "Engage & Evolve", apps: [
      "Navigate conflict without rupturing the relationship.",
      "Practice intimacy when your system says it's not safe.",
      "Maintain the partnership long-term. Year three. Year seven. Year fifteen.",
    ]},
  ];
  return (
    <section className="section">
      <div className="section__inner">
        <span className="p2l-eyebrow">Section 06 · 12 AI coaching apps</span>
        <h2 className="p2l-h2">On-demand coaching for the moments you normally lose.</h2>
        <p style={{ maxWidth: "60ch" }}>Inside Love Mastery IQ, you get 12 flagship AI coaching apps — three per L.O.V.E. phase. Available 2am, 20 minutes before a hard conversation, or right after a partner says something that landed wrong.</p>
        {phases.map((p) => (
          <div key={p.letter} className="apps__phase">
            <h3 className="apps__phase-head"><span>{p.letter}.</span>{p.title}</h3>
            <div className="apps__grid">
              {p.apps.map((a, i) => <div key={i} className="app"><p>{a}</p></div>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
window.AppsGrid = AppsGrid;
