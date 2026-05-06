function SiteFooter() {
  return (
    <footer className="site-footer" id="contact" data-screen-label="Footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <img src="../../assets/logo.png" alt="Path2Love Mastery" />
          <p>The love life you want won't happen by accident.</p>
          <form className="site-footer__contact" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="footer-email" className="p2l-eyebrow">GET IN TOUCH</label>
            <div className="site-footer__contact-row">
              <input id="footer-email" type="email" placeholder="you@email.com" className="p2l-input" />
              <button type="submit" className="p2l-btn p2l-btn--primary p2l-btn--sm">Send</button>
            </div>
          </form>
        </div>
        <div>
          <h4>Site</h4>
          <ul>
            <li><a href="about.html">About Alison</a></li>
            <li><a href="work-with-me.html">Work With Me</a></li>
            <li><a href="blog/index.html">Blog</a></li>
            <li><a href="resources.html">Resources</a></li>
          </ul>
        </div>
        <div>
          <h4>Products</h4>
          <ul>
            <li><a href="#quiz">The Podcast</a></li>
            <li><a href="#quiz">LMIQ Waitlist</a></li>
            <li><a href="#quiz">Breakthrough Kit</a></li>
            <li><a href="#quiz">Sanctuary Bundle</a></li>
          </ul>
        </div>
        <div>
          <h4>Legal</h4>
          <ul>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#">Privacy</a></li>
            <li><a href="#">Terms</a></li>
          </ul>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© Path2Love Mastery 2026. All rights reserved.</span>
        <div className="site-footer__social">
          <a href="#" aria-label="Instagram">Instagram</a>
          <a href="#" aria-label="YouTube">YouTube</a>
          <a href="#" aria-label="LinkedIn">LinkedIn</a>
          <a href="#" aria-label="Email">Email</a>
        </div>
      </div>
    </footer>
  );
}
window.SiteFooter = SiteFooter;
