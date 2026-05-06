import React from 'react';

function HomePageV2() {
  return (
    <div className="p2l-page home-page">
      {/* HERO */}
      <section className="hero p2l-container" id="top">
        <span className="p2l-eyebrow">PATH2LOVE MASTERY</span>
        <h1 className="p2l-display">
          Intelligent Relationship Systems for Professionals Who Are Done Hitting the Same Walls in Love.
        </h1>
        <p className="p2l-lead">
          The pattern repeating in your love life isn't a character flaw. It's a wiring issue. And wiring can be rewritten.
        </p>
        <p className="support">
          Relationship intelligence for accomplished singles and couples ready to stop repeating and start rebuilding.
        </p>
        <div className="ctas">
          <a href="#dna" className="p2l-btn p2l-btn--primary p2l-btn--lg">
            Take the free Relationship DNA Assessment
          </a>
        </div>
        <p className="microcopy">8 minutes. Personalized results. You keep them either way.</p>
      </section>

      {/* LETTER FROM ALISON */}
      <section className="letter p2l-container" id="letter">
        <div className="letter-content">
          <p>
            You know how to set a goal and reach it. The parts of your life you've built are the proof.
          </p>
          <p>
            And somehow, love is the part that keeps not working the way the rest of your life does. Different person, different timing, same moment. The same pullback. The same overgiving. The same wall.
          </p>
          <p>
            That's not a character flaw. That's a pattern. Patterns are just learned responses. Once you name the one running the show, you can work with it instead of against it.
          </p>
          <p>
            That's what we do here.
          </p>
          <p className="signature">
            <em>Alison Verge, Relationship Intelligence Coach</em>
          </p>
        </div>
      </section>

      {/* IF YOU'VE BEEN HERE */}
      <section className="recognition p2l-container" id="recognition">
        <h2 className="p2l-h2">If any of this sounds familiar, you're in the right place.</h2>
        <ul className="recognition-list">
          <li>
            <span className="number">01.</span>
            <p>You've read the books. You've done the inner work. You know your attachment style. Every time someone promising shows up, the walls still go up.</p>
          </li>
          <li>
            <span className="number">02.</span>
            <p>You want a partner who fits the life you actually live. Not someone to complete you. Someone who can keep up.</p>
          </li>
          <li>
            <span className="number">03.</span>
            <p>You're tired of trying. Not because you don't want love. Because nothing you've tried actually sticks.</p>
          </li>
          <li>
            <span className="number">04.</span>
            <p>You're in a relationship that quietly slid from connected to coexisting. You want it back.</p>
          </li>
          <li>
            <span className="number">05.</span>
            <p>You know how to set a goal and reach it in every other part of your life. Love is the one place that doesn't work the same way.</p>
          </li>
        </ul>
      </section>

      {/* FREE STARTING POINT */}
      <section className="dna-section p2l-container" id="dna">
        <h2 className="p2l-h2">Start with your Relationship DNA.</h2>
        <p className="section-intro">Eight minutes. Personalized blueprint. Instant results.</p>

        <div className="dna-content">
          <p>The free Relationship DNA Assessment maps:</p>
          <ul className="dna-list">
            <li>Your attachment pattern in plain language</li>
            <li>Your primary love block</li>
            <li>Which phase of L.O.V.E. Engineering you start in</li>
            <li>The three shifts that change your pattern fastest</li>
          </ul>
          <p className="emphasis">You keep the results whether you join anything else or not.</p>
        </div>

        <div className="ctas">
          <a href="#assessment" className="p2l-btn p2l-btn--primary p2l-btn--lg">
            Take the DNA Assessment
          </a>
        </div>
      </section>

      {/* THE METHOD */}
      <section className="method p2l-container" id="method">
        <h2 className="p2l-h2">L.O.V.E. Engineering. A system for people who think in systems.</h2>

        <div className="phases-grid">
          <div className="phase">
            <h3>Phase L. Learn and Leverage</h3>
            <p>See your pattern clearly for the first time. Stop guessing. Start understanding.</p>
          </div>
          <div className="phase">
            <h3>Phase O. Overcome and Optimize</h3>
            <p>Clear the blocks that show up when things get real. Pattern interrupts. Nervous system reset.</p>
          </div>
          <div className="phase">
            <h3>Phase V. Visualize and Validate</h3>
            <p>Design the partnership you actually want. With non-negotiables you can name.</p>
          </div>
          <div className="phase">
            <h3>Phase E. Engage and Evolve</h3>
            <p>Build it. Keep building it. Conflict. Repair. Intimacy. For years.</p>
          </div>
        </div>
      </section>

      {/* LMIQ TEASER */}
      <section className="lmiq-teaser p2l-container" id="lmiq">
        <h2 className="p2l-h2">Love Mastery IQ. Where love meets intelligence.</h2>

        <p className="teaser-lead">
          Most relationship coaching fails because it relies on willpower. Love Mastery IQ upgrades your system instead.
        </p>

        <p>
          Singles and couples learn together. Same wiring. Different chapters. Same results.
        </p>

        <p className="launch-note">
          Opening Summer 2026. Waitlist members get first access to Founding pricing: $47 per month locked for life.
        </p>

        <div className="ctas">
          <a href="#waitlist" className="p2l-btn p2l-btn--primary p2l-btn--lg">
            Join the LMIQ Waitlist
          </a>
        </div>
      </section>

      {/* FINAL CTA BAND */}
      <section className="final-cta p2l-container" id="final-cta">
        <h2 className="p2l-h2">The love life you want won't happen by accident.</h2>
        <p className="section-intro">
          Start with the free Relationship DNA Assessment. Then decide what comes next.
        </p>
        <div className="ctas">
          <a href="#assessment" className="p2l-btn p2l-btn--primary p2l-btn--lg">
            Take the DNA Assessment
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <nav className="footer-nav">
          <a href="#about">About Alison</a>
          <a href="#podcast">The Podcast</a>
          <a href="#waitlist">LMIQ Waitlist</a>
          <a href="#contact">Contact</a>
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
        </nav>
        <p className="copyright">
          © Path2Love Mastery 2026. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default HomePageV2;
