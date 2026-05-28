const config = {
  title: "Pedro Augusto | Full-Stack Developer",
  description: {
    long: "Explore o portfólio de Pedro Augusto, desenvolvedor Fullstack especialista em ServiceNow, React, e ecossistema JavaScript/TypeScript. Descubra meus projetos envolvendo automação corporativa, desenvolvimento mobile e sistemas web. Vamos construir algo incrível juntos!",
    short: "Descubra o portfólio de Pedro Augusto, desenvolvedor Fullstack focado em criar soluções eficientes e aplicações web/mobile.",
  },
  keywords: [
    "Pedro Augusto",
    "portfolio",
    "full-stack developer",
    "ServiceNow",
    "Java",
    "React",
    "TypeScript",
    "MySQL",
    "web development",
    "Next.js",
  ],
  author: "Pedro Augusto",
  email: "pedrocosta2005@icloud.com",
  site: "https://seusite.com.br", // TODO: Coloque o link do seu site depois que hospedar

  // for github stars button
  githubUsername: "Pedro-AugustoDEV",
  githubRepo: "siteportifolio", // Mantive o nome da pasta que criamos hoje

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    linkedin: "https://www.linkedin.com/in/pedroaugustodev",
    github: "https://github.com/Pedro-AugustoDEV",
  },
};
export { config };