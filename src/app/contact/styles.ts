import styled from "styled-components";
import { theme } from "@/styles/theme";

export const ContactPage = styled.main`
  width: 100%;
  min-height: 70vh;
  background: ${theme.colors.background};
`;

export const ContactHero = styled.section`
  width: 100%;
  padding: 80px 24px 10px;
  color: ${theme.colors.brand.emerald[80]};

  @media (max-width: 768px) {
    padding: 64px 20px 30px;
  }
`;

export const HeroContent = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
`;

export const HeroLabel = styled.p`
  margin-bottom: 16px;
  color: ${theme.colors.brand.emerald[80]};
  font-size: ${theme.typography.sizes.sm};
  font-weight: ${theme.typography.weight.extraBold};
  letter-spacing: 2px;
`;

export const HeroTitle = styled.h1`
  margin-bottom: 20px;
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: ${theme.typography.weight.extraBold};
  line-height: 1.1;
`;

export const HeroDescription = styled.p`
  max-width: 600px;
  font-size: ${theme.typography.sizes.lg};
  line-height: 1.7;
`;

export const ContactSection = styled.section`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 72px 24px;

  @media (max-width: 768px) {
    padding: 48px 20px;
  }
`;

export const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;

  @media (min-width: 700px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const ContactCard = styled.article`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;

  padding: 28px;
  border: 1px solid ${theme.colors.brand.emerald[50]};
  border-radius: ${theme.radius.lg};
  background: ${theme.colors.background};
`;

export const ContactTitle = styled.h2`
  color: ${theme.colors.brand.emerald[80]};
  font-size: ${theme.typography.sizes.xl};
  font-weight: ${theme.typography.weight.extraBold};
`;

export const ContactValue = styled.p`
  color: ${theme.colors.foreground};
  font-size: ${theme.typography.sizes.md};
  line-height: 1.6;
`;

export const ContactLink = styled.a`
  margin-top: auto;
  padding: 10px 16px;
  border-radius: ${theme.radius.md};
  background: ${theme.colors.brand.emerald[80]};
  color: ${theme.colors.background};
  font-weight: ${theme.typography.weight.bold};
  text-decoration: none;
  transition: background 0.2s ease;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: none;
    border-radius: ${theme.radius.md};

    box-shadow:
      0 0 0 3px ${theme.colors.focus.assistant},
      0 0 0 6px ${theme.colors.focus.indicator};
  }   
`;

export const ContactNote = styled.p`
  margin-top: 24px;
  color: ${theme.colors.brand.emerald[80]};
  font-size: ${theme.typography.sizes.sm};
  line-height: 1.6;
`;