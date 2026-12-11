import { useRef } from 'react';
import { Footer } from '../components/layout/Footer.jsx';
import { Header } from '../components/layout/Header.jsx';
import { ReadingProgress } from '../components/layout/ReadingProgress.jsx';
import { portraits } from '../data/portraits.js';
import { About } from '../sections/home/About.jsx';
import { Contact } from '../sections/home/Contact.jsx';
import { Education } from '../sections/home/Education.jsx';
import { EditorialPhoto } from '../sections/home/EditorialPhoto.jsx';
import { Hero } from '../sections/home/Hero.jsx';
import { JourneyMap } from '../sections/home/JourneyMap.jsx';
import { NotebookSummary } from '../sections/home/NotebookSummary.jsx';
import { Projects } from '../sections/home/Projects.jsx';

export function Home() {
  const main = useRef(null);

  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <ReadingProgress />
      <Header main={main} />
      <main id="contenido" ref={main}>
        <Hero />
        <section className="portfolio-projects wrap section" id="proyectos"><Projects /></section>
        <section className="about wrap section" id="sobre-mi"><About /></section>
        <section className="education wrap section" id="formacion"><Education /></section>
        <section className="notebook wrap" id="cuaderno"><NotebookSummary /></section>
        <JourneyMap />
        <section className="portfolio-photos wrap section" aria-labelledby="portfolio-photos-title">
          <h2 id="portfolio-photos-title" className="profile-section-title">Fuera de <em>la pantalla.</em></h2>
          <div className="portfolio-photo-grid">
            <figure className="editorial-photo"><EditorialPhoto photo={portraits.sanBlas} /></figure>
            <figure className="editorial-photo"><EditorialPhoto photo={portraits.city}>Cusco de noche.</EditorialPhoto></figure>
            <figure className="editorial-photo"><EditorialPhoto photo={portraits.street} /></figure>
          </div>
        </section>
        <section className="contact wrap section" id="contacto"><Contact /></section>
      </main>
      <Footer />
    </>
  );
}
