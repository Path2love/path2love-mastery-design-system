function Faq() {
  const items = [
    { q: "Is there a free trial?", a: "No. We removed the trial on purpose. Founding slots are capped at 100 and price-locked for life. A trial burns a Founding slot on someone who was never going to stay. The free Relationship DNA Assessment is your taste of the work. The 14-day money-back guarantee on paid membership covers your risk." },
    { q: "What's the Relationship DNA Assessment?", a: "Our free diagnostic. It maps your attachment pattern, names your primary love block, and shows you which phase of L.O.V.E. Engineering you start in. You keep the results whether you join LMIQ or not." },
    { q: "Is this therapy?", a: "No. Most members have done therapy. LMIQ is what comes next \u2014 a system that bridges insight and action." },
    { q: "Is this for singles or couples?", a: "Both. The same underlying work happens in one community, with private breakouts for each track." },
    { q: "Is Alison doing 1:1 inside the membership?", a: "Founding members get a quarterly 1:1 DNA debrief with Alison. Love Mastery members do not get 1:1 inside the membership. If you want ongoing private 1:1, VIP coaching is available by application ($2,500+)." },
    { q: "I'm avoidant. Will I be pressured to overshare?", a: "No. You choose your level of visibility. The tools work privately. The community is there when you want it." },
    { q: "Can I cancel anytime?", a: "Yes. No contracts. Cancel from your account. 14-day full refund if you cancel in the first 14 days." },
    { q: "When does it open?", a: "Summer 2026. Waitlist members get first access to the Founding 100, plus launch pricing details, before public opening." },
    { q: "What if I'm in a relationship but my partner isn't interested?", a: "Join solo. Many Partnership Lab members started alone, applied the tools, and the partner joined later when the shift became visible." },
    { q: "Do I need to be tech-savvy?", a: "No. If you can use email, you can use the apps. Support is available if you get stuck." },
    { q: "What's Coach Mentor Studio?", a: "A separate Alison-owned library of AI coaching apps, bundles, and themed tools. Available to LMIQ members and other coaches. Founding members get first access before public launch." },
  ];
  return (
    <section className="section">
      <div className="section__inner">
        <span className="p2l-eyebrow">Section 08 · FAQ</span>
        <h2 className="p2l-h2" style={{ textAlign: "center" }}>Questions worth asking.</h2>
        <div className="faq">
          {items.map((it, i) => (
            <details key={i} className="faq__item" {...(i === 0 ? { open: true } : {})}>
              <summary>{it.q}</summary>
              <p>{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
window.Faq = Faq;
