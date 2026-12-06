export const projects = [
  {
    "title": "Pokémon API",
    "kind": "BACK-END · REST",
    "description": "API REST para cadastro de Pokémon, com CRUD, persistência relacional e testes automatizados.",
    "tech": [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Docker",
      "Pytest"
    ],
    "repo": "https://github.com/David-Alves77/pokemon-api",
    "image": "pokemon"
  },
  {
    "title": "API de Tarefas",
    "kind": "BACK-END · DEVOPS",
    "description": "API de gerenciamento de tarefas com containerização, gerenciamento de dependências e pipeline de testes e build.",
    "tech": [
      "Python",
      "FastAPI",
      "Poetry",
      "Docker",
      "GitHub Actions"
    ],
    "repo": "https://github.com/David-Alves77/fastapi-docker-poetry",
    "image": "tarefas"
  },
  {
    "title": "Processamento assíncrono",
    "kind": "BACK-END · FILAS",
    "description": "Prática acadêmica de integração entre API FastAPI e worker Celery, utilizando Redis como broker. Envio de tarefas com resposta HTTP 202 e processamento em segundo plano testado localmente.",
    "tech": [
      "Python",
      "FastAPI",
      "Celery",
      "Redis"
    ],
    "image": "celery"
  },
  {
    "title": "API REST com autenticação",
    "kind": "BACK-END · SEGURANÇA",
    "description": "Exercício de gerenciamento de tarefas com operações CRUD, autenticação HTTP Basic, validação de dados e paginação. Projeto acadêmico em revisão.",
    "tech": [
      "Python",
      "FastAPI",
      "Pydantic",
      "HTTP Basic"
    ],
    "image": "auth"
  },
  {
    "title": "Blog de Tecnologia",
    "kind": "FRONT-END · WEB",
    "description": "Blog de artigos sobre tecnologia, com interface responsiva, testes e integração contínua.",
    "tech": [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS"
    ],
    "repo": "https://github.com/David-Alves77/blog-tecnologia",
    "demo": "https://blog-tecnologia-qq5n.vercel.app",
    "image": "blog"
  },
  {
    "title": "Sistema de Pedidos",
    "kind": "FRONT-END · ARQUITETURA",
    "description": "Três aplicações independentes integradas em um sistema de pedidos, com componentes remotos e comunicação por eventos.",
    "tech": [
      "Next.js",
      "React",
      "Webpack",
      "Module Federation"
    ],
    "repo": "https://github.com/David-Alves77/micro-frontends-pedidos",
    "image": "pedidos"
  }
]
