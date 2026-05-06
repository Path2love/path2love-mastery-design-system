function LetterFromAlison() {
  return (
    <section className="letter" id="letter" data-screen-label="Letter from Alison">
      <div className="letter__inner">
        <span className="p2l-eyebrow p2l-eyebrow--wine">A LETTER FROM ALISON</span>
        <div className="letter__portrait">
          <img src="../../assets/alison-candid.png" alt="Alison Verge" />
        </div>
        <p style={{marginTop: 28}}>You know how to set a goal and reach it. The parts of your life you've built are the proof.</p>
        <p>And somehow, love is the part that keeps not working the way the rest of your life does. Different person, different timing, same moment. The same pullback. The same overgiving. The same wall.</p>
        <blockquote className="letter__pull">That's not a character flaw. That's a pattern.</blockquote>
        <p>Patterns are just learned responses. Once you name the one running the show, you can work with it instead of against it.</p>
        <p>That's what we do here.</p>
        <div className="signature">Alison Verge, Relationship Intelligence Coach</div>
      </div>
    </section>
  );
}
window.LetterFromAlison = LetterFromAlison;
