import { useEffect, useState } from "react";
import Spinner from "@/components/ui/Spinner/Spinner";
import Alert from "@/components/ui/Alert/Alert";
import { getTeam } from "@/services/team";
import "./About.scss";

const About = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getTeam()
      .then(setTeam)
      .catch((err) => {
        console.error("Error al obtener el equipo:", err);
        setError("No pudimos cargar el equipo. Intentá de nuevo en unos minutos.");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="about">
      <div className="about__intro">
        <span className="about__eyebrow">Nuestro equipo</span>
        <p>
          Somos un equipo chico, apasionado por la cosmética de autor. Cada fórmula
          pasa por nuestras manos antes de llegar a las tuyas.
        </p>
      </div>

      {loading && <Spinner text="Cargando equipo" />}
      {error && <Alert type="error">{error}</Alert>}
      {!loading && !error && team.length === 0 && (
        <p className="about__empty">Todavía no hay integrantes cargados.</p>
      )}

      {team.length > 0 && (
        <div className="team-grid">
          {team.map((member) => (
            <article key={member.id} className="team-card">
              <div className="team-card__image">
                <img src={member.picture} alt={member.name} />
              </div>
              <div className="team-card__info">
                <span className="team-card__role">{member.role}</span>
                <h2 className="team-card__name">{member.name}</h2>
                <a className="team-card__email" href={`mailto:${member.email}`}>{member.email}</a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default About;
