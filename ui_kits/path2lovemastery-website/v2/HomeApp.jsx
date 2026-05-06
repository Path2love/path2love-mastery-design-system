// Path2Love Mastery v2 — Editorial home (Dhun-inspired)
// Single-file React render. Composed sections, slow choreography.

const { useEffect, useRef, useState } = React;

/* ---------- Reveal hook (intersection-driven) ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.v2-reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);
  return scrolled;
}

/* ---------- Header ---------- */
function Header() {
  const scrolled = useScrolled(40);
  return (
    <header className={"v2-header" + (scrolled ? " v2-header--scrolled" : "")}>
      <nav className="v2-header__nav" aria-label="primary">
        <a href="#about">About</a>
        <a href="#method">Method</a>
        <a href="#offerings">Offerings</a>
        <a href="lmiq.html">Love Mastery IQ</a>
      </nav>
      <a className="v2-header__brand" href="#top">
        Path2Love <em>Mastery</em>
      </a>
      <div className="v2-header__right">
        <a className="v2-header__cta" href="#dna">Take the Assessment</a>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section className="v2-hero" id="top" data-screen-label="01 Hero">
      <div className="v2-hero__arc" aria-hidden="true"></div>
      <div className="v2-hero__chapter">
        <span className="v2-label v2-label--bare">— Chapter One</span>
        <span className="v2-chapter">Relationship Intelligence</span>
      </div>

      <div className="v2-hero__grid">
        <h1 className="v2-hero__title v2-reveal">
          The Wall<br/>
          You Keep<br/>
          <em>Hitting</em>
        </h1>

        <div className="v2-hero__meta">
          <p className="v2-hero__copy v2-reveal v2-reveal--delay-1">
            For accomplished singles and couples who are tired of doing the
            same emotional work in different relationships. A diagnostic,
            editorial approach to the patterns that keep love just out of
            reach.
          </p>
          <div className="v2-hero__cta-row v2-reveal v2-reveal--delay-2">
            <a className="v2-btn" href="#dna">Begin the Assessment</a>
            <a className="v2-link" href="#about">A letter from Alison</a>
          </div>
        </div>
      </div>

      <div className="v2-hero__scroll" aria-hidden="true">Scroll</div>
    </section>
  );
}

/* ---------- Letter ---------- */
function Letter() {
  return (
    <section className="v2-section" id="about" data-screen-label="02 Letter">
      <div className="v2-wrap">
        <div className="v2-letter">
          <aside className="v2-letter__portrait v2-reveal">
            <div className="v2-letter__portrait-frame">
              <img src="../../../assets/alison-professional.jpg" alt="Alison Armstrong" />
            </div>
            <div className="v2-letter__caption">
              <span>Alison · Founder</span>
              <span>Est. 2019</span>
            </div>
          </aside>
          <div className="v2-letter__body v2-reveal v2-reveal--delay-1">
            <span className="v2-label" style={{marginBottom: 32, display: 'inline-flex'}}>
              A letter from the founder
            </span>
            <p>
              I built Path2Love Mastery because the relationship advice I kept
              encountering felt either clinical or cosmetic. Neither met the
              accomplished, emotionally literate people I worked with where
              they actually were.
            </p>
            <p>
              You already know yourself. You&apos;ve done the books, the therapy,
              the long walks. And still, somewhere in the architecture of how
              you do love, the same wall keeps appearing. Different partner.
              Different city. Same ceiling.
            </p>
            <p>
              The work here is diagnostic before it is prescriptive. We name
              the pattern. We trace its origin. And we re-engineer the way
              you meet love, so the wall stops being your inheritance.
            </p>
            <div className="v2-letter__signature">Alison</div>
            <div className="v2-letter__role">Founder &amp; Lead Practitioner</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Signals (If you've been here) ---------- */
function Signals() {
  const items = [
    {
      n: '01',
      text: <>You&apos;ve done the inner work and still <em>collide</em> with the same dynamic.</>,
      ch: 'The Repeat'
    },
    {
      n: '02',
      text: <>You can name your patterns but cannot seem to <em>interrupt</em> them.</>,
      ch: 'The Loop'
    },
    {
      n: '03',
      text: <>You feel emotionally fluent in every room except the one with <em>your partner</em>.</>,
      ch: 'The Asymmetry'
    },
    {
      n: '04',
      text: <>You suspect intimacy is the next frontier of your <em>growth</em>.</>,
      ch: 'The Frontier'
    },
    {
      n: '05',
      text: <>You want a method, not a <em>mantra</em>.</>,
      ch: 'The Threshold'
    },
  ];
  return (
    <section className="v2-section v2-signals" data-screen-label="03 Signals">
      <div className="v2-wrap">
        <div className="v2-signals__head">
          <div className="v2-reveal">
            <span className="v2-label">— Chapter Two</span>
            <h2 className="v2-h2" style={{marginTop: 24}}>
              If any of this <em>sounds familiar</em>.
            </h2>
          </div>
          <p className="v2-lead v2-reveal v2-reveal--delay-1" style={{maxWidth: '52ch'}}>
            Five quiet signals that the work ahead is not more self-improvement,
            but a different kind of clarity. Read slowly.
          </p>
        </div>
        <ol className="v2-signals__list">
          {items.map((it, i) => (
            <li className="v2-signals__item v2-reveal" key={it.n} style={{transitionDelay: `${i * 60}ms`}}>
              <span className="v2-signals__num">{it.n}</span>
              <span className="v2-signals__text">{it.text}</span>
              <span className="v2-signals__chapter">{it.ch}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- DNA Spotlight ---------- */
function DnaSpotlight() {
  return (
    <section className="v2-section v2-dna" id="dna" data-screen-label="04 DNA">
      <div className="v2-wrap v2-dna__inner">
        <div className="v2-dna__visual v2-reveal">
          <svg viewBox="0 0 480 480" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#B8945A" stopOpacity="0.9"/>
                <stop offset="100%" stopColor="#5C1A2C" stopOpacity="0.4"/>
              </linearGradient>
            </defs>
            <circle cx="240" cy="240" r="220" stroke="#B8945A" strokeOpacity="0.3" strokeWidth="1"/>
            <circle cx="240" cy="240" r="170" stroke="#B8945A" strokeOpacity="0.4" strokeWidth="1"/>
            <circle cx="240" cy="240" r="120" stroke="#B8945A" strokeOpacity="0.6" strokeWidth="1"/>
            <circle cx="240" cy="240" r="60" stroke="url(#g1)" strokeWidth="1.5"/>
            {/* DNA helix lines */}
            {Array.from({length: 24}).map((_, i) => {
              const a = (i / 24) * Math.PI * 2;
              const r1 = 70, r2 = 220;
              const x1 = 240 + Math.cos(a) * r1;
              const y1 = 240 + Math.sin(a) * r1;
              const x2 = 240 + Math.cos(a) * r2;
              const y2 = 240 + Math.sin(a) * r2;
              return (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                      stroke="#B8945A" strokeOpacity={0.15 + (i % 3) * 0.1} strokeWidth="0.75"/>
              );
            })}
            <text x="240" y="248" textAnchor="middle"
                  fontFamily="Cormorant Garamond, serif" fontSize="28"
                  fontStyle="italic" fontWeight="300" fill="#F6F1E8"
                  letterSpacing="0.04em">
              DNA
            </text>
          </svg>
        </div>
        <div className="v2-dna__copy">
          <span className="v2-label v2-reveal">— The Diagnostic</span>
          <h2 className="v2-h2 v2-reveal v2-reveal--delay-1" style={{marginTop: 24}}>
            Begin with your <em>Relationship DNA</em>.
          </h2>
          <p className="v2-reveal v2-reveal--delay-2">
            A 14-question diagnostic that maps how you give, receive, defend
            and disappear in love. Not a personality quiz. A blueprint of the
            loop you keep returning to.
          </p>
          <div className="v2-dna__stats v2-reveal v2-reveal--delay-2">
            <div>
              <div className="v2-dna__stat-num"><em>14</em></div>
              <div className="v2-dna__stat-label">Calibrated questions</div>
            </div>
            <div>
              <div className="v2-dna__stat-num"><em>4</em></div>
              <div className="v2-dna__stat-label">Pattern archetypes</div>
            </div>
            <div>
              <div className="v2-dna__stat-num"><em>9</em></div>
              <div className="v2-dna__stat-label">Minutes, unhurried</div>
            </div>
          </div>
          <a className="v2-btn v2-dna__btn v2-reveal v2-reveal--delay-3" href="#">
            Take the Assessment
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- L.O.V.E. Engineering ---------- */
function LoveEngineering() {
  const phases = [
    {
      n: '01', letter: 'L · Locate',
      title: <>Where the <em>pattern</em> actually lives.</>,
      body: 'We map the architecture of your relational habits — the inheritance, the imprint, the protective logic that once made sense and now repeats itself in love.'
    },
    {
      n: '02', letter: 'O · Observe',
      title: <>Without flinch. Without <em>fixing</em>.</>,
      body: 'A practice of seeing the loop in motion — in your nervous system, your language, the moments you contract or perform. Clarity precedes change.'
    },
    {
      n: '03', letter: 'V · Vocalise',
      title: <>The unsaid, said <em>well</em>.</>,
      body: 'Language is the technology of intimacy. We rebuild your relational vocabulary so you can name need, set frame, and stay in the room when it matters.'
    },
    {
      n: '04', letter: 'E · Engineer',
      title: <>Build the <em>way you love</em>, on purpose.</>,
      body: 'A new structural design for how you choose, meet, and stay. Not affirmations — architecture. The wall stops being your inheritance.'
    },
  ];
  return (
    <section className="v2-section v2-love" id="method" data-screen-label="05 Method">
      <div className="v2-wrap">
        <div className="v2-love__intro">
          <div className="v2-reveal">
            <span className="v2-label">— Chapter Three</span>
            <h2 className="v2-h2" style={{marginTop: 24}}>
              The L.O.V.E. <em>Engineering</em> method.
            </h2>
          </div>
          <p className="v2-lead v2-reveal v2-reveal--delay-1" style={{maxWidth: '54ch'}}>
            A four-phase, proprietary process developed over seven years of
            private practice. It moves slowly on purpose — the kind of slow
            that compounds.
          </p>
        </div>

        <div className="v2-love__phases">
          {phases.map((p, i) => (
            <article className="v2-love__phase v2-reveal" key={p.n}>
              <div className="v2-love__phase-num">
                {p.n.split('').map((c, j) => j === 0 ? <span key={j}>{c}</span> : <em key={j}>{c}</em>)}
              </div>
              <div className="v2-love__phase-body">
                <div className="v2-love__phase-letter">{p.letter}</div>
                <h3 className="v2-love__phase-title">{p.title}</h3>
                <p>{p.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- LMIQ Teaser ---------- */
function LmiqTeaser() {
  return (
    <section className="v2-section v2-lmiq-teaser" data-screen-label="06 LMIQ">
      <div className="v2-wrap">
        <div className="v2-lmiq-teaser__inner">
          <span className="v2-label v2-label--center v2-reveal" style={{justifyContent: 'center', display: 'inline-flex'}}>
            <span style={{display:'inline-block', width: 28, height: 1, background: 'var(--v2-gold)', marginRight: 14}}></span>
            An emerging chapter
            <span style={{display:'inline-block', width: 28, height: 1, background: 'var(--v2-gold)', marginLeft: 14}}></span>
          </span>
          <h2 className="v2-lmiq-teaser__title v2-reveal v2-reveal--delay-1">
            Love Mastery <em>IQ</em>
          </h2>
          <p className="v2-pull v2-reveal v2-reveal--delay-2" style={{maxWidth: '20ch', margin: '0 auto'}}>
            A private membership for the next chapter of how we do love.
          </p>
          <p className="v2-lmiq-teaser__why v2-reveal v2-reveal--delay-2">
            Singles and couples belong in the same room because they are doing
            the same underlying work — at different chapters of it. The
            avoidant in a marriage and the avoidant in dating are the same
            architecture under different roofs. LMIQ is the ecosystem where
            both can finally study the wiring together, in private.
          </p>
          <div className="v2-lmiq-teaser__cta-row v2-reveal v2-reveal--delay-3">
            <a className="v2-btn" href="lmiq.html">Read the invitation</a>
            <a className="v2-link" href="lmiq.html#waitlist">Join the waitlist</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Store / Offerings ---------- */
function Store() {
  return (
    <section className="v2-section" id="offerings" data-screen-label="07 Store">
      <div className="v2-wrap">
        <div className="v2-store__head">
          <div className="v2-reveal">
            <span className="v2-label">— Chapter Four</span>
            <h2 className="v2-h2" style={{marginTop: 24}}>
              Ways in.
            </h2>
          </div>
          <p className="v2-lead v2-reveal v2-reveal--delay-1" style={{maxWidth: '54ch'}}>
            Each offering is a different room in the same house. Begin where
            the door feels heaviest — that&apos;s usually where the work waits.
          </p>
        </div>

        <div className="v2-store__rail">
          <a className="v2-store__item v2-store__item--lg v2-reveal" href="#">
            <div className="v2-store__visual v2-store__visual--wine">
              <span className="v2-store__visual-mark">DNA</span>
            </div>
            <div className="v2-store__meta"><span>Diagnostic</span><span>Free · 9 min</span></div>
            <h3 className="v2-store__title">The Relationship <em>DNA Assessment</em></h3>
            <p className="v2-store__desc">A 14-question diagnostic that maps your pattern architecture and returns a 12-page, written reading.</p>
          </a>

          <a className="v2-store__item v2-store__item--md v2-reveal v2-reveal--delay-1" href="#">
            <div className="v2-store__visual v2-store__visual--mineral">
              <span className="v2-store__visual-mark">Kit</span>
            </div>
            <div className="v2-store__meta"><span>Self-paced</span><span>$249</span></div>
            <h3 className="v2-store__title">The Pattern <em>Recognition</em> Kit</h3>
            <p className="v2-store__desc">Five short modules + a relational vocabulary primer for re-reading your own loop in real time.</p>
          </a>

          <a className="v2-store__item v2-store__item--med v2-reveal" href="#">
            <div className="v2-store__visual v2-store__visual--ivory">
              <span className="v2-store__visual-mark">Vol. I</span>
            </div>
            <div className="v2-store__meta"><span>Bundle</span><span>$649</span></div>
            <h3 className="v2-store__title">The <em>Foundation</em> Bundle</h3>
            <p className="v2-store__desc">Assessment + Kit + a 60-minute orientation reading. Most-recommended starting structure for first-time clients.</p>
          </a>

          <a className="v2-store__item v2-store__item--sm v2-reveal v2-reveal--delay-1" href="lmiq.html">
            <div className="v2-store__visual v2-store__visual--wine">
              <span className="v2-store__visual-mark">IQ</span>
            </div>
            <div className="v2-store__meta"><span>Membership</span><span>Waitlist</span></div>
            <h3 className="v2-store__title">Love Mastery <em>IQ</em></h3>
            <p className="v2-store__desc">A private ecosystem for singles and couples doing the same wiring work.</p>
          </a>

          <a className="v2-store__item v2-store__item--lg v2-reveal" href="#">
            <div className="v2-store__visual v2-store__visual--mineral">
              <span className="v2-store__visual-mark">VIP</span>
            </div>
            <div className="v2-store__meta"><span>Private · By application</span><span>£12k +</span></div>
            <h3 className="v2-store__title">Private <em>Practice</em> with Alison</h3>
            <p className="v2-store__desc">A six-month engineering arc for singles or couples ready to rebuild the architecture from the inside.</p>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Dual: avoidant in dating vs in marriage ---------- */
function Dual() {
  return (
    <section data-screen-label="08 Dual">
      <div className="v2-wrap" style={{padding: 'clamp(80px, 11vw, 144px) clamp(24px, 5vw, 80px) clamp(24px, 4vw, 64px)'}}>
        <div style={{maxWidth: 720, margin: '0 auto', textAlign: 'center'}}>
          <span className="v2-label v2-reveal" style={{justifyContent: 'center', display: 'inline-flex'}}>
            <span style={{display:'inline-block', width: 28, height: 1, background: 'var(--v2-gold)', marginRight: 14}}></span>
            The same wiring
          </span>
          <h2 className="v2-h2 v2-reveal v2-reveal--delay-1" style={{marginTop: 24}}>
            Avoidance in <em>dating</em>. Avoidance in <em>marriage</em>.
          </h2>
          <p className="v2-lead v2-reveal v2-reveal--delay-2" style={{margin: '0 auto', maxWidth: '52ch'}}>
            Two different chapters. The same load-bearing wall. This is why
            singles and couples belong in the same room.
          </p>
        </div>
      </div>

      <div className="v2-dual">
        <div className="v2-dual__panel v2-dual__panel--singles v2-reveal">
          <span className="v2-chapter" style={{display:'block', marginBottom: 16}}>For Singles</span>
          <h3 className="v2-dual__title">When the third date <em>flattens</em>.</h3>
          <div className="v2-dual__body">
            <p>
              You can name what you want. You can describe your patterns. And
              still, somewhere around the moment intimacy might cost something,
              the inside of you quietly closes. The date stays polite. You
              leave wondering why nothing landed.
            </p>
            <p>
              The wall isn&apos;t cold. It&apos;s precise — old, accurate, and very
              well-engineered for a chapter you&apos;re no longer in.
            </p>
            <a className="v2-link" href="#dna">Begin with your DNA</a>
          </div>
        </div>
        <div className="v2-dual__panel v2-dual__panel--couples v2-reveal v2-reveal--delay-1">
          <span className="v2-chapter" style={{display:'block', marginBottom: 16}}>For Couples</span>
          <h3 className="v2-dual__title">When the seventh year <em>thins</em>.</h3>
          <div className="v2-dual__body">
            <p>
              You love each other. You also know exactly how this fight ends.
              The pursuer pursues, the avoidant withdraws, and the room
              between you slowly becomes architecture instead of relationship.
            </p>
            <p>
              The wiring under the marriage is the same wiring under the
              dating loop. We rebuild it where it lives, together.
            </p>
            <a className="v2-link" href="lmiq.html">Read about LMIQ</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Final CTA ---------- */
function FinalCta() {
  return (
    <section className="v2-section v2-final" data-screen-label="09 Final">
      <div className="v2-final__deco" aria-hidden="true">
        <svg viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="rg" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#B8945A" stopOpacity="0.4"/>
              <stop offset="100%" stopColor="#B8945A" stopOpacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="720" cy="300" r="280" fill="url(#rg)"/>
          <circle cx="720" cy="300" r="200" stroke="#B8945A" strokeOpacity="0.18" fill="none"/>
          <circle cx="720" cy="300" r="120" stroke="#B8945A" strokeOpacity="0.25" fill="none"/>
        </svg>
      </div>
      <div className="v2-wrap v2-final__inner">
        <span className="v2-label v2-reveal" style={{justifyContent: 'center', display: 'inline-flex'}}>
          <span style={{display:'inline-block', width: 28, height: 1, background: 'var(--v2-gold)', marginRight: 14}}></span>
          An invitation
        </span>
        <h2 className="v2-final__title v2-reveal v2-reveal--delay-1">
          The wall<br/>
          becomes a <em>door</em>.
        </h2>
        <p className="v2-final__sub v2-reveal v2-reveal--delay-2">
          Begin with the diagnostic. Read it slowly. The work that follows is
          designed to be unhurried, accurate, and entirely your own.
        </p>
        <a className="v2-btn v2-final__cta v2-reveal v2-reveal--delay-3" href="#dna">
          Take the Assessment
        </a>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="v2-footer">
      <div className="v2-footer__top">
        <div>
          <div className="v2-footer__brand">Path2Love <em>Mastery</em></div>
          <p style={{fontSize: 14, lineHeight: 1.7, fontWeight: 300, maxWidth: '32ch', margin: 0}}>
            Relationship intelligence for accomplished singles and couples.
            A private practice and editorial method.
          </p>
        </div>
        <div className="v2-footer__col">
          <div className="v2-footer__col-title">Practice</div>
          <ul>
            <li><a href="#about">About Alison</a></li>
            <li><a href="#method">The Method</a></li>
            <li><a href="#offerings">Offerings</a></li>
            <li><a href="lmiq.html">Love Mastery IQ</a></li>
          </ul>
        </div>
        <div className="v2-footer__col">
          <div className="v2-footer__col-title">Begin</div>
          <ul>
            <li><a href="#dna">Take the Assessment</a></li>
            <li><a href="#offerings">Pattern Kit</a></li>
            <li><a href="#offerings">Foundation Bundle</a></li>
            <li><a href="#offerings">Private Practice</a></li>
          </ul>
        </div>
        <div className="v2-footer__col">
          <div className="v2-footer__col-title">Stay</div>
          <ul>
            <li><a href="#">Field Notes</a></li>
            <li><a href="#">Letters from Alison</a></li>
            <li><a href="#">Press &amp; Speaking</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="v2-footer__bottom">
        <span>© 2026 Path2Love Mastery</span>
        <span>Privacy · Terms</span>
      </div>
    </footer>
  );
}

/* ---------- App ---------- */
function App() {
  useReveal();
  return (
    <div className="v2">
      <Header />
      <Hero />
      <Letter />
      <Signals />
      <DnaSpotlight />
      <LoveEngineering />
      <LmiqTeaser />
      <Store />
      <Dual />
      <FinalCta />
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
