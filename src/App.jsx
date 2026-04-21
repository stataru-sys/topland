function App() {
  useReveal();
  return (
    <>
      <CursorSpot />
      <Nav />
      <Hero />
      <Marquee />
      <Services />
      <Cases />
      <Process />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
