function WhoFor() {
  const isFor = [
    "You've built parts of your life you're proud of. You want a partner to share that life with, or a partnership you can keep building.",
    "You're protective of your independence and you're done turning love into a project.",
    "You can handle hard conversations at work. Intimacy and repair still trip your system.",
    "You've read the books. You've done the inner work. The work has not stuck the way you expected.",
    "You think in systems and you want your love life to be as intentional as the rest of your life.",
    "You're either rebuilding (after a marriage or relationship that ended) or building for the first time.",
  ];
  const notFor = [
    "You want pickup lines, dating hacks, or \u201Cget them to text back\u201D tricks.",
    "You're anti-AI or anti-personal-growth.",
    "You want someone to fix you in 30 days.",
  ];
  return (
    <section className="section section--wine who-for">
      <div className="section__inner">
        <span className="p2l-eyebrow">Section 02 · Who this is for</span>
        <h2 className="p2l-h2">Built for accomplished, growth-driven adults who have built real success in parts of their life. Love is the part that hasn't caught up.</h2>
        <div className="who-for__grid">
          <div className="who-for__col is-for">
            <h3>This is for you if</h3>
            <ul>{isFor.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="who-for__col not-for">
            <h3>This is not for you if</h3>
            <ul>{notFor.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
window.WhoFor = WhoFor;
