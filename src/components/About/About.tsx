'use client';
import {
  AboutContainer,
  AboutContent,
  AboutImage,
  AboutTitle,
  AboutText,
} from "./styles";

export default function About() {
  return (
    <AboutContainer id="sobre" aria-labelledby="about-title">

    <AboutImage
        src="/images/conversa.jpg"
        alt="Psicologa e Paciente mulher conversando"
      />
      <AboutContent>

        <AboutTitle id="about-title">
          Cuidar também é acolher.
        </AboutTitle>

        <AboutText>
          O Abrigo de Si nasce da ideia de que toda
          pessoa merece ser acolhida, respeitada e
          cuidada.
        </AboutText>

        <AboutText>
          Acreditamos em uma saúde mais humana e
          acessível, onde o respeito e a escuta caminham 
          junto com o cuidado.
        </AboutText>
      </AboutContent>      
    </AboutContainer>
  );
}
