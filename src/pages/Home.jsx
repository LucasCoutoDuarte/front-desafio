import { Link } from "react-router-dom";
import psychologistImg from "../assets/psychologist.svg";
import supportImg from "../assets/support.svg";
import { useAuth } from "../context/useAuth";
import "../styles/home.css";

const steps = [
  {
    title: "Conte o que aconteceu",
    desc: "Crie sua conta e escreva um pedido de ajuda, com a urgência que você sente.",
  },
  {
    title: "Um psicólogo assume",
    desc: "Os casos mais urgentes são vistos primeiro. Se preferir, escolha você o profissional.",
  },
  {
    title: "Marquem um horário",
    desc: "A consulta dura 60 minutos e pode ser online ou presencial.",
  },
  {
    title: "Receba apoio",
    desc: "Converse no seu ritmo e acompanhe suas consultas em um só lugar.",
  },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="home">
      <title>ApoioBem | Apoio psicológico gratuito após desastres</title>

      <section className="hero">
        <div className="container hero__inner">
          <div>
            <h1>
              Depois do desastre, <em>alguém para conversar</em>
            </h1>
            <p className="hero__subtitle">
              O ApoioBem conecta pessoas afetadas por desastres ambientais a psicólogos
              voluntários. Gratuito, online ou presencial.
            </p>

            <div className="hero__cta">
              {user ? (
                <Link to="/dashboard" className="btn btn--primary">Ir para minha área</Link>
              ) : (
                <>
                  <Link to="/register" className="btn btn--primary">Preciso de apoio</Link>
                  <Link to="/register?perfil=psicologo" className="btn btn--outline">
                    Sou psicólogo(a)
                  </Link>
                </>
              )}
            </div>
          </div>

          <img
            src={supportImg}
            alt="Ilustração de uma paciente conversando com uma psicóloga"
            className="hero__image"
          />
        </div>
      </section>

      <section className="container steps">
        <h2>Como funciona</h2>

        {/* o fio embaraçado se desfaz ao longo dos passos */}
        <svg className="steps__thread" viewBox="0 0 1100 90" aria-hidden="true">
          <path
            pathLength="1"
            d="M20 45c30-60 90-30 60 10s-80 20-50-20 100 0 60 35-90-15-30-45 90 50 40 55-50-60 10-60 60 55 110 40 60-50 100-30 10 60-30 45 10-60 70-45 60 45 120 25 60-35 110-20 60 25 120 15 80-15 140-8 120 3 230 3"
          />
        </svg>

        <ol className="steps__list">
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {!user && (
        <section className="volunteer">
          <div className="container volunteer__inner">
            <img src={psychologistImg} alt="" className="volunteer__image" />
            <div>
              <h2>Você é psicólogo(a)? Doe uma hora</h2>
              <p>
                Cadastre seu CRP, passe pela conferência da equipe e atenda quando puder. Você
                escolhe quais casos assumir e pausa sua agenda quando precisar.
              </p>
              <Link to="/register?perfil=psicologo" className="btn btn--light">
                Quero ser voluntário(a)
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
