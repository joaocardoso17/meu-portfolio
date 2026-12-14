import Card from "../components/Card";
import conhecebolPreview from "../assets/conhecebol-preview.webp";
import devlinksPreview from "../assets/devlinks-preview.webp";

const projects = [
  {
    title: "Conhecebol",
    description:
      "Buscador de jogadores que já vestiram a camisa da Seleção Brasileira, feito para fãs de futebol.",
    image: conhecebolPreview,
    alt: "Prévia do buscador de jogadores Conhecebol",
    tags: ["JavaScript", "HTML", "CSS", "IA Generativa"],
    code: "https://github.com/joaocardoso17/imersao-alura",
    demo: "https://conhecebol.vercel.app/",
  },
  {
    title: "Devlinks",
    description:
      "Agregador de links pessoal, responsivo e personalizável para centralizar a presença digital.",
    image: devlinksPreview,
    alt: "Prévia da página Devlinks",
    tags: ["JavaScript", "HTML", "CSS", "Figma"],
    code: "https://github.com/joaocardoso17/DevLinks",
    demo: "https://joaocardoso17.github.io/DevLinks/",
  },
];

function ProjectsPage() {
  return (
    <main className="route-page">
      <div className="route-heading">
        <p className="eyebrow">ARQUIVO DE MISSÕES / FASE 02</p>
        <h1>
          Projetos<span>.</span>
        </h1>
        <p>Desafios concluídos durante minha jornada de aprendizado.</p>
      </div>
      <div className="route-project-grid">
        {projects.map((project, index) => (
          <Card className="route-project-card" key={project.title}>
            <img
              src={project.image}
              alt={project.alt}
              width="960"
              height="540"
              loading="lazy"
              decoding="async"
            />
            <div className="route-project-copy">
              <p className="eyebrow">MISSÃO CONCLUÍDA / 0{index + 1}</p>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <div className="tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="route-project-links">
                <a href={project.code} target="_blank" rel="noreferrer">
                  VER CÓDIGO ↗
                </a>
                <a href={project.demo} target="_blank" rel="noreferrer">
                  ABRIR DEMO ↗
                </a>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </main>
  );
}

export default ProjectsPage;
