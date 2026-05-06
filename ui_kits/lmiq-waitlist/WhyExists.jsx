function WhyExists() {
  const items = [
    "The shutdown.",
    "The overgiving.",
    "The spiral.",
    "The \u201CI'm fine\u201D that isn't fine.",
    "The quiet exit you justify as standards.",
  ];
  return (
    <section className="section why-exists">
      <div className="section__inner section__inner--narrow">
        <span className="p2l-eyebrow">Section 01 · Why this exists</span>
        <h2 className="p2l-h2">Knowing is not the same as living it. We work the gap.</h2>
        <p>You can know exactly why you shut down. You can trace it back to your childhood. You can name your attachment style. You can quote the books on it.</p>
        <p>And the next time the moment lands? Same shutdown. Same spiral. Same exit you justify as standards.</p>
        <p>That is not a willpower problem. That is a method gap. You get the insight on a Tuesday. Then you hit the real moment on Friday night.</p>
        <ul>
          {items.map((it) => <li key={it}>{it}</li>)}
        </ul>
        <p>Love Mastery IQ is built for the moment the pattern actually shows up. Not the hour you're talking about it in therapy. Not the chapter you're reading on the plane. The hour it's running the show.</p>
      </div>
    </section>
  );
}
window.WhyExists = WhyExists;
