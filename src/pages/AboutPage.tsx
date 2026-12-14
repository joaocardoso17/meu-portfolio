import { Link, useNavigate } from "react-router-dom";
import Card from "../components/Card";
import Button from "../components/Button";
import joaoProfile from "../assets/joao-cardoso-profile.webp";

function AboutPage() {
  const navigate = useNavigate();

  return (
    <main className="route-page">
      <div className="route-heading">
        <p className="eyebrow">IDENTIDADE DO DEV / FASE 01</p>
        <h1>
          Sobre mim<span>.</span>
        </h1>
        <p>Conheça quem está por trás do sistema e o que estou construindo.</p>
      </div>
      <div className="about-page-grid">
        <Card className="about-profile">
          <img
            src={joaoProfile}
            alt="João Cardoso"
            width="720"
            height="900"
            loading="lazy"
            decoding="async"
          />
          <div>
            <p className="eyebrow">DEV #0017</p>
            <h2>João Cardoso</h2>
            <p>Estudante de Análise e Desenvolvimento de Sistemas</p>
          </div>
        </Card>
        <div className="route-card-grid">
          <Card className="route-info-card">
            <span>01 / FORMAÇÃO</span>
            <h2>Universidade Ceuma</h2>
            <p>Análise e Desenvolvimento de Sistemas.</p>
          </Card>
          <Card className="route-info-card">
            <span>02 / FOCO ATUAL</span>
            <h2>Full Stack + IA</h2>
            <p>Construindo experiências que conectam interface, lógica e inteligência.</p>
          </Card>
          <Card className="route-info-card">
            <span>03 / OBJETIVO</span>
            <h2>Primeiro estágio</h2>
            <p>Aprender em equipe, colaborar e evoluir construindo software.</p>
          </Card>
        </div>
      </div>
      <Button type="button" onClick={() => navigate("/projetos")}>
        CONHEÇA MEUS PROJETOS →
      </Button>
      <Link className="route-inline-link" to="/contato">
        Entre em contato
      </Link>
    </main>
  );
}

export default AboutPage;
