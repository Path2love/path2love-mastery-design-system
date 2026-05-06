function WallHasName() {
  const items = [
    { name: "The shutdown.", body: "Someone gets close and you disappear. Not physically. You're still there. But the part of you that was open? Gone. You don't mean to do it. It happens faster than you can catch it." },
    { name: "The spiral.", body: "They pull back slightly and you unravel. Suddenly you're analyzing every text, reading into tone, convinced they're losing interest. You know you're spiraling. You can't stop." },
    { name: "The quiet exit.", body: "Things are good, and you sabotage. You pick a fight. You ghost. You \u201Cneed space.\u201D Later, you justify it as protecting yourself. Really? You left first so they couldn't leave you." },
    { name: "The overgiving.", body: "You give everything. Time, energy, your whole schedule. Hoping it'll make them stay. It doesn't. They pull away. You give more. The cycle repeats until you're empty and they're gone." },
    { name: "The standoff.", body: "You're both waiting for the other person to go first. To be vulnerable. To say the thing. Neither of you does. The distance grows. Eventually, someone leaves, or you settle into parallel lives." },
  ];
  return (
    <section className="section">
      <div className="section__inner">
        <span className="p2l-eyebrow">Section 03 · The wall has a name</span>
        <h2 className="p2l-h2">The wall has a name.</h2>
        <div className="wall__list">
          {items.map((it) => (
            <div key={it.name} className="wall__item">
              <h4>{it.name}</h4>
              <p>{it.body}</p>
            </div>
          ))}
        </div>
        <p className="wall__refrain">Different person. Different timing. Same moment. Same wall. Once you name the one running the show, you can work with it instead of against it.</p>
      </div>
    </section>
  );
}
window.WallHasName = WallHasName;
