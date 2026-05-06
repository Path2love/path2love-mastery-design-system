function LoveEngineering() {
  const phases = [
    { letter: "L", title: "Learn and Leverage", body: "Find the exact pattern running the show. Map your Relationship DNA. Stop guessing at what keeps going wrong and start seeing it clearly." },
    { letter: "O", title: "Overcome and Optimise", body: "Clear the blocks that keep showing up when things get real. Pattern interrupts. Nervous system regulation. Rebuilding confidence after divorce or heartbreak." },
    { letter: "V", title: "Visualize and Validate", body: "Design the partnership from who you actually are. A clear blueprint. Non-negotiables you can name. Flex points you actually mean." },
    { letter: "E", title: "Engage and Evolve", body: "Build the relationship. Then keep building it. Conflict navigation. Repair rhythms. Intimacy practices. Communication habits that keep a partnership alive for decades." }
  ];
  return (
    <section className="love section" id="method" data-screen-label="L.O.V.E. Engineering">
      <div className="p2l-container">
        <div className="love__head">
          <span className="p2l-eyebrow" style={{display: 'block', marginBottom: 18}}>THE METHOD</span>
          <h2 className="p2l-h2">L.O.V.E. Engineering. A system for people who think in systems.</h2>
        </div>
        <div className="love__grid">
          {phases.map(p => (
            <div key={p.letter} className="phase">
              <div className="phase__letter">{p.letter}.</div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
window.LoveEngineering = LoveEngineering;
