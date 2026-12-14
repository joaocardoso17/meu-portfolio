import { useEffect, useRef, useState, type ReactNode } from "react";
import conhecebolPreview from "../assets/conhecebol-preview.webp";
import devlinksPreview from "../assets/devlinks-preview.webp";
import joaoProfile from "../assets/joao-cardoso-profile.webp";

type IconName =
  | "play"
  | "user"
  | "grid"
  | "spark"
  | "send"
  | "code"
  | "external"
  | "lock"
  | "check"
  | "github"
  | "linkedin"
  | "mail"
  | "link"
  | "arrow";

const phases = [
  { id: "inicio", label: "Início", icon: "play" as IconName },
  { id: "sobre", label: "Fase 01", icon: "user" as IconName },
  { id: "projetos", label: "Fase 02", icon: "grid" as IconName },
  { id: "skills", label: "Fase 03", icon: "spark" as IconName },
  { id: "contato", label: "Final", icon: "send" as IconName },
];

const skillNodes = [
  { name: "Python", level: 76, x: 18, y: 17, type: "core" },
  { name: "JavaScript", level: 72, x: 50, y: 8, type: "core" },
  { name: "HTML", level: 88, x: 81, y: 17, type: "core" },
  { name: "Git", level: 70, x: 12, y: 69, type: "core" },
  { name: "Figma", level: 78, x: 86, y: 69, type: "core" },
  { name: "CSS", level: 84, x: 50, y: 79, type: "core" },
  { name: "Backend", level: 46, x: 32, y: 45, type: "study" },
  { name: "IA", level: 51, x: 68, y: 45, type: "study" },
];

const certifications = [
  {
    id: "01",
    name: "Design de Experiência e Prototipação",
    platform: "Coursera",
    href: "https://www.coursera.org/account/accomplishments/badge/ULpx3h0WSiK6cd4dFooiYg",
  },
  {
    id: "02",
    name: "Machine Learning Dev",
    platform: "Brasil Open Badge",
    href: "https://www.brasilopenbadge.com.br/pages/badge/ce6b23908e212c332d5cbf671c8bddbf/in",
  },
];

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    play: <path d="m9 7 8 5-8 5V7Z" />,
    user: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M5 20c.6-4 3-6 7-6s6.4 2 7 6" />
      </>
    ),
    grid: (
      <>
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="14" y="4" width="6" height="6" rx="1" />
        <rect x="4" y="14" width="6" height="6" rx="1" />
        <rect x="14" y="14" width="6" height="6" rx="1" />
      </>
    ),
    spark: <path d="m12 3 1.4 5.6L19 10l-5.6 1.4L12 17l-1.4-5.6L5 10l5.6-1.4L12 3Z" />,
    send: (
      <>
        <path d="m4 4 17 8-17 8 3-8-3-8Z" />
        <path d="M7 12h14" />
      </>
    ),
    code: (
      <>
        <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
      </>
    ),
    external: (
      <>
        <path d="M14 5h5v5M11 13l8-8" />
        <path d="M18 13v6H5V6h6" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="10" width="14" height="10" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    github: (
      <path d="M12 2a10 10 0 0 0-3.2 19.5v-2.3c-2.6.6-3.2-1.1-3.2-1.1-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 0 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.8.8.1-.6.4-1.1.7-1.3-2.1-.2-4.3-1-4.3-4.6 0-1 .4-1.8 1-2.5-.1-.3-.4-1.3.1-2.5 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.2.2 2.2.1 2.5.7.7 1 1.5 1 2.5 0 3.6-2.2 4.4-4.3 4.6.4.3.7.9.7 1.7v3.2A10 10 0 0 0 12 2Z" />
    ),
    linkedin: (
      <>
        <rect x="4" y="9" width="4" height="11" />
        <path d="M6 4v.1M12 20v-7c0-2.2 4-3 4 0v7h4v-8c0-5-5.5-4.8-8-2.3V9H8v11" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    link: (
      <>
        <path d="m10 13 4-4M8 16l-1 1a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0M16 8l1-1a3 3 0 0 1 4 4l-4 4a3 3 0 0 1-4 0" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14M14 7l5 5-5 5" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function HudCorners() {
  return (
    <>
      <i className="corner tl" />
      <i className="corner tr" />
      <i className="corner bl" />
      <i className="corner br" />
    </>
  );
}

function HomePage() {
  const [started, setStarted] = useState(
    () =>
      typeof window !== "undefined" &&
      window.sessionStorage.getItem("joao-portfolio-started") === "true",
  );
  const [loading, setLoading] = useState(false);
  const [activePhase, setActivePhase] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState("JavaScript");
  const unlocked = useRef(new Set<number>([0]));
  const startTimer = useRef<number | null>(null);
  const toastTimer = useRef<number | null>(null);
  const bootRef = useRef<HTMLDivElement | null>(null);

  const start = () => {
    setLoading(true);
    if (startTimer.current) window.clearTimeout(startTimer.current);
    startTimer.current = window.setTimeout(() => {
      window.sessionStorage.setItem("joao-portfolio-started", "true");
      setStarted(true);
      setLoading(false);
    }, 1100);
  };

  useEffect(() => {
    return () => {
      if (startTimer.current) window.clearTimeout(startTimer.current);
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  useEffect(() => {
    if (started) return;
    const boot = bootRef.current;
    if (!boot) return;
    const focusable = () =>
      Array.from(
        boot.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ),
      );
    const firstFocusable = focusable()[0];
    firstFocusable?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (startTimer.current) window.clearTimeout(startTimer.current);
        window.sessionStorage.setItem("joao-portfolio-started", "true");
        setLoading(false);
        setStarted(true);
        return;
      }
      if (event.key !== "Tab") return;
      const elements = focusable();
      if (elements.length === 0) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    boot.addEventListener("keydown", onKeyDown);
    return () => boot.removeEventListener("keydown", onKeyDown);
  }, [started]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = started ? "" : "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let animationFrame: number | null = null;
    const updateScrollState = () => {
      let current = 0;
      phases.forEach((phase, i) => {
        const el = document.getElementById(phase.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.56) current = i;
      });
      setActivePhase(current);
      if (!unlocked.current.has(current)) {
        unlocked.current.add(current);
        setToast(
          current === 4
            ? "Perfil completo — 100% explorado"
            : `Conquista desbloqueada — ${phases[current].label}`,
        );
        if (toastTimer.current) window.clearTimeout(toastTimer.current);
        toastTimer.current = window.setTimeout(() => setToast(null), 3500);
      }
    };
    const onScroll = () => {
      if (animationFrame !== null) return;
      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = null;
        updateScrollState();
      });
    };
    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
    };
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const targets = document.querySelectorAll<HTMLElement>(
      ".hero-copy, .hero-visual, .phase-heading, .dev-card, .info-card, .mission-card, .skill-tree, .achievements, .complete-ring, .contact-section > h2, .contact-lead, .contact-link",
    );
    targets.forEach((target, index) => {
      target.classList.add("reveal-ready");
      target.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -45px" },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [started]);

  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const bootOverlay = !started ? (
    <div
      ref={bootRef}
      className="boot-screen"
      role="dialog"
      aria-modal="true"
      aria-labelledby="boot-title"
      aria-describedby="boot-description"
    >
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="boot-grid" aria-hidden="true" />
      <section className="boot-panel">
        <HudCorners />
        <div className="boot-mark" aria-hidden="true">
          <span>J</span>
          <i />
        </div>
        <p className="eyebrow">SISTEMA DE INTERFACE NEURAL • v.01</p>
        <h1 id="boot-title">
          Inicializando <span>J.O.A.O.</span>
        </h1>
        <p className="boot-copy" id="boot-description">
          Interface de evolução do dev João Cardoso
        </p>
        <div
          className={`loader ${loading ? "is-loading" : ""}`}
          role="progressbar"
          aria-label="Inicialização do sistema"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={loading ? 100 : 15}
        >
          <div className="loader-fill" />
        </div>
        <div className="boot-stats" aria-hidden="true">
          <span>
            NÚCLEO <b>ONLINE</b>
          </span>
          <span>
            MEMÓRIA <b>PRONTA</b>
          </span>
          <span>
            REDE <b>ESTÁVEL</b>
          </span>
        </div>
        <button className="primary-button" onClick={start} disabled={loading} autoFocus>
          <Icon name="play" size={17} /> {loading ? "CARREGANDO SISTEMA" : "PRESSIONE START"}
        </button>
      </section>
    </div>
  ) : null;

  const selected = skillNodes.find((skill) => skill.name === selectedSkill)!;

  return (
    <div className="app-shell">
      {bootOverlay}
      <div className="world-grid" aria-hidden="true" />
      <div className="particles" aria-hidden="true">
        {Array.from({ length: 16 }).map((_, i) => (
          <i key={i} style={{ "--i": i } as React.CSSProperties} />
        ))}
      </div>

      <nav className="phase-nav" aria-label="Navegação de fases">
        {phases.map((phase, index) => (
          <button
            key={phase.id}
            className={activePhase === index ? "active" : ""}
            onClick={() => goTo(phase.id)}
            aria-label={phase.label}
            aria-current={activePhase === index ? "page" : undefined}
          >
            <span>
              <Icon name={phase.icon} size={17} />
            </span>
            <em>{phase.label}</em>
          </button>
        ))}
        <i className="nav-line" />
      </nav>

      {toast && (
        <div className="achievement-toast" role="status" aria-live="polite">
          <span>
            <Icon name="spark" size={17} />
          </span>
          <p>
            <small>NOVA CONQUISTA</small>
            {toast}
          </p>
        </div>
      )}

      <main>
        <section id="inicio" className="hero section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <i /> PERFIL DE DEV IDENTIFICADO
            </p>
            <h1 id="hero-title">
              Olá, eu sou
              <br />
              <span>João Cardoso.</span>
            </h1>
            <p className="hero-role">
              Estudante de ADS <i /> Desenvolvedor em evolução
            </p>
            <p className="lead">
              Explorando o encontro entre <strong>código</strong>, <strong>design</strong> e{" "}
              <strong>inteligência artificial</strong> para construir experiências que funcionam de
              verdade.
            </p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => goTo("sobre")}>
                EXPLORAR PORTFÓLIO <Icon name="arrow" size={17} />
              </button>
              <a
                className="text-link"
                href="https://github.com/joaocardoso17"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="github" /> GITHUB
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <figure className="hero-portrait">
              <img
                src={joaoProfile}
                alt="João Cardoso, estudante e desenvolvedor"
                width="720"
                height="900"
                fetchPriority="high"
              />
              <div className="portrait-scan" aria-hidden="true" />
              <figcaption>
                <small>DEV / 0017</small>
                <strong>JOÃO CARDOSO</strong>
                <span>FULL STACK + IA</span>
              </figcaption>
              <HudCorners />
            </figure>
          </div>
          <div className="scroll-hint">
            <span>SCROLL PARA EXPLORAR</span>
            <i />
          </div>
        </section>

        <section id="sobre" className="section phase-section" aria-labelledby="sobre-title">
          <PhaseHeading
            number="01"
            titleId="sobre-title"
            kicker="IDENTIDADE DO DEV"
            title="Sobre mim"
            text="Conheça quem está por trás do sistema."
          />
          <div className="profile-grid">
            <article className="glass-card dev-card">
              <HudCorners />
              <div className="avatar">
                <img
                  src={joaoProfile}
                  alt="João Cardoso"
                  width="720"
                  height="900"
                  loading="lazy"
                  decoding="async"
                />
                <i />
              </div>
              <div className="dev-main">
                <p className="eyebrow">DEV #0017</p>
                <h3>João Cardoso</h3>
                <p>Estudante de Análise e Desenvolvimento de Sistemas</p>
                <div className="level">
                  <span>NÍVEL 03</span>
                  <div>
                    <i />
                  </div>
                  <b>720 XP</b>
                </div>
              </div>
              <div className="dev-status">
                <i /> DISPONÍVEL PARA ESTÁGIO
              </div>
            </article>
            <div className="stat-cards">
              <InfoCard
                label="FORMAÇÃO"
                title="Universidade Ceuma"
                text="Análise e Desenvolvimento de Sistemas"
                icon="01"
              />
              <InfoCard
                label="FOCO ATUAL"
                title="Full Stack + IA"
                text="Integração entre front-end, lógica e inteligência."
                icon="02"
              />
              <InfoCard
                label="OBJETIVO"
                title="Primeiro estágio"
                text="Aprender, colaborar e evoluir construindo software."
                icon="03"
              />
            </div>
          </div>
        </section>

        <section id="projetos" className="section phase-section" aria-labelledby="projetos-title">
          <PhaseHeading
            number="02"
            titleId="projetos-title"
            kicker="ARQUIVO DE MISSÕES"
            title="Projetos selecionados"
            text="Desafios concluídos durante a jornada de aprendizado."
          />
          <div className="missions-grid">
            <MissionCard
              index="01"
              title="Conhecebol"
              description="Buscador de jogadores que já vestiram a camisa da Seleção Brasileira. Uma experiência de descoberta feita para fãs de futebol."
              tags={["JavaScript", "HTML", "CSS", "IA Generativa"]}
              color="cyan"
              codeHref="https://github.com/joaocardoso17/imersao-alura"
              demoHref="https://conhecebol.vercel.app/"
              previewSrc={conhecebolPreview}
              previewAlt="Página inicial do Conhecebol com busca de jogadores e imagem de uma bola de futebol"
            />
            <MissionCard
              index="02"
              title="Devlinks"
              description="Agregador de links pessoal, responsivo e personalizável — um ponto central para toda a presença digital."
              tags={["JavaScript", "HTML", "CSS", "Figma"]}
              color="violet"
              codeHref="https://github.com/joaocardoso17/DevLinks"
              demoHref="https://joaocardoso17.github.io/DevLinks/"
              previewSrc={devlinksPreview}
              previewAlt="Página do Devlinks de João Cardoso com atalhos para GitHub, portfólio, LinkedIn e contato"
            />
            <article className="mission-card locked">
              <HudCorners />
              <div className="lock-orbit">
                <Icon name="lock" size={24} />
              </div>
              <p className="eyebrow">MISSÃO BLOQUEADA</p>
              <h3>Próxima missão</h3>
              <p>Um novo projeto está sendo preparado no laboratório.</p>
              <div className="developing">
                <i />
                <span>EM DESENVOLVIMENTO</span>
              </div>
            </article>
          </div>
        </section>

        <section id="skills" className="section phase-section" aria-labelledby="skills-title">
          <PhaseHeading
            number="03"
            titleId="skills-title"
            kicker="MAPA DE EVOLUÇÃO"
            title="Skills & conquistas"
            text="Tecnologias desbloqueadas e novos ramos em exploração."
          />
          <div className="skills-layout">
            <article className="glass-card skill-tree">
              <div className="card-title">
                <span>ÁRVORE DE HABILIDADES</span>
                <small>SELECIONE UM NÓ</small>
              </div>
              <div className="tree-canvas">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M50 50L18 17M50 50L50 8M50 50L81 17M50 50L12 69M50 50L50 79M50 50L86 69M50 50L32 45M50 50L68 45" />
                </svg>
                <div className="tree-center" aria-hidden="true">
                  <span>J</span>
                </div>
                {skillNodes.map((skill) => (
                  <button
                    key={skill.name}
                    onClick={() => setSelectedSkill(skill.name)}
                    className={`skill-node ${skill.type} ${selectedSkill === skill.name ? "selected" : ""}`}
                    style={{ left: `${skill.x}%`, top: `${skill.y}%` }}
                    aria-pressed={selectedSkill === skill.name}
                    aria-label={`${skill.name}: ${skill.level}%${skill.type === "study" ? ", em estudo" : ", desbloqueado"}`}
                  >
                    <span>{skill.name.slice(0, 2).toUpperCase()}</span>
                    <em>{skill.name}</em>
                  </button>
                ))}
              </div>
              <div className="skill-detail">
                <div>
                  <small>HABILIDADE SELECIONADA</small>
                  <strong>{selected.name}</strong>
                </div>
                <div
                  className="skill-progress"
                  role="progressbar"
                  aria-label={`Nível em ${selected.name}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={selected.level}
                >
                  <i style={{ width: `${selected.level}%` }} />
                </div>
                <b>
                  {selected.level}%{" "}
                  <small>{selected.type === "study" ? "EM ESTUDO" : "DESBLOQUEADO"}</small>
                </b>
              </div>
            </article>
            <article className="glass-card achievements">
              <div className="card-title">
                <span>CONQUISTAS</span>
                <small>{certifications.length} DESBLOQUEADAS</small>
              </div>
              <div className="medals">
                {certifications.map(({ id, name, platform, href }) => (
                  <a
                    className="medal"
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir certificado ${name} em ${platform}`}
                  >
                    <div className="medal-icon">
                      <Icon name="spark" size={18} />
                      <span>{id}</span>
                    </div>
                    <p>
                      <small>CERTIFICAÇÃO</small>
                      <strong>{name}</strong>
                      <em>{platform}</em>
                    </p>
                    <Icon name="external" size={16} />
                  </a>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section id="contato" className="section contact-section" aria-labelledby="contato-title">
          <div className="complete-ring">
            <div>
              <Icon name="check" size={24} />
              <b>100%</b>
              <small>PERFIL COMPLETO</small>
            </div>
          </div>
          <p className="eyebrow">FASE FINAL • CANAL DISPONÍVEL</p>
          <h2 id="contato-title">
            Vamos criar o<br />
            <span>próximo nível?</span>
          </h2>
          <p className="contact-lead">
            Estou aberto a oportunidades de estágio e pronto para transformar curiosidade em código
            que gera impacto.
          </p>
          <div className="availability">
            <i /> ABERTO A OPORTUNIDADES DE ESTÁGIO
          </div>
          <div className="contact-grid">
            <ContactLink
              icon="github"
              label="GITHUB"
              value="@joaocardoso17"
              href="https://github.com/joaocardoso17"
            />
            <ContactLink
              icon="linkedin"
              label="LINKEDIN"
              value="/joaocardoso-dev"
              href="https://www.linkedin.com/in/joaocardoso-dev"
            />
            <ContactLink
              icon="mail"
              label="E-MAIL"
              value="joaocardev@gmail.com"
              href="mailto:joaocardev@gmail.com?subject=Contato%20pelo%20portf%C3%B3lio"
            />
            <ContactLink
              icon="link"
              label="DEVLINKS"
              value="Acessar links"
              href="https://joaocardoso17.github.io/DevLinks/"
            />
          </div>
        </section>
      </main>
    </div>
  );
}

function PhaseHeading({
  number,
  titleId,
  kicker,
  title,
  text,
}: {
  number: string;
  titleId: string;
  kicker: string;
  title: string;
  text: string;
}) {
  return (
    <div className="phase-heading">
      <div className="phase-number">
        <span>{number}</span>
        <i />
      </div>
      <div>
        <p className="eyebrow">{kicker}</p>
        <h2 id={titleId}>
          {title}
          <i>.</i>
        </h2>
        <p>{text}</p>
      </div>
    </div>
  );
}

function InfoCard({
  label,
  title,
  text,
  icon,
}: {
  label: string;
  title: string;
  text: string;
  icon: string;
}) {
  return (
    <article className="glass-card info-card">
      <span>{icon}</span>
      <div>
        <small>{label}</small>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <Icon name="arrow" size={17} />
    </article>
  );
}

function MissionCard({
  index,
  title,
  description,
  tags,
  color,
  codeHref,
  previewSrc,
  previewAlt,
  demoHref,
}: {
  index: string;
  title: string;
  description: string;
  tags: string[];
  color: string;
  codeHref: string;
  previewSrc: string;
  previewAlt: string;
  demoHref: string;
}) {
  return (
    <article className={`mission-card ${color}`}>
      <div className="mission-visual">
        <img src={previewSrc} alt={previewAlt} loading="lazy" decoding="async" />
        <span>{index}</span>
      </div>
      <div className="mission-body">
        <div className="mission-status">
          <i />
          <span>MISSÃO CONCLUÍDA</span>
          <b>+250 XP</b>
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="tags">
          {tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="mission-actions">
          <a
            href={codeHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver código do projeto ${title} no GitHub`}
          >
            <Icon name="code" size={16} /> VER CÓDIGO
          </a>
          <a
            href={demoHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir demonstração do projeto ${title}`}
          >
            DEMO <Icon name="external" size={15} />
          </a>
        </div>
      </div>
    </article>
  );
}

function ContactLink({
  icon,
  label,
  value,
  href,
}: {
  icon: IconName;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <span>
        <Icon name={icon} size={20} />
      </span>
      <p>
        <small>{label}</small>
        <strong>{value}</strong>
      </p>
      {href ? <Icon name="arrow" size={18} /> : <Icon name="lock" size={15} />}
    </>
  );
  if (!href)
    return (
      <div className="contact-link unavailable" aria-disabled="true">
        {content}
      </div>
    );
  return (
    <a
      className="contact-link"
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {content}
    </a>
  );
}

export default HomePage;
