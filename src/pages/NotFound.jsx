import { Link } from "react-router-dom";
import heroImg from "../assets/hero.png";
import PageHeader from "../components/PageHeader";

export default function NotFound() {
  return (
    <div className="container not-found">
      <img src={heroImg} alt="" width="360" height="264" />
      <PageHeader title="Página não encontrada">
        O endereço pode ter mudado ou sido digitado errado.
      </PageHeader>
      <Link to="/" className="btn btn--primary">
        Voltar ao início
      </Link>
    </div>
  );
}
