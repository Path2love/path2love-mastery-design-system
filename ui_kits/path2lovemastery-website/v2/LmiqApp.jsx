// Love Mastery IQ v2 — Editorial invitation page
const { useEffect, useState } = React;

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

function useScrolled(t = 40) {
  const [s, setS] = useState(false);
  useEffect(() => {
    const o = () => setS(window.scrollY > t);
    window.addEventListener('scroll', o, { passive: true });
    o();
    return () => window.removeEventListener('scroll', o);
  }, [t]);
  return s;
}

/* ---------- Header ---------- */
function Header() {
  const scrolled = useScrolled(40);
  return (
    <header className={"v2-header" + (scrolled ? " v2-header--scrolled" : "")}>
      <nav className="v2-header__nav" aria-label="primary">
        <a href="index.html">Path2Love Mastery</a>
        <a href="#concept">The Concept</a>
        <a href="#phases">The Method</a>
      </nav>
      <a className="v2-header__brand" href="#top">
        Love Mastery <em>IQ</em>
      </a>
      <div className="v2-header__right">
        <a className="v2-header__cta" href="#waitlist">Join the Waitlist</a>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section className="v2-lmiq-hero" id="top" data-screen-label="01 Hero">
      {/* Mark */}
      <div className="v2-lmiq-mark" aria-hidden="true">
        <svg viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="160" cy="160" r="158" stroke="#B8945A" strokeOpacity="0.4"/>
          <circle cx="160" cy="160" r="120" stroke="#B8945A" strokeOpacity="0.3"/>
          <circle cx="160" cy="160" r="80" stroke="#B8945A" strokeOpacity="0.5"/>
          <text x="160" y="170" textAnchor="middle"
                fontFamily="Cormorant Garamond, serif" fontSize="64"
                fontStyle="italic" fontWeight="300" fill="#5C1A2C"
                letterSpacing="0.04em">IQ</text>
        </svg>
      </div>

      <div style={{position: 'relative', maxWidth: 1440, margin: '0 auto', width: '100%'}}>
        <div className="v2-hero__chapter" style={{position: 'static', margin: '0 0 48px'}}>
          <span className="v2-label v2-label--bare">— By private invitation</span>
          <span className="v2-chapter">Membership · Spring 2026</span>
        </div>

        <p className="v2-lmiq-hero__quiet v2-reveal">
          We have spent seven years asking the wrong question.
        </p>

        <h1 className="v2-lmiq-hero__title v2-reveal v2-reveal--delay-1">
          Love is a <em>discipline</em>,<br/>
          not a destination.
        </h1>

        <div className="v2-lmiq-hero__bottom">
          <p className="v2-lmiq-hero__copy v2-reveal v2-reveal--delay-2">
            Love Mastery IQ is a private, year-long membership for accomplished
            singles and couples ready to study the architecture of intimacy
            with the same seriousness they have brought to every other domain
            of their lives.
          </p>
          <div className="v2-hero__cta-row v2-reveal v2-reveal--delay-3" style={{justifyContent: 'flex-start'}}>
            <a className="v2-btn" href="#waitlist">Join the Waitlist</a>
            <a className="v2-link" href="#concept">Read the invitation</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Concept band (wine, full bleed) ---------- */
function Concept() {
  return (
    <section className="v2-concept" id="concept" data-screen-label="02 Concept">
      <div className="v2-concept__inner">
        <div className="v2-concept__lhs">
          <span className="v2-label v2-reveal">— Chapter One</span>
          <h2 className="v2-h2 v2-reveal v2-reveal--delay-1" style={{marginTop: 24}}>
            What if love was<br/>
            <em>studied</em>, the way<br/>
            we study every other<br/>
            ambition?
          </h2>
        </div>
        <div className="v2-concept__rhs">
          <p className="v2-reveal v2-reveal--delay-1">
            Most people inherit how they love. Then they spend a decade
            improvising over the inheritance, calling the noise chemistry.
          </p>
          <p className="v2-reveal v2-reveal--delay-2">
            LMIQ is the room you walk into when improvising stops being
            enough — when the patterns are louder than the partner, when the
            growth in every other domain has finally outpaced the growth in
            this one.
          </p>
          <p className="v2-reveal v2-reveal--delay-3">
            It is not a course. Not a coaching container. Not a community
            forum. It is a quiet, peer-curated, year-long study of how love
            is actually engineered — for people who already know how to do
            hard, beautiful work.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Same-room (singles + couples) ---------- */
function SameRoom() {
  return (
    <section data-screen-label="03 Same Room">
      <div className="v2-wrap" style={{padding: 'clamp(96px, 14vw, 200px) clamp(24px, 5vw, 80px) clamp(48px, 7vw, 96px)'}}>
        <div style={{maxWidth: 760, margin: '0 auto', textAlign: 'center'}}>
          <span className="v2-label v2-reveal" style={{justifyContent: 'center', display: 'inline-flex'}}>
            <span style={{display:'inline-block', width: 28, height: 1, background: 'var(--v2-gold)', marginRight: 14}}></span>
            The unconventional design
          </span>
          <h2 className="v2-h2 v2-reveal v2-reveal--delay-1" style={{marginTop: 24}}>
            Why singles and couples belong<br/>in the <em>same room</em>.
          </h2>
          <p className="v2-lead v2-reveal v2-reveal--delay-2" style={{margin: '24px auto 0', maxWidth: '54ch'}}>
            Most relationship work segregates the two. LMIQ does the opposite,
            on purpose. The wiring under a stalled fifth date and the wiring
            under a tender, tired marriage is the same wiring. Different
            chapter. Same architecture.
          </p>
        </div>
      </div>

      <div className="v2-sameroom">
        <div className="v2-sameroom__panel v2-sameroom__panel--singles v2-reveal">
          <span className="v2-sameroom__chapter">— Chapter, Singles</span>
          <h3 className="v2-h3">The avoidant <em>at the door</em>.</h3>
          <p className="v2-body" style={{maxWidth: '46ch'}}>
            Where intimacy might cost something, the inside quietly closes.
            The pattern is decades old, beautifully precise, and almost
            invisible from the outside.
          </p>
        </div>
        <div className="v2-sameroom__panel v2-sameroom__panel--couples v2-reveal v2-reveal--delay-1">
          <span className="v2-sameroom__chapter">— Chapter, Couples</span>
          <h3 className="v2-h3">The avoidant <em>at the dinner table</em>.</h3>
          <p className="v2-body" style={{maxWidth: '46ch'}}>
            The same pattern, ten years deeper, now married to a pursuer and
            wearing the costume of fatigue. Same wall. Different paint.
          </p>
        </div>
      </div>

      <div className="v2-wrap" style={{padding: 'clamp(64px, 9vw, 128px) clamp(24px, 5vw, 80px)'}}>
        <p className="v2-pull v2-reveal" style={{maxWidth: '24ch', margin: '0 auto', textAlign: 'center'}}>
          Two chapters of the same architecture deserve to be studied
          <em> together</em>.
        </p>
      </div>
    </section>
  );
}

/* ---------- Phases ---------- */
function Phases() {
  const phases = [
    { n: '01', l: 'L', t: <>Locate</>, sub: <>Where the <em>pattern lives</em>.</>, d: 'A private intake reading and the architecture map. Nothing prescribed for the first thirty days.' },
    { n: '02', l: 'O', t: <>Observe</>, sub: <>Without flinch, without <em>fixing</em>.</>, d: 'A practice of seeing the loop in motion — language, body, choice. Daily micro-prompts.' },
    { n: '03', l: 'V', t: <>Vocalise</>, sub: <>The unsaid, said <em>well</em>.</>, d: 'Live, small-room labs to rebuild relational vocabulary. Ten members per cohort.' },
    { n: '04', l: 'E', t: <>Engineer</>, sub: <>Build the way you love, <em>on purpose</em>.</>, d: 'Six private architecture sessions with a senior practitioner. The wall becomes a door.' },
  ];
  return (
    <section className="v2-phases" id="phases" data-screen-label="04 Phases">
      <div className="v2-phases__head">
        <div className="v2-reveal">
          <span className="v2-label">— Chapter Two</span>
          <h2 className="v2-h2" style={{marginTop: 24}}>
            The <em>year</em>, in four movements.
          </h2>
        </div>
        <p className="v2-lead v2-reveal v2-reveal--delay-1" style={{maxWidth: '54ch'}}>
          The L.O.V.E. Engineering method, paced over twelve months. Slow on
          purpose. The kind of slow that compounds.
        </p>
      </div>

      <div className="v2-phases__list">
        {phases.map((p) => (
          <article className="v2-phases__row v2-reveal" key={p.n}>
            <div>
              <div className="v2-phases__num">{p.n}</div>
              <div style={{fontFamily:'var(--v2-sans)', fontSize: 10, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'var(--v2-ink-mute)', marginTop: 4}}>Movement</div>
            </div>
            <div className="v2-phases__letter">{p.l}</div>
            <div>
              <div style={{fontFamily:'var(--v2-italic)', fontStyle:'italic', fontWeight: 300, fontSize: 13, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--v2-gold-mute)', marginBottom: 12}}>{p.t}</div>
              <h3 className="v2-phases__title">{p.sub}</h3>
              <p className="v2-phases__desc">{p.d}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- Atmospheric quote band ---------- */
function QuoteBand() {
  return (
    <section className="v2-section" style={{background: 'var(--v2-ivory-deep)', padding: 'clamp(120px, 18vw, 240px) clamp(24px, 5vw, 80px)'}} data-screen-label="05 Quote">
      <div className="v2-wrap" style={{padding: 0}}>
        <div style={{maxWidth: 920, margin: '0 auto', textAlign: 'center'}}>
          <span className="v2-italic" style={{fontFamily:'var(--v2-italic)', fontStyle:'italic', fontSize: 64, color: 'var(--v2-gold)', lineHeight: 1, display: 'block', marginBottom: 32, opacity: 0.6}}>&ldquo;</span>
          <p className="v2-pull v2-reveal" style={{margin: 0, fontSize: 'clamp(2.25rem, 5vw, 3.75rem)'}}>
            Most of what we call relationship trouble is, on closer look, a
            beautifully <em>engineered</em> protective system that has finally
            outlived its purpose.
          </p>
          <div className="v2-reveal v2-reveal--delay-1" style={{marginTop: 48, fontFamily:'var(--v2-sans)', fontSize: 11, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'var(--v2-ink-mute)'}}>
            Alison Armstrong · Founder
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Who it's for / Who it isn't ---------- */
function WhoFor() {
  return (
    <section className="v2-section" data-screen-label="06 Who">
      <div className="v2-wrap">
        <div style={{display: 'grid', gridTemplateColumns: '4fr 6fr', gap: 'clamp(40px, 6vw, 96px)', alignItems: 'start', marginBottom: 'clamp(64px, 9vw, 96px)'}} className="v2-who-head">
          <div className="v2-reveal">
            <span className="v2-label">— Chapter Three</span>
            <h2 className="v2-h2" style={{marginTop: 24}}>
              Quietly, who <em>this is for</em>.
            </h2>
          </div>
          <p className="v2-lead v2-reveal v2-reveal--delay-1" style={{maxWidth: '52ch'}}>
            LMIQ is intentionally small. Two cohorts a year, twenty members
            each, half singles and half couples. Read both columns slowly
            before deciding.
          </p>
        </div>

        <div style={{display:'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(48px, 6vw, 96px)'}}>
          <div className="v2-reveal">
            <div className="v2-chapter" style={{marginBottom: 24}}>For</div>
            <ul style={{listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 24}}>
              {[
                'Accomplished people whose growth in love has lagged growth elsewhere.',
                'Singles who can name their pattern but cannot interrupt it.',
                'Couples in the seventh, tenth, fifteenth year — past advice.',
                'People who prefer a method to a mantra.',
                'People who already understand that intimacy is a discipline.',
              ].map((t, i) => (
                <li key={i} style={{borderTop: '1px solid var(--v2-stone-line)', paddingTop: 24, fontFamily: 'var(--v2-serif)', fontWeight: 300, fontSize: '1.25rem', lineHeight: 1.4, color: 'var(--v2-wine-ink)'}}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="v2-reveal v2-reveal--delay-1">
            <div className="v2-chapter" style={{marginBottom: 24}}>Not for</div>
            <ul style={{listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 24}}>
              {[
                'People in active crisis (a different kind of help is needed first).',
                'People wanting a fast fix or a new framework to collect.',
                'People who need to be the smartest person in every room.',
                'People who would rather be right than be in.',
                'People who do not have nine quiet minutes a day for a year.',
              ].map((t, i) => (
                <li key={i} style={{borderTop: '1px solid var(--v2-stone-line)', paddingTop: 24, fontFamily: 'var(--v2-serif)', fontWeight: 300, fontSize: '1.25rem', lineHeight: 1.4, color: 'var(--v2-ink-mute)', fontStyle: 'italic'}}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Waitlist invitation ---------- */
function Invite() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section className="v2-invite" id="waitlist" data-screen-label="07 Waitlist">
      <div className="v2-invite__inner">
        <div className="v2-invite__deco v2-reveal" aria-hidden="true">&para;</div>
        <span className="v2-label v2-reveal v2-reveal--delay-1" style={{justifyContent: 'center', display: 'inline-flex'}}>
          <span style={{display:'inline-block', width: 28, height: 1, background: 'var(--v2-gold)', marginRight: 14}}></span>
          The invitation
          <span style={{display:'inline-block', width: 28, height: 1, background: 'var(--v2-gold)', marginLeft: 14}}></span>
        </span>
        <h2 className="v2-invite__title v2-reveal v2-reveal--delay-2">
          Take the <em>seat</em>.<br/>
          Read slowly.
        </h2>
        <p className="v2-invite__sub v2-reveal v2-reveal--delay-3">
          Two cohorts a year. Twenty members each. Waitlist applicants
          receive a private letter, the founding philosophy, and first access
          to apply when doors open.
        </p>

        {submitted ? (
          <div className="v2-reveal is-in" style={{padding: '48px 32px', border: '1px solid var(--v2-stone-line)', maxWidth: 460, margin: '0 auto'}}>
            <div className="v2-chapter" style={{marginBottom: 16}}>Received</div>
            <h3 className="v2-h3" style={{margin: 0}}>Thank you. Watch your inbox over the next week.</h3>
          </div>
        ) : (
          <form className="v2-form v2-reveal v2-reveal--delay-3" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
            <div className="v2-form__row">
              <div className="v2-form__field">
                <label htmlFor="fn">First name</label>
                <input type="text" id="fn" required />
              </div>
              <div className="v2-form__field">
                <label htmlFor="ln">Last name</label>
                <input type="text" id="ln" required />
              </div>
            </div>
            <div className="v2-form__field">
              <label htmlFor="em">Email</label>
              <input type="email" id="em" required />
            </div>
            <div className="v2-form__field">
              <label htmlFor="ch">Which chapter</label>
              <select id="ch" defaultValue="">
                <option value="" disabled>Choose one</option>
                <option value="single">I am a single</option>
                <option value="couple">We are a couple</option>
                <option value="curious">Quietly curious for now</option>
              </select>
            </div>
            <button type="submit" className="v2-btn v2-form__submit">Request the letter</button>
          </form>
        )}

        <p className="v2-invite__pledge v2-reveal v2-reveal--delay-3">
          We send slowly. No funnels, no automation theatre. Unsubscribe in one tap.
        </p>
      </div>
    </section>
  );
}

/* ---------- Quiet FAQ ---------- */
function Faq() {
  const items = [
    { q: <>Is this <em>therapy</em>?</>, a: 'No. LMIQ is an educational membership and a method of practice. It complements therapy and is not a substitute for clinical care.' },
    { q: <>How <em>long</em> is the year?</>, a: 'A full twelve months, paced in four three-month movements. Most members spend nine to fifteen quiet minutes per day with the materials.' },
    { q: <>What is the <em>investment</em>?</>, a: 'Two enrollment options will be shared with waitlist members in the founding letter. Applications are reviewed in cohort batches.' },
    { q: <>Can I join as a <em>single</em> if my partner won&apos;t?</>, a: 'Yes. Roughly half of every cohort joins as singles. The work is genuinely about your wiring, not anyone else&apos;s.' },
    { q: <>What if I&apos;m <em>quietly curious</em> but not ready?</>, a: 'Choose that on the form. We send a slower stream of letters and never ask you to decide before you are ready.' },
  ];
  return (
    <section className="v2-faq" data-screen-label="08 FAQ">
      <div className="v2-faq__head v2-reveal">
        <span className="v2-label" style={{justifyContent:'center', display:'inline-flex'}}>
          <span style={{display:'inline-block', width: 28, height: 1, background: 'var(--v2-gold)', marginRight: 14}}></span>
          Quiet questions
        </span>
        <h2 className="v2-h2" style={{marginTop: 24}}>
          Slowly answered.
        </h2>
      </div>
      {items.map((it, i) => (
        <article className="v2-faq__item v2-reveal" key={i}>
          <h3 className="v2-faq__q">{it.q}</h3>
          <p className="v2-faq__a">{it.a}</p>
        </article>
      ))}
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="v2-footer">
      <div className="v2-footer__top">
        <div>
          <div className="v2-footer__brand">Love Mastery <em>IQ</em></div>
          <p style={{fontSize: 14, lineHeight: 1.7, fontWeight: 300, maxWidth: '32ch', margin: 0}}>
            A private membership ecosystem from Path2Love Mastery.
            Twenty members per cohort, twice a year.
          </p>
        </div>
        <div className="v2-footer__col">
          <div className="v2-footer__col-title">Read</div>
          <ul>
            <li><a href="#concept">The Concept</a></li>
            <li><a href="#phases">The Method</a></li>
            <li><a href="index.html">Path2Love Mastery</a></li>
          </ul>
        </div>
        <div className="v2-footer__col">
          <div className="v2-footer__col-title">Begin</div>
          <ul>
            <li><a href="#waitlist">Join the Waitlist</a></li>
            <li><a href="index.html#dna">Take the DNA</a></li>
          </ul>
        </div>
        <div className="v2-footer__col">
          <div className="v2-footer__col-title">Contact</div>
          <ul>
            <li><a href="#">studio@path2love.com</a></li>
            <li><a href="#">Press &amp; Speaking</a></li>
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

function App() {
  useReveal();
  return (
    <div className="v2">
      <Header />
      <Hero />
      <Concept />
      <SameRoom />
      <Phases />
      <QuoteBand />
      <WhoFor />
      <Invite />
      <Faq />
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
