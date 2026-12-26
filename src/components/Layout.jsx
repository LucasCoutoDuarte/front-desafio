import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const demoMode = import.meta.env.MODE === "demo";

export default function Layout() {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      {demoMode && (
        <p className="demo-bar">
          Demonstração com dados fictícios. Ao recarregar a página, tudo volta ao início.
        </p>
      )}
      <Navbar />

      <main id="conteudo">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <p>
            <strong>Precisa conversar agora?</strong> O CVV atende de graça, 24 horas, pelo{" "}
            <a href="tel:188">188</a>. Em emergência médica, ligue para o SAMU:{" "}
            <a href="tel:192">192</a>.
          </p>
          <p>
            Feito por{" "}
            <a href="https://github.com/LucasCoutoDuarte" target="_blank" rel="noreferrer">
              Lucas Couto Duarte
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
