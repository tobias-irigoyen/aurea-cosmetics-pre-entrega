import { Link } from "react-router-dom";
import ItemListContainer from "@/components/ItemListContainer/ItemListContainer";
import './Home.scss';
import {ArrowRight} from "lucide-react";

function Home() {
  return (
    <>
      <h1 className="sr-only">Inicio</h1>
      <div className="main">
        <section className="hero-section">
            <span className="top-text">Cosmética de autor · Desde 2014</span>
            <h2 className="hero-title">
              <span>El ritual</span>
              <span>que tu piel</span>
              <span>merece</span>
            </h2>
            <p>Formulaciones de alta eficacia con ingredientes botánicos selectos. Ciencia y naturaleza en perfecta armonía.</p>
            <div className="button-group">
              <Link to="/productos" className="primary-button">Explorar colección <ArrowRight size={20} /></Link>
              <button className="secondary-button">Nuestra historia</button>
            </div>
          </section>
          <section>
            <span className="top-text">Ofertas</span>
            <h2>Productos en oferta</h2>
            <ItemListContainer onlyOffers max={4} />
            </section>
      </div>
    </>
  );
}

export default Home;
