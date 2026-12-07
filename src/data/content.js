export const copy = {
 pt: {
 nav: ['Sobre mim','Projetos','Tecnologias','Contato'], navLabel:'Navegação principal', skip:'Pular navegação', language:'Idioma', theme:'Tema claro', themeOn:'Ativar tema claro', themeOff:'Ativar tema escuro',
 available:'Disponível para estágio ou vaga júnior', role:'Desenvolvedor', role2:'Back-end Python', bio:'Tenho interesse em APIs, bancos de dados e na lógica por trás das aplicações. Busco minha primeira oportunidade na área de tecnologia.', explore:'Explorar projetos', comment:'# Meu foco: back-end',
 journey:'TRAJETÓRIA', about:'Sobre mim',
 about1:'Sou David Alves, de Guarulhos, São Paulo. Desde criança gosto de mexer em computadores e celulares, e essa curiosidade me levou à programação. Minha formação em desenvolvimento Full Stack Python pela EBAC me apresentou tanto o front-end quanto o back-end, área com a qual mais me identifico.',
 about2:'Gosto de entender como as coisas funcionam, perguntar quando tenho dúvidas e aprender com quem tem mais experiência. No trabalho, procuro prestar atenção aos detalhes, contribuir com melhorias e usar os feedbacks para evoluir. Hoje, meu objetivo é aprofundar meus conhecimentos em Python e conquistar minha primeira oportunidade como desenvolvedor.',
 education:'FORMAÇÃO', school:'EBAC — Escola Britânica de Artes Criativas e Tecnologia', focus:'FOCO PROFISSIONAL', opportunities:'Estágio ou vaga júnior',
 portfolio:'PORTFÓLIO', projects:'Projetos selecionados', filter:'Filtrar projetos', filters:['Todos','Back-end','Front-end'], repo:'Repositório', demo:'Ver site', local:'Prática local · código não publicado',
 knowledge:'CONHECIMENTOS', tools:'Tecnologias e ferramentas', toolsIntro:'Conhecimentos desenvolvidos na formação e em projetos práticos.', scroll:'Continue rolando para explorar as ferramentas →', swipe:'Deslize para explorar as ferramentas →', previous:'Categoria anterior', next:'Próxima categoria', categories:'Categorias de tecnologia', basics:'noções',
 contactLabel:'CONTATO', contact:'Vamos conversar?', contactText:'Gosto de aprender com pessoas experientes, colaborar e encontrar formas de melhorar o trabalho.', loading:'Carregando portfólio', title:'David Alves | Portfólio', description:'Portfólio de David Alves, com foco em desenvolvimento back-end Python.'
 },
 en: {
 nav:['About me','Projects','Technologies','Contact'], navLabel:'Main navigation', skip:'Skip navigation', language:'Language', theme:'Light theme', themeOn:'Switch to light theme', themeOff:'Switch to dark theme',
 available:'Open to internships and junior roles', role:'Python Back-end', role2:'Developer', bio:'I am interested in APIs, databases and the logic behind applications. I am looking for my first opportunity in tech.', explore:'Explore projects', comment:'# My focus: back-end',
 journey:'BACKGROUND', about:'About me',
 about1:'I am David Alves, from Guarulhos, São Paulo, Brazil. I have enjoyed exploring computers and phones since childhood, and that curiosity led me to programming. My Full Stack Python studies at EBAC introduced me to both front-end and back-end development. Back-end is where I feel most at home.',
 about2:'I like understanding how things work, asking questions and learning from experienced people. At work, I pay attention to details, look for improvements and use feedback to grow. My goal is to deepen my Python skills and find my first role as a developer.',
 education:'EDUCATION', school:'EBAC — British School of Creative Arts and Technology', focus:'CAREER FOCUS', opportunities:'Internship or junior role',
 portfolio:'PORTFOLIO', projects:'Selected projects', filter:'Filter projects', filters:['All','Back-end','Front-end'], repo:'Repository', demo:'Live site', local:'Local coursework · source not published',
 knowledge:'SKILLS', tools:'Technologies and tools', toolsIntro:'Skills developed through coursework and practical projects.', scroll:'Keep scrolling to explore the tools →', swipe:'Swipe to explore the tools →', previous:'Previous category', next:'Next category', categories:'Technology categories', basics:'basics',
 contactLabel:'CONTACT', contact:'Let’s talk?', contactText:'I enjoy learning from experienced people, working together and finding ways to improve how things are done.', loading:'Loading portfolio', title:'David Alves | Portfolio', description:'David Alves’s portfolio, focused on Python back-end development.'
 }
}
export const englishProjects = {
 pokemon: ['Pokémon API','BACK-END · REST','REST API for Pokémon registration, featuring CRUD operations, relational persistence and automated tests.'],
 tarefas: ['Task API','BACK-END · DEVOPS','Task management API with containerization, dependency management and an automated testing and build pipeline.'],
 celery: ['Asynchronous processing','BACK-END · QUEUES','Coursework integrating FastAPI and a Celery worker with Redis as the broker. HTTP 202 task submission and background processing tested locally.'],
 auth: ['REST API with authentication','BACK-END · SECURITY','Task management exercise with CRUD, HTTP Basic authentication, data validation and pagination. Academic project under review.'],
 blog: ['Technology blog','FRONT-END · WEB','Technology blog with a responsive interface, tests and continuous integration.'],
 pedidos: ['Ordering system','FRONT-END · ARCHITECTURE','Three independent applications integrated into an ordering system with remote components and event-based communication.']
}
// Each tuple: label, Devicon directory, filename, optional introductory knowledge flag.
// Generic concepts use a small original pictogram, not a fabricated official logo.
export const groups = [
 {pt:'Linguagens',en:'Languages',items:[
 ['Python','python','python-original'],['JavaScript','javascript','javascript-original'],['TypeScript','typescript','typescript-original'],['SQL',null,'DB'],['HTML5','html5','html5-original'],['CSS3','css3','css3-original']]},
 {pt:'Back-end e APIs',en:'Back-end and APIs',items:[
 ['FastAPI','fastapi','fastapi-original'],['Pydantic','pydantic','pydantic-original'],['SQLAlchemy','sqlalchemy','sqlalchemy-original'],['Celery',null,'CY'],['REST',null,'API'],['Swagger / OpenAPI','swagger','swagger-original']]},
 {pt:'Front-end',en:'Front-end',items:[
 ['React','react','react-original'],['Next.js','nextjs','nextjs-original'],['Tailwind CSS','tailwindcss','tailwindcss-original'],['CSS Modules',null,'CSS'],['Webpack','webpack','webpack-original'],['Module Federation',null,'MF']]},
 {pt:'Bancos de dados e mensageria',en:'Databases and messaging',items:[
 ['PostgreSQL','postgresql','postgresql-original'],['SQLite','sqlite','sqlite-original'],['Redis','redis','redis-original'],['Kafka','apachekafka','apachekafka-original',true]]},
 {pt:'Testes e qualidade',en:'Testing and quality',items:[
 ['Pytest','pytest','pytest-original'],['Jest','jest','jest-plain'],['React Testing Library',null,'RTL'],['ESLint','eslint','eslint-original'],['Lighthouse',null,'LH']]},
 {pt:'Ferramentas e infraestrutura',en:'Tools and infrastructure',items:[
 ['VS Code','vscode','vscode-original'],['Git','git','git-original'],['GitHub','github','github-original'],['Docker','docker','docker-original'],['Docker Compose','docker','docker-original'],['Poetry','poetry','poetry-original'],['GitHub Actions','githubactions','githubactions-original'],['Insomnia','insomnia','insomnia-original'],['Vercel','vercel','vercel-original'],['Kubernetes','kubernetes','kubernetes-original',true]]}
]
