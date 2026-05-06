function LmiqHeader() {
  return (
    <header className="lmiq-header">
      <div className="lmiq-header__inner">
        <a href="#" className="lmiq-header__brand">
          <img src="../../assets/brand-mark.png" alt="" />
          <div className="name">
            <small>Love Mastery</small>
            IQ
          </div>
        </a>
        <a href="#waitlist" className="p2l-btn p2l-btn--primary">Join the Waitlist</a>
      </div>
    </header>
  );
}
window.LmiqHeader = LmiqHeader;
