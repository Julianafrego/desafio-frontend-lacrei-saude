
import {
  HeartHandshake,
  Brain,
  BrainCircuit,
  BookOpen,
  GraduationCap,
  Compass,
} from "lucide-react";

import SpecialtyCard from "../SpecialtyCard/SpecialtyCard";

import {
  SpecialtiesContainer,
  SpecialtiesContent,
  SpecialtiesLabel,
  SpecialtiesTitle,
  SpecialtiesDescription,
  SpecialtiesGrid,
} from "./styles";

const specialties = [
  {
    name: "Psicologia Clínica",
    shortDescription: "Acolhimento e cuidado com a saúde emocional.",
    description:
      "Atendimento terapêutico individual para trabalhar emoções, comportamentos, relacionamentos e desafios da vida cotidiana.",
    icon: <HeartHandshake size={32} />,
  },
  {
    name: "Psiquiatria",
    shortDescription: "Cuidado médico especializado em saúde mental.",
    description:
      "Avaliação, diagnóstico e acompanhamento médico de condições relacionadas à saúde mental.",
    icon: <Brain size={32} />,
  },
  {
    name: "Neuropsicologia",
    shortDescription: "Compreensão das funções cognitivas.",
    description:
      "Avaliação de aspectos como memória, atenção, linguagem e raciocínio, contribuindo para compreender dificuldades cognitivas.",
    icon: <BrainCircuit size={32} />,
  },
  {
    name: "Psicopedagogia",
    shortDescription: "Apoio nos processos de aprendizagem.",
    description:
      "Acompanhamento de dificuldades de aprendizagem, considerando as necessidades e o ritmo de desenvolvimento de cada pessoa.",
    icon: <BookOpen size={32} />,
  },
  {
    name: "Psicologia Escolar",
    shortDescription: "Saúde emocional nos ambientes educacionais.",
    description:
      "Atuação voltada ao bem-estar, às relações e ao desenvolvimento de estudantes e comunidades escolares.",
    icon: <GraduationCap size={32} />,
  },
  {
    name: "Orientação Profissional",
    shortDescription: "Apoio nas escolhas acadêmicas e profissionais.",
    description:
      "Um processo de autoconhecimento para identificar interesses, habilidades e possibilidades de carreira.",
    icon: <Compass size={32} />,
  },
];

export default function Specialties() {
  return (
    <SpecialtiesContainer id="especialidades" aria-labelledby="specialties-title">
      <SpecialtiesContent>
        <SpecialtiesLabel>NOSSAS ESPECIALIDADES</SpecialtiesLabel>

        <SpecialtiesTitle as="h2" id="specialties-title">
          Diferentes formas de cuidar de você.
        </SpecialtiesTitle>

        <SpecialtiesDescription>
          Um olhar atento para cada fase da sua jornada,
          respeitando suas necessidades e individualidades.
        </SpecialtiesDescription>

        <SpecialtiesGrid>
          {specialties.map((specialty) => (
            <SpecialtyCard
              key={specialty.name}
              {...specialty}
            />
          ))}
        </SpecialtiesGrid>
      </SpecialtiesContent>
    </SpecialtiesContainer>
  );
}
