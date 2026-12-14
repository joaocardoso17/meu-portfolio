import { NavLink, Outlet } from "react-router-dom";
import Button from "./Button";
import { useTheme } from "../hooks/useTheme";

const links = [
  { to: "/", label: "Início", end: true },
  { to: "/sobre", label: "Sobre" },
  { to: "/projetos", label: "Projetos" },
  { to: "/contato", label: "Contato" },
];

function Layout() {
  const { theme, toggleTheme } = useTheme();
  const themeLabel = theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro";

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo principal
      </a>
      <header className="site-header">
        <NavLink className="site-brand" to="/" aria-label="J.O.A.O. — página inicial">
          <span className="site-brand-mark">J</span>
          <span>
            J.O.A.O.
            <small>PORTFÓLIO / SISTEMA</small>
          </span>
        </NavLink>
        <nav className="site-nav" aria-label="Navegação principal">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <Button
          className="theme-toggle"
          variant="secondary"
          type="button"
          onClick={toggleTheme}
          aria-label={themeLabel}
          title={themeLabel}
        >
          <span aria-hidden="true">{theme === "dark" ? "☼" : "☾"}</span>
          <span className="theme-toggle-label">{theme === "dark" ? "Claro" : "Escuro"}</span>
        </Button>
      </header>
      <div id="conteudo" className="site-content" tabIndex={-1}>
        <Outlet />
      </div>
      <footer className="site-footer">
        <span>J.O.A.O. © {new Date().getFullYear()}</span>
        <span>PROJETADO & DESENVOLVIDO POR JOÃO CARDOSO</span>
        <a href="https://github.com/joaocardoso17" target="_blank" rel="noopener noreferrer">
          GITHUB ↗
        </a>
      </footer>
    </>
  );
}

export default Layout;
