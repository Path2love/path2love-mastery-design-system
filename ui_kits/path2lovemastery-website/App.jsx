function App() {
  return (
    <React.Fragment>
      <SiteHeader />
      <Hero />
      <LetterFromAlison />
      <IfYouveBeenHere />
      <DnaAssessment />
      <LoveEngineering />
      <LmiqTeaser />
      <WhatYouCanBuy />
      <ForCouplesForSingles />
      <FinalCta />
      <SiteFooter />
    </React.Fragment>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
