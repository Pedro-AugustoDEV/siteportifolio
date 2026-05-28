// Lista de todas as habilidades disponíveis
export enum SkillNames {
  JS = "js",
  TS = "ts",
  HTML = "html",
  CSS = "css",
  REACT = "react",
  VUE = "vue",
  NEXTJS = "nextjs",
  TAILWIND = "tailwind",
  NODEJS = "nodejs",
  EXPRESS = "express",
  POSTGRES = "postgres",
  MONGODB = "mongodb",
  GIT = "git",
  GITHUB = "github",
  PRETTIER = "prettier",
  NPM = "npm",
  FIREBASE = "firebase",
  WORDPRESS = "wordpress",
  LINUX = "linux",
  DOCKER = "docker",
  NGINX = "nginx",
  AWS = "aws",
  GCP = "gcp",
  VIM = "vim",
  VERCEL = "vercel",
  SERVICENOW = "servicenow",
  JAVA = "java",
  MYSQL = "mysql",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.SERVICENOW]: {
    id: 1,
    name: "servicenow",
    label: "ServiceNow",
    shortDescription: "Especialista em automação de workflows e ITSM. 🛠️✨",
    color: "#293e40",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/servicenow/servicenow-original.svg",
  },
  [SkillNames.JAVA]: {
    id: 2,
    name: "java",
    label: "Java",
    shortDescription: "Robustez e backend sólido com POO. ☕🏗️",
    color: "#ed8b00",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  },
  [SkillNames.MYSQL]: {
    id: 3,
    name: "mysql",
    label: "MySQL",
    shortDescription: "Domínio em bancos de dados relacionais e queries. 🐬📊",
    color: "#00758f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  [SkillNames.JS]: {
    id: 4,
    name: "js",
    label: "JavaScript",
    shortDescription: "Dinamicidade e interatividade no front e no back. 🚀",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  [SkillNames.TS]: {
    id: 5,
    name: "ts",
    label: "TypeScript",
    shortDescription: "JavaScript com superpoderes e tipagem forte. 🔒",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  [SkillNames.REACT]: {
    id: 6,
    name: "react",
    label: "React",
    shortDescription: "Interfaces modernas e reativas com componentes. ⚛️",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  [SkillNames.HTML]: {
    id: 7,
    name: "html",
    label: "HTML5",
    shortDescription: "A estrutura sólida de toda a web. 🌐",
    color: "#e34c26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  [SkillNames.CSS]: {
    id: 8,
    name: "css",
    label: "CSS3",
    shortDescription: "Estilização avançada e layouts responsivos. 🎨",
    color: "#1572b6",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  [SkillNames.NEXTJS]: {
    id: 9,
    name: "nextjs",
    label: "Next.js",
    shortDescription: "SSR, SSG e performance máxima no React. ⚡",
    color: "#fff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  [SkillNames.TAILWIND]: {
    id: 10,
    name: "tailwind",
    label: "Tailwind CSS",
    shortDescription: "Estilização rápida e eficiente via utilitários. 🌪️",
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
  },
  [SkillNames.NODEJS]: {
    id: 11,
    name: "nodejs",
    label: "Node.js",
    shortDescription: "Escalabilidade no backend com JavaScript. 🟢",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  [SkillNames.GIT]: {
    id: 12,
    name: "git",
    label: "Git",
    shortDescription: "Controle de versão e colaboração sem medo. 🕵️‍♂️",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  [SkillNames.LINUX]: {
    id: 13,
    name: "linux",
    label: "Linux",
    shortDescription: "Domínio do terminal e ambientes de servidor. 🐧",
    color: "#fff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
  },
  // Mantive as outras skills simplificadas para caso você queira usar
  [SkillNames.VUE]: { id: 14, name: "vue", label: "Vue", shortDescription: "Frontend progressivo e intuitivo.", color: "#41b883", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" },
  [SkillNames.EXPRESS]: { id: 15, name: "express", label: "Express", shortDescription: "Web frameworks rápidos para Node.js.", color: "#fff", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
  [SkillNames.POSTGRES]: { id: 16, name: "postgres", label: "PostgreSQL", shortDescription: "O banco de dados relacional mais avançado.", color: "#336791", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  [SkillNames.MONGODB]: { id: 17, name: "mongodb", label: "MongoDB", shortDescription: "Flexibilidade com bancos NoSQL.", color: "#336791", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  [SkillNames.GITHUB]: { id: 18, name: "github", label: "GitHub", shortDescription: "Hospedagem de código e CI/CD.", color: "#000000", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  [SkillNames.PRETTIER]: { id: 19, name: "prettier", label: "Prettier", shortDescription: "Formatação de código automática.", color: "#f7b93a", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prettier/prettier-original.svg" },
  [SkillNames.NPM]: { id: 20, name: "npm", label: "NPM", shortDescription: "Gerenciamento de pacotes do ecossistema JS.", color: "#fff", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg" },
  [SkillNames.FIREBASE]: { id: 21, name: "firebase", label: "Firebase", shortDescription: "Backend as a Service completo.", color: "#ffca28", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
  [SkillNames.WORDPRESS]: { id: 22, name: "wordpress", label: "WordPress", shortDescription: "CMS clássico para projetos rápidos.", color: "#007acc", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg" },
  [SkillNames.DOCKER]: { id: 23, name: "docker", label: "Docker", shortDescription: "Containerização e isolamento de ambientes.", color: "#2496ed", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  [SkillNames.NGINX]: { id: 24, name: "nginx", label: "NginX", shortDescription: "Servidor web e proxy reverso.", color: "#008000", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg" },
  [SkillNames.AWS]: { id: 25, name: "aws", label: "AWS", shortDescription: "Infraestrutura em nuvem líder de mercado.", color: "#ff9900", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/aws/aws-original.svg" },
  [SkillNames.GCP]: { id: 26, name: "gcp", label: "Google Cloud", shortDescription: "Cloud computing com selo Google.", color: "#4285f4", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg" },
  [SkillNames.VIM]: { id: 27, name: "vim", label: "Vim", shortDescription: "Edição de texto ultra eficiente via teclado.", color: "#e34c26", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vim/vim-original.svg" },
  [SkillNames.VERCEL]: { id: 28, name: "vercel", label: "Vercel", shortDescription: "Deploy e performance para o frontend moderno.", color: "#6cc24a", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
};

export type Experience = {
  id: number;
  startDate: string;
  endDate: string;
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    startDate: "Set 2025",
    endDate: "Presente",
    title: "Fullstack ServiceNow Developer (Intern)",
    company: "STI/SGG - Subsecretaria de Tecnologia da Informação",
    description: [
      "Desenvolvimento e manutenção de aplicações fullstack na plataforma ServiceNow para o governo de Goiás.",
      "Criação e automação de fluxos de trabalho utilizando Flow Designer e scripts personalizados.",
      "Construção de interfaces modernas e portais de serviço utilizando UI Builder e React.",
      "Integração de sistemas e consumo de APIs para otimização de processos e gestão de dados.",
    ],
    skills: [
      SkillNames.SERVICENOW,
      SkillNames.JS,
      SkillNames.TS,
      SkillNames.REACT,
      SkillNames.GIT,
      SkillNames.LINUX,
    ],
  },
];

export const themeDisclaimers = {
  light: [
    "Aviso: O modo claro emite um bilhão de lúmens de pura radiação!",
    "Cuidado: Modo claro à frente! Não tente isso em casa.",
    "Apenas profissionais treinados podem lidar com tanto brilho. Use óculos de sol!",
    "Prepare-se! O modo claro está prestes a brilhar mais que seu futuro.",
    "Mudando para o modo claro... Seus olhos estão prontos?",
  ],
  dark: [
    "Modo claro? Achei que você tivesse enlouquecido... bem-vindo de volta ao lado sombrio!",
    "Mudando para o modo escuro... Como foi a vida no lado brilhante?",
    "Modo escuro ativado! Meus olhos (e os seus) agradecem do fundo do coração.",
    "Bem-vindo de volta às sombras. Estava com saudades?",
    "Modo escuro ligado! Finalmente, alguém que entende de sofisticação.",
  ],
};