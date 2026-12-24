"use client";

import { useState } from "react";
import {
  HeartHandshake,
  UsersRound,
  HeartPulse,
  BrainCircuit,
  MessagesSquare,
  Compass,
  Stethoscope,
  Brain,
  Activity,
} from "lucide-react";

import SpecialtyCard from "../SpecialtyCard/SpecialtyCard";

import {
  SpecialtiesContainer,
  SpecialtiesContent,
  SpecialtiesLabel,
  SpecialtiesTitle,
  SpecialtiesDescription,
  SpecialtiesGrid,
  FilterGroup,
  FilterButton,

} from "./styles";

type SpecialtyCategory = "Psicologia" | "Psiquiatria";

interface Specialty {
  name: string;
  category: SpecialtyCategory;
  shortDescription: string;
  description: string;
  icon: React.ReactNode;
}

const specialties: Specialty[] = [
  {
    name: "Psicologia Clínica",
    category: "Psicologia",
    shortDescription: "Acolhimento e cuidado com a saúde emocional.",
    description:
      "A Psicologia Clínica oferece um espaço de escuta, acolhimento e acompanhamento das questões emocionais e psicológicas. Pode auxiliar no enfrentamento de dificuldades, no autoconhecimento e na construção de estratégias para promover o bem-estar, respeitando a individualidade de cada pessoa.",
    icon: <HeartHandshake size={32} />,
  },
  {
    name: "Psicologia Social",
    category: "Psicologia",
    shortDescription: "Compreensão das relações sociais e de como elas influenciam a saúde emocional.",
    description:
      "A Psicologia Social considera a influência da sociedade e das relações interpessoais na experiência de cada pessoa. Aborda questões como pertencimento, preconceito e convivência, contribuindo para a compreensão dos desafios individuais e coletivos.",
    icon: <UsersRound size={32} />,
  },
  {
    name: "Psicologia da Saúde",
    category: "Psicologia",
    shortDescription: "Cuidado com os aspectos emocionais e psicológicos relacionados à saúde.",
    description:
      "A Psicologia da Saúde trabalha a relação entre aspectos emocionais, comportamentais e condições de saúde. Seu acompanhamento pode auxiliar na adaptação a tratamentos, no enfrentamento de diagnósticos e na promoção de hábitos que favoreçam a qualidade de vida.",
    icon: <HeartPulse size={32} />,
  },
  {
    name: "Neuropsicologia",
    category: "Psicologia",
    shortDescription: "Investigação das relações entre o funcionamento cerebral, a cognição e o comportamento.",
    description:
      "A Neuropsicologia estuda como o funcionamento do cérebro se relaciona com habilidades como memória, atenção, linguagem e raciocínio. A avaliação neuropsicológica pode contribuir para identificar dificuldades cognitivas e orientar estratégias de acompanhamento.",
    icon: <BrainCircuit size={32} />,
  },
  {
    name: "Psicologia e Relacionamentos",
    category: "Psicologia",
    shortDescription: "Acompanhamento de questões emocionais e desafios nas relações interpessoais.",
    description:
      "Por meio de uma escuta acolhedora, o acompanhamento psicológico ajuda a identificar padrões de comportamento, fortalecer a comunicação e resolver conflitos. Seja em vínculos familiares, amizades ou relacionamentos amorosos, o foco é construir conexões mais saudáveis e respeitosas.",
    icon: <MessagesSquare size={32} />,
  },
  {
    name: "Psicologia e Autoconhecimento",
    category: "Psicologia",
    shortDescription: "Um espaço para compreender emoções, experiências e aspectos da própria identidade.",
    description:
      "O processo de autoconhecimento permite explorar sentimentos, pensamentos, comportamentos e experiências pessoais. Com acompanhamento psicológico, a pessoa pode desenvolver maior compreensão de si, fortalecer sua autonomia e construir maneiras mais saudáveis de lidar com os desafios cotidianos.",
    icon: <Compass size={32} />,
  },
  {
    name: "Psiquiatria Geral",
    category: "Psiquiatria",
    shortDescription: "Avaliação e acompanhamento especializado em saúde mental.",
    description:
      "Considera aspectos emocionais, comportamentais e clínicos, podendo incluir tratamento medicamentoso quando indicado.",
    icon: <Stethoscope size={32} />,
  },
  {
    name: "Psiquiatria: Transtornos do Humor",
    category: "Psiquiatria",
    shortDescription: "Acompanhamento de condições que afetam o humor e o equilíbrio emocional.",
    description:
      "Inclui o cuidado de pessoas com depressão, transtorno bipolar e outras alterações persistentes do humor.",
    icon: <Brain size={32} />,
  },
  {
    name: "Psiquiatria: Transtornos de Ansiedade",
    category: "Psiquiatria",
    shortDescription: "Acompanhamento de condições que afetam o humor e o equilíbrio emocional.",
    description:
      "Acompanhamento de sintomas como preocupação excessiva, crises de ansiedade e impactos na rotina e no bem-estar.",
    icon: <Activity size={32} />,
  },
];

export default function Specialties() {

  const [selectedCategory, setSelectedCategory] =
    useState<SpecialtyCategory | "Todas">("Todas");

  const filteredSpecialties = specialties.filter(
    (specialty) =>
      selectedCategory === "Todas" ||
      specialty.category === selectedCategory
  );
  return (
    <SpecialtiesContainer id="especialidades" aria-labelledby="specialties-title">
      <SpecialtiesContent>
        <SpecialtiesLabel>NOSSAS ESPECIALIDADES</SpecialtiesLabel>

        <SpecialtiesTitle as="h2" id="specialties-title">
          Diferentes formas de cuidar de você.
        </SpecialtiesTitle>

        <SpecialtiesDescription>
        Cada pessoa tem necessidades e histórias diferentes. 
        Conhecer as áreas de atuação dos profissionais 
        pode ajudar na busca por um acompanhamento adequado.
        </SpecialtiesDescription>

        <FilterGroup
          role="group"
          aria-label="Filtrar especialidades por área"
        >
          {(["Todas", "Psicologia", "Psiquiatria"] as const).map(
            (category) => (
              <FilterButton
                key={category}
                type="button"
                $active={selectedCategory === category}
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {category === "Todas" ? "Todas as áreas" : category}
              </FilterButton>
            )
          )}
        </FilterGroup>

        <SpecialtiesGrid>
          {filteredSpecialties.map((specialty) => (
            <SpecialtyCard
              key={specialty.name}
              name={specialty.name}
              category={specialty.category}
              shortDescription={specialty.shortDescription}
              description={specialty.description}
              icon={specialty.icon}
            />
          ))}
        </SpecialtiesGrid>
      </SpecialtiesContent>
    </SpecialtiesContainer>
  );
}
