import {
  ContactPage,
  ContactHero,
  HeroContent,
  HeroLabel,
  HeroTitle,
  HeroDescription,
  ContactSection,
  ContactGrid,
  ContactCard,
  ContactTitle,
  ContactValue,
  ContactNote,
  ContactLink,
} from "./styles";

export const metadata = {
  title: "Contato | Lacrei Saúde",
  description: "Entre em contato com o Lacrei Saúde.",
};

export default function Contact() {
  return (
    <main id="main-content" tabIndex={-1}>
      <ContactPage>
        <ContactHero>
          <HeroContent>
            <HeroLabel>ESTAMOS AQUI PARA VOCÊ</HeroLabel>

            <HeroTitle>
              Vamos conversar?
            </HeroTitle>

            <HeroDescription>
              Estamos disponíveis para ouvir você.
              Entre em contato pelos nossos canais
              de comunicação.
            </HeroDescription>
          </HeroContent>
        </ContactHero>

        <ContactSection>
          <ContactGrid>
            <ContactCard>
              <ContactTitle>E-mail</ContactTitle>

              <ContactValue>
                contato@abrigodesi.example
              </ContactValue>

              <ContactLink href="mailto:contato@abrigodesi.example">
                Enviar e-mail
              </ContactLink>
            </ContactCard>

            <ContactCard>
              <ContactTitle>Telefone</ContactTitle>

              <ContactValue>
                (00) 00000-0000
              </ContactValue>

              <ContactNote>
                Número ilustrativo
              </ContactNote>
            </ContactCard>

            <ContactCard>
              <ContactTitle>Redes sociais</ContactTitle>

              <ContactValue>
                @abrigodesi
              </ContactValue>

              <ContactNote>
                Perfil ilustrativo
              </ContactNote>
            </ContactCard>
          </ContactGrid>

          <ContactNote>
            Os dados apresentados são fictícios e
            utilizados apenas para demonstração do projeto.
          </ContactNote>
        </ContactSection>
      </ContactPage>
    </main>
  );
}