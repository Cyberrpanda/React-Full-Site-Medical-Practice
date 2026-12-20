import Navbar from "./Navbar";
import Slider from "./Slider-com";
import Services from "./Services";
import Speciality from "./Specialityareas";
import Status from "./Status";
import Footer from "./footer";
import "./index.css";

export default function Home() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <Slider />
        <section id="services" aria-label="Services">
          <Services />
        </section>
        <section id="speciality" aria-label="Speciality areas">
          <Speciality />
        </section>
        <section id="status" aria-label="Care status">
          <Status />
        </section>
      </main>
      <section id="footer" aria-label="Footer">
        <Footer />
      </section>
    </div>
  );
}