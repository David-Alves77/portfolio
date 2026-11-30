# Portfólio — David Alves

Portfólio profissional desenvolvido em React e Vite, com CSS Modules, navegação responsiva e componentes reutilizáveis. Apresenta projetos da formação Full Stack Python da EBAC, com foco em back-end.

## Execução local

Requisitos: Node.js 22 e npm.

```bash
git clone https://github.com/David-Alves77/portfolio.git
cd portfolio
npm install
npm run dev
```

Abra http://localhost:5173. Para gerar a versão de produção, execute `npm run build`; para visualizá-la, use `npm run preview`.

## Versão online

URL prevista do GitHub Pages: https://david-alves77.github.io/portfolio/

Para publicar, selecione Settings → Pages → Build and deployment → Source → GitHub Actions e execute o workflow Deploy portfolio na aba Actions. A URL ficará disponível após o deploy bem-sucedido.

## Projetos

- [Pokémon API](https://github.com/David-Alves77/pokemon-api): API REST, FastAPI, SQLAlchemy, PostgreSQL e Docker.
- [API de Tarefas](https://github.com/David-Alves77/fastapi-docker-poetry): FastAPI, Poetry, Docker e integração contínua.
- [Blog de Tecnologia](https://blog-tecnologia-qq5n.vercel.app): Next.js, React, TypeScript e Tailwind CSS.
- [Diário de Bordo PWA](https://david-alves77.github.io/diario-de-bordo-pwa/): JavaScript, armazenamento local e service worker.

## Estrutura

`src/components` contém as quatro seções e o cabeçalho; `src/data` centraliza os projetos; `src/Portfolio.module.css` contém os estilos modulares; `public/images` contém ilustrações dos projetos (não são capturas reais). O avatar de iniciais é provisório até a inclusão da foto pessoal.
