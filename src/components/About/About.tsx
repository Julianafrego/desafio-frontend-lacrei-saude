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
        src="/images/conversa.webp"
        alt="Psicóloga e paciente mulher conversando sentadas em poltronas azuis.
        Acima das duas, um emaranhado de linhas sobre a paciente 
        se transforma em um círculo organizado sobre a psicóloga."
        width={736}
        height={736}
      />
      <AboutContent>

        <AboutTitle id="about-title">
          Cuidar também é acolher.
        </AboutTitle>

        <AboutText>
        Acreditamos que toda pessoa merece receber atendimento em saúde 
        com respeito e acolhimento.
        </AboutText>

        <AboutText>
        A Lacrei Saúde promove conexões entre pessoas LGBTQIAPN+ 
        e profissionais de saúde qualificados, 
        contribuindo para experiências de cuidado mais seguras e respeitosas.  
        </AboutText>
      </AboutContent>      
    </AboutContainer>
  );
}
