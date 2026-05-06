function WhatYouCanBuy() {
  return (
    <section className="store" id="store" data-screen-label="Store">
      <div className="p2l-container">
        <div className="store__head">
          <span className="p2l-eyebrow" style={{display: 'block', marginBottom: 18}}>WHAT YOU CAN BUY TODAY</span>
          <h2 className="p2l-h2">Start small. Go deeper when you're ready.</h2>
        </div>
        <div className="store__grid">
          <article className="offer">
            <div className="offer__thumb">Sanctuary<br/>Bundle</div>
            <h3 className="p2l-h3">Love Manifestation Sanctuary Bundle.</h3>
            <div className="price">$27</div>
            <p>Five PDFs plus one bonus. Visualization and manifestation worksheet. 21-day manifestation challenge. 50 Ask-ffirmations for singles. 50 Ask-ffirmations for couples. 50 AI mega-prompts. Plus 24/7 access to the private virtual meditation room.</p>
            <a href="#" className="p2l-btn p2l-btn--primary">Get the Bundle</a>
          </article>
          <article className="offer">
            <div className="offer__thumb offer__thumb--gold">Breakthrough<br/>Kit</div>
            <h3 className="p2l-h3">Love Block Breakthrough Kit.</h3>
            <div className="price">$47</div>
            <p>Four workbooks plus one bonus. Pattern diagnostic. Block-clearing protocols. Rebuilding after heartbreak. A structured way to do the pattern work on your own.</p>
            <a href="#" className="p2l-btn p2l-btn--primary">Get the Kit</a>
          </article>
          <article className="offer">
            <div className="offer__thumb offer__thumb--deep">LMIQ<br/>Membership</div>
            <h3 className="p2l-h3">Love Mastery IQ.</h3>
            <div className="price" style={{fontSize: '1.125rem', color: 'var(--p2l-ink-mute)', fontStyle: 'italic'}}>Opening Summer 2026</div>
            <p>The membership where love meets intelligence. Founding $47/mo locked for first 100. Love Mastery $67/mo launch rising to $97.</p>
            <a href="#" className="p2l-btn p2l-btn--secondary">Join the Waitlist</a>
          </article>
        </div>
      </div>
    </section>
  );
}
window.WhatYouCanBuy = WhatYouCanBuy;
