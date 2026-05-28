"use client";

import { cn } from "@/lib/utils";
import React, { useState, useEffect } from "react";
import { File } from "lucide-react";
import { usePreloader } from "../preloader";
import { BlurIn } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

const HeroSection = () => {
  const { isLoading } = usePreloader();
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-10",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-28 sm:pb-16 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          {(isMounted && !isLoading) && (
            <div className="flex flex-col w-full">
              
              <BlurIn delay={0.7}>
                <p className={cn("md:self-start mt-4 font-thin text-md text-slate-500 dark:text-zinc-400 cursor-default font-display sm:text-xl md:text-xl whitespace-nowrap bg-clip-text")}>
                  Olá, eu sou<br className="md:hidden" />
                </p>
              </BlurIn>

              {/* Removi o Tooltip do título para evitar quebras silenciosas */}
              <BlurIn delay={1}>
                <h1 className={cn("-ml-[6px] leading-none font-thin text-[#10b981] text-left font-thin text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl cursor-default text-edge-outline font-display")}>
                  PEDRO AUGUSTO
                </h1>
              </BlurIn>
              
              <BlurIn delay={1.2}>
                <p className={cn("md:self-start md:mt-4 font-thin text-md text-slate-500 dark:text-zinc-400 cursor-default font-display sm:text-xl md:text-xl bg-clip-text")}>
                  Desenvolvedor Fullstack ServiceNow na STI/SGG | Estudante de CC (5º período)
                </p>
              </BlurIn>
              
              {/* BOTÕES À PROVA DE BALAS (HTML PURO) */}
              <div className="mt-8 flex flex-col gap-4 w-full sm:w-fit relative z-[9999]">
                <a 
                  href="/curriculo.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 rounded-md font-medium transition-colors"
                >
                  <File size={20} />
                  <span>Currículo</span>
                </a>
                
                <div className="flex flex-row gap-3">
                  <a 
                    href="#contact"
                    className="flex-1 flex items-center justify-center border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 rounded-md font-medium transition-colors"
                  >
                    Fale Comigo
                  </a>
                  
                  <div className="flex gap-2">
                    <a 
                      href={config.social?.github || "https://github.com"} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 w-10 rounded-md transition-colors"
                    >
                      <SiGithub size={20} />
                    </a>
                    
                    <a 
                      href={config.social?.linkedin || "https://linkedin.com"} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 w-10 rounded-md transition-colors"
                    >
                      <SiLinkedin size={20} />
                    </a>
                  </div>
                </div>
              </div>

            </div>
          )}
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%] pointer-events-none z-10">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;