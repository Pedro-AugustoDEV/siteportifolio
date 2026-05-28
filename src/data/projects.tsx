import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiJavascript,
  SiSpringboot,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
} from "react-icons/si";

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

// Suas stacks base
const PROJECT_SKILLS = {
  next: { title: "Next.js", bg: "black", fg: "white", icon: <RiNextjsFill /> },
  react: { title: "React.js", bg: "black", fg: "white", icon: <RiReactjsFill /> },
  tailwind: { title: "Tailwind", bg: "black", fg: "white", icon: <SiTailwindcss /> },
  js: { title: "JavaScript", bg: "black", fg: "white", icon: <SiJavascript /> },
  ts: { title: "TypeScript", bg: "black", fg: "white", icon: <SiTypescript /> },
  node: { title: "Node.js", bg: "black", fg: "white", icon: <RiNodejsFill /> },
  spline: { title: "Three.js", bg: "black", fg: "white", icon: <SiThreedotjs /> },
  springboot: { title: "Spring Boot", bg: "black", fg: "white", icon: <SiSpringboot /> },
  java: { title: "Java", bg: "black", fg: "white", icon: <span className="font-bold">Java</span> },
  mysql: { title: "MySQL", bg: "black", fg: "white", icon: <span className="font-bold">MySQL</span> },
  servicenow: { title: "ServiceNow", bg: "black", fg: "white", icon: <span className="font-bold">SNOW</span> },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: ReactNode | any;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "wheretogo",
    category: "Mobile Application",
    title: "WhereToGo",
    src: "/assets/projects-screenshots/wheretogo.png",
    screenshots: [],
    live: "#", // TODO: Link do Vercel/Deploy se tiver
    github: "https://github.com/Pedro-AugustoDEV/where-to-go",
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
      ],
      backend: [
        PROJECT_SKILLS.springboot,
      ],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center text-[#10b981]">
            WhereToGo
          </TypographyP>
          <TypographyP className="font-mono mt-4">
            Atualmente é o meu projeto principal em desenvolvimento. Trata-se de um curador inteligente de ideias de rolês para amigos, casais e famílias.
          </TypographyP>
          
          <TypographyH3 className="my-4 mt-8">Sobre o Projeto</TypographyH3>
          <p className="font-mono mb-2">
            O objetivo principal do WhereToGo é determinar o fim da indecisão do "vamos pra onde hoje?". A interface foi projetada para ser simples e direta, focando em entregar uma experiência mobile fluida, moderna e altamente intuitiva.
          </p>

          <TypographyH3 className="my-4 mt-8">Tecnologias Utilizadas</TypographyH3>
          <p className="font-mono mb-2">
            Construído utilizando as melhores práticas de mercado com foco em escalabilidade e performance, usando React Native e TypeScript no Frontend, integrados a um backend robusto em Java com Spring Boot.
          </p>
        </div>
      );
    },
  },
];
export default projects;