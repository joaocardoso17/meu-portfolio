<div align="center">

# J.O.A.O. — Portfólio de João Cardoso

Portfólio pessoal para apresentar minha trajetória em desenvolvimento, projetos e formas de contato.

[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

## Sobre o projeto

Uma experiência responsiva inspirada em interfaces de jogos e sistemas futuristas. A aplicação é organizada em páginas com navegação compartilhada, tema claro/escuro e informações sobre meu perfil e projetos.

### Páginas

| Caminho | Conteúdo |
| --- | --- |
| `/` | Apresentação, habilidades, certificações e projetos em destaque |
| `/sobre` | Perfil e trajetória |
| `/projetos` | Projetos com links para demonstrações e código-fonte |
| `/contato` | Formas de contato e redes profissionais |

### Funcionalidades

- Navegação entre páginas com React Router.
- Cabeçalho e rodapé compartilhados entre as rotas.
- Alternância entre tema claro e escuro, com preferência salva no `localStorage`.
- Componentes reutilizáveis de botão e card.
- Serviço `fetchJson<T>` disponível para requisições HTTP com tratamento de erros.
- Layout responsivo, atalho de acessibilidade para o conteúdo e suporte a movimento reduzido.

## Capturas de tela

### Desktop

![Portfólio exibido em uma tela desktop](./docs/screenshots/desktop.png)

### Mobile

![Portfólio exibido em uma tela mobile](./docs/screenshots/mobile.png)

## Tecnologias

- **React 19** e **TypeScript**
- **Vite 8** para desenvolvimento e build
- **React Router** para navegação
- **Tailwind CSS 4** e CSS para estilos responsivos
- **Context API** para o gerenciamento global do tema

## Organização do código

```text
src/
├── assets/       # Imagens do perfil e prévias dos projetos
├── components/   # Layout e componentes reutilizáveis
├── contexts/     # Estado global do tema
├── hooks/        # Hooks de acesso ao contexto
├── pages/        # Páginas Início, Sobre, Projetos e Contato
├── services/     # Funções de acesso a dados
├── App.tsx       # Rotas da aplicação
└── main.tsx      # Ponto de entrada
docs/
└── screenshots/  # Capturas desktop e mobile usadas neste README
```

## Executar localmente

### Requisitos

- Node.js **22.12 ou superior**
- Corepack
- Git e Git LFS

### Instalação

```bash
git clone https://github.com/joaocardoso17/meu-portfolio.git
cd meu-portfolio

git lfs install
git lfs pull

corepack pnpm install
corepack pnpm dev
```

Abra o endereço informado pelo Vite — por padrão, [http://localhost:8443](http://localhost:8443).

### Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `corepack pnpm dev` | Inicia o servidor de desenvolvimento |
| `corepack pnpm build` | Gera a versão de produção em `dist/` |
| `corepack pnpm preview` | Serve localmente a versão gerada |
| `corepack pnpm format` | Formata os arquivos com Oxfmt |

Para conferir a build de produção:

```bash
corepack pnpm build
corepack pnpm preview
```

## Projetos e demonstrações

| Projeto | Demonstração | Código-fonte |
| --- | --- | --- |
| **Conhecebol** | [Abrir demonstração](https://conhecebol.vercel.app/) | [GitHub](https://github.com/joaocardoso17/imersao-alura) |
| **Devlinks** | [Abrir demonstração](https://joaocardoso17.github.io/DevLinks/) | [GitHub](https://github.com/joaocardoso17/DevLinks) |

> **Deploy deste portfólio:** ainda não publicado. Os links acima levam às demonstrações dos projetos apresentados no portfólio.

## Autor

**João Cardoso**

- [GitHub](https://github.com/joaocardoso17)
- [LinkedIn](https://www.linkedin.com/in/joaocardoso-dev)
- [E-mail](mailto:joaocardev@gmail.com)
