function App() {
  return (
    <React.Fragment>
      <LmiqHeader />
      <main>
        <WaitlistHero />
        <WhyExists />
        <WhoFor />
        <WallHasName />
        <WhyTogether />
        <LovePhases />
        <AppsGrid />
        <Pricing />
        <Faq />
        <WaitlistForm />
      </main>
      <LmiqFooter />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
