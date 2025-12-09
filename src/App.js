import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import ScrollToTopButton from "./components/ScrollToTopButton";

function App() {
  return (
    <div className="font-sans">
       <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <Testimonials />
      <CTASection />
      <Footer />
       <ScrollToTopButton />
    </div>
  );
}

export default App;
