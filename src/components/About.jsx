import { CheckCircle } from 'lucide-react'
import Seam from './Seam'
import tallerImg from '../assets/taller.jpg'
import './About.css'

const reasons = [
  'Personal altamente capacitado y con experiencia en el área de mantenimiento diésel',
  'Equipo de diagnóstico de última generación',
  'Refacciones originales y de calidad',
  'Garantía en todos los servicios realizados',
  'Atención personalizada y sin intermediarios',
]

export default function About() {
  return (

    <section id="nosotros" className="about">

      {/* Main content */}
      <div className="container about__body">
        <div className="about__text">
          <span className="section-label">Quiénes somos</span>
          <h2 className="section-title">
            EXPERIENCIA<br /><span>Y CONFIANZA</span>
          </h2>

          <p className="about__paragraph">
            Mantenimiento Diésel de Córdoba es una empresa fundada con el
            objetivo de brindar servicios de alta calidad en el mantenimiento
            y reparación de motores a diésel en la región de Tehuacán Puebla y alrededores.
          </p>

          <p className="about__paragraph">
            Nuestro compromiso es garantizar
            el máximo rendimiento y durabilidad de tu transporte.
          </p>

          <ul className="about__reasons">
            {reasons.map((r, i) => (
              <li key={i} className="about__reason">
                <CheckCircle size={18} className="about__reason-icon" />
                {r}
              </li>
            ))}
          </ul>
        </div>

        <div className="about__visual">
          <div className="about__photo">
            <img
              src={tallerImg}
              alt="Fachada del taller Mantenimiento Diésel de Córdoba en Tehuacán, Puebla"
              className="about__img"
              width="1288"
              height="747"
              loading="lazy"
            />
            <div className="about__img-badge">
              <span className="about__img-badge-num">25 +</span>
              <span className="about__img-badge-txt">Años de<br />experiencia</span>
            </div>
          </div>
        </div>
      </div>

      <Seam toColor="var(--blue-600)" />
    </section>
  )
}
