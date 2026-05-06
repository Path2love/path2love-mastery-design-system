function SiteHeader() {
  const [open, setOpen] = React.useState(false);
  const links = [
    { href: "index.html", label: "Home" },
    { href: "about.html", label: "About" },
    { href: "work-with-me.html", label: "Work With Me" },
    { href: "blog/index.html", label: "Blog" },
    { href: "resources.html", label: "Resources" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="site-header" data-screen-label="Site header">
      <div className="site-header__inner">
        <a href="index.html" className="site-header__brand" aria-label="Path2Love Mastery home">
          <img src="../../assets/logo.png" alt="Path2Love Mastery" />
        </a>
        <button
          className="site-header__hamburger"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span></span><span></span><span></span>
        </button>
        <nav className={"site-nav" + (open ? " is-open" : "")} aria-label="Primary">
          {links.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#quiz" className="p2l-btn p2l-btn--primary p2l-btn--sm site-nav__cta" onClick={() => setOpen(false)}>
            Take the Quiz
          </a>
        </nav>
      </div>
    </header>
  );
}
window.SiteHeader = SiteHeader;
