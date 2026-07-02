import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Service from"./components/Service";
import Portfolio from"./components/Portfolio";
import Contact from"./components/Contact";
import Footer from"./components/Footer";



export default function Home() {
  return (
    <>
      <Navbar />

      <section id="home">
        <Hero />
      </section>

      <section id="services">
        <Service />
      </section>

      <section id="portfolio">
        <Portfolio />
      </section>

      <section id="contact">
        <Contact />
      </section>
      <Footer />
      </>
  );
}