import Card from "../components/Card";

const contacts = [
  { label: "GITHUB", value: "@joaocardoso17", href: "https://github.com/joaocardoso17" },
  {
    label: "LINKEDIN",
    value: "/joaocardoso-dev",
    href: "https://www.linkedin.com/in/joaocardoso-dev",
  },
  {
    label: "E-MAIL",
    value: "joaocardev@gmail.com",
    href: "mailto:joaocardev@gmail.com?subject=Contato%20pelo%20portf%C3%B3lio",
  },
  { label: "DEVLINKS", value: "Acessar links", href: "https://joaocardoso17.github.io/DevLinks/" },
];

function ContactPage() {
  return (
    <main className="route-page contact-page">
      <div className="route-heading">
        <p className="eyebrow">FASE FINAL / CANAL DISPONÍVEL</p>
        <h1>
          Vamos criar o<br />
          <span>próximo nível?</span>
        </h1>
        <p>
          Estou aberto a oportunidades de estágio e pronto para transformar curiosidade em código
          que gera impacto.
        </p>
      </div>
      <div className="route-contact-grid">
        {contacts.map(({ label, value, href }) => (
          <Card className="route-contact-card" key={label}>
            <span>{label}</span>
            <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              {value} ↗
            </a>
          </Card>
        ))}
      </div>
    </main>
  );
}

export default ContactPage;
