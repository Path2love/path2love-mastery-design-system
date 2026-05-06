function Pricing() {
  return (
    <section className="section section--wine">
      <div className="section__inner">
        <span className="p2l-eyebrow">Section 07 · Pricing & tiers</span>
        <h2 className="p2l-h2">Founding pricing is capped. Launch pricing is grandfathered.</h2>
        <div className="pricing">
          <div className="tier tier--gold">
            <h3>Founding Member</h3>
            <p className="sub">First 100 only · price locked for life</p>
            <div className="price">$47<small> / month</small></div>
            <ul>
              <li>Full Relationship DNA Assessment + quarterly re-assessment</li>
              <li>All 12 flagship AI coaching apps</li>
              <li>Complete L.O.V.E. Engineering curriculum</li>
              <li>Full community: Commons, Ready for Love Circle, Partnership Lab, Practice Room</li>
              <li>Monthly Community Q&amp;A with Alison (60 min)</li>
              <li>Quarterly live workshop with Alison (90 min)</li>
              <li>Monthly Resident Coach workshop</li>
              <li className="bold">Quarterly 1:1 DNA debrief with Alison</li>
              <li className="bold">First access to Coach Mentor Studio</li>
              <li className="bold">Any future LMIQ feature added — for life</li>
              <li>Founding badge + private Founding channel</li>
              <li className="bold">Price locked forever. No retroactive increases.</li>
            </ul>
          </div>
          <div className="tier">
            <h3>Love Mastery</h3>
            <p className="sub">Launch rate — rising to $97/mo after launch window</p>
            <div className="price">$67<small> / month</small></div>
            <ul>
              <li>Full Relationship DNA Assessment + quarterly re-assessment</li>
              <li>All 12 flagship AI coaching apps</li>
              <li>Complete L.O.V.E. Engineering curriculum</li>
              <li>Full community access</li>
              <li>Monthly Community Q&amp;A with Alison (60 min)</li>
              <li>Quarterly live workshop with Alison (90 min)</li>
              <li>Monthly Resident Coach workshop</li>
              <li>Rate grandfathered at your join price</li>
            </ul>
          </div>
        </div>
        <p className="guarantee"><strong>14-day money-back guarantee on both tiers.</strong> If LMIQ isn't for you inside 14 days, email and get a full refund. No questions. Your Founding slot releases back into the pool for the next person.</p>
      </div>
    </section>
  );
}
window.Pricing = Pricing;
