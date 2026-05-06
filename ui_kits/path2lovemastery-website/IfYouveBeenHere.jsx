function IfYouveBeenHere() {
  const signals = [
    "You've read the books. You've done the inner work. You know your attachment style. Every time someone promising shows up, the walls still go up.",
    "You've built parts of your life you're proud of. The travel, the work, the independence, the friendships. You want a partner who fits the life you actually live. Not someone to complete you. Someone who can keep up.",
    "You've started to believe there are no good ones left. You're not sure that's true. But you're tired of acting like it isn't.",
    "You're in a relationship that quietly slid from connected to coexisting. You've become roommates. You want it back.",
    "You know how to set a goal and reach it in other parts of life. Love is the one place that doesn't seem to work that way, and you're tired of it. You want the right system, the right guide, and people who get it around you."
  ];
  return (
    <section className="signals p2l-container" data-screen-label="If you've been here">
      <div className="signals__head">
        <span className="p2l-eyebrow" style={{display: 'block', marginBottom: 18}}>IF YOU'VE BEEN HERE</span>
        <h2 className="p2l-h2">If any of this sounds familiar, you're in the right place.</h2>
      </div>
      <div className="signals__list">
        {signals.map((text, i) => (
          <div key={i} className="signal">
            <div className="signal__num">{String(i + 1).padStart(2, '0')}</div>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
window.IfYouveBeenHere = IfYouveBeenHere;
