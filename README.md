<div align="center">

# J.O.A.O. — Portfólio de João Cardoso

Portfólio pessoal para apresentar minha trajetória em desenvolvimento, projetos e formas de contato — agora organizado em páginas, com tema persistido entre visitas.

[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

## Visão geral

Uma experiência visual inspirada em interfaces de jogos e sistemas futuristas. A página inicial apresenta o perfil completo; as páginas **Sobre**, **Projetos** e **Contato** oferecem rotas próprias para cada área. O seletor de tema alterna entre claro e escuro e salva a escolha no `localStorage`.

## Pré-visualizações

### Desktop

![Captura de tela do portfólio em desktop](./docs/screenshots/desktop.png)

### Mobile

![Captura de tela do portfólio em mobile](./docs/screenshots/mobile.png)

## Funcionalidades

- Navegação entre Início, Sobre, Projetos e Contato com React Router.
- Layout compartilhado com cabeçalho, rodapé e conteúdo da rota.
- Tema claro/escuro aplicado ao app e persistido no navegador.
- Página inicial com perfil, habilidades, certificações e projetos.
- Páginas dedicadas com links para código-fonte e demonstrações.
- Componente de serviço `fetchJson<T>` pronto para requisições HTTP.
- Layout responsivo, link para saltar ao conteúdo e suporte a movimento reduzido.

## Tecnologias

- React 19 e TypeScript
- Vite 8
- React Router
- Tailwind CSS 4
- CSS responsivo e Context API

## Estrutura

```text
src/
├── assets/       # Imagens e prévias dos projetos
├── components/   # Layout, Button e Card reutilizáveis
├── contexts/     # Estado global do tema
├── hooks/        # Hooks de acesso ao contexto
├── pages/        # Início, Sobre, Projetos e Contato
├── services/     # Funções de acesso a dados
├── App.tsx       # Rotas da aplicação
└── main.tsx      # Ponto de entrada
```

## Executar localmente

Requisitos: Node.js 22 ou superior e Corepack habilitado.

As imagens do projeto são armazenadas com Git LFS. Depois de clonar, instale e baixe os arquivos LFS antes de iniciar:

```bash
git lfs install
git lfs pull
```

Em seguida, instale as dependências e inicie o servidor:

```bash
corepack pnpm install
corepack pnpm dev
```

Abra o endereço mostrado pelo Vite (por padrão, `http://localhost:8443`). Para validar a versão de produção:

```bash
corepack pnpm build
corepack pnpm preview
```

## Projetos publicados

- [Conhecebol — demonstração](https://conhecebol.vercel.app/) · [código-fonte](https://github.com/joaocardoso17/imersao-alura)
- [Devlinks — demonstração](https://joaocardoso17.github.io/DevLinks/) · [código-fonte](https://github.com/joaocardoso17/DevLinks)

> O deploy deste portfólio ainda não está publicado. O endereço planejado no GitHub Pages é `https://joaocardoso17.github.io/meu-portfolio/`; a publicação precisa ser habilitada no repositório.

## Autor

**João Cardoso** · [GitHub](https://github.com/joaocardoso17) · [LinkedIn](https://www.linkedin.com/in/joaocardoso-dev) · [E-mail](mailto:joaocardev@gmail.com)
