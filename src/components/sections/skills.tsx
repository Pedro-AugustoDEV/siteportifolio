import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";

const SkillsSection = () => {
  return (
    <SectionWrapper id="skills" className="w-full h-screen md:h-[150dvh] pointer-events-none">
      <SectionHeader id='skills' title="Tecnologias" desc="(dica: pressione qualquer tecla)" />
    </SectionWrapper>
  );
};

export default SkillsSection;
