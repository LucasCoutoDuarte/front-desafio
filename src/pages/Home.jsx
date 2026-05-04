import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "../styles/home.css";

// ASSETS
import heroImg from "../assets/hero.png";
import supportImg from "../assets/support.svg";
import psychologistImg from "../assets/psychologist.svg";

const stats = [
  { value: "1.240+", label: "Atendimentos realizados" },
  { value: "380+", label: "Psicólogos voluntários" },
  { value: "95%", label: "Satisfação dos pacientes" },
];

const steps = [
  {
    title: "Cadastre-se",
    desc: "Crie sua conta em minutos. É rápido, gratuito e seguro.",
  },
  {
    title: "Encontre um psicólogo",
    desc: "Veja profissionais disponíveis por cidade e especialidade.",
  },
  {
    title: "Agende seu atendimento",
    desc: "Escolha online ou presencial e confirme rapidamente.",
  },
  {
    title: "Receba apoio",
    desc: "Converse com um profissional e cuide da sua saúde emocional.",
  },
];

export default function Home() {
  const heroRef = useRef(null);

  useEffect(() => {
    heroRef.current?.classList.add("hero--visible");
  }, []);

  return (
    <div className="home">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="navbar__brand">
          <span className="navbar__dot" />
          <span className="navbar__logo">ApoioBem</span>
        </div>

        <ul className="navbar__links">
          <li><a href="#como-funciona">Como funciona</a></li>
          <li><a href="#para-psicologos">Para psicólogos</a></li>
        </ul>

        <div className="navbar__actions">
          <Link to="/login" className="btn btn--ghost">Entrar</Link>
          <Link to="/register" className="btn btn--primary">Cadastrar</Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className="hero__content">
          <span className="hero__badge">Apoio psicológico gratuito</span>

          <h1 className="hero__title">
            Suporte emocional para <br />
            <em>quem mais precisa</em>
          </h1>

          <p className="hero__subtitle">
            Conectamos vítimas de desastres ambientais a psicólogos voluntários.
          </p>

          <div className="hero__cta">
            <Link to="/register" className="btn btn--primary">Preciso de ajuda</Link>
            <Link to="/register" className="btn btn--outline">Sou psicólogo</Link>
          </div>
        </div>

        <div className="hero__visual">
          <img src={heroImg} alt="Apoio psicológico" className="hero__image" />
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        {stats.map((s) => (
          <div key={s.label} className="stats__item">
            <span className="stats__value">{s.value}</span>
            <span className="stats__label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* STEPS */}
      <section className="steps" id="como-funciona">
        <h2>Como funciona</h2>

        <div className="steps__grid">
          {steps.map((step, i) => (
            <div key={i} className="step-card">
              <img src={supportImg} className="step-card__img" />
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PSI SECTION */}
      <section className="psi-section" id="para-psicologos">
        <div>
          <img src={psychologistImg} className="psi-section__image" />
        </div>

        <div>
          <h2>Doe seu tempo, transforme vidas</h2>
          <p>Ajude pessoas em momentos difíceis com apoio psicológico.</p>

          <Link to="/register" className="btn btn--primary">
            Quero ser voluntário
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2025 ApoioBem</p>
      </footer>
    </div>
  );
}