import styled from "styled-components";
import { theme } from "@/styles/theme";
import Image from "next/image";

export const AboutContainer = styled.section`
  width: 100%;
  background: ${theme.colors.background};
  color: ${({ theme }) => theme.colors.brand.emerald[80]};
  padding: 48px 24px;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;

  @media (min-width: 768px) {
    margin: 0 auto;
    padding: 80px 48px;

    flex-direction: row;
    justify-content: space-around;
    align-items: center;
    gap: 48px;
  }

  @media (min-width: 1200px) {
    padding: 100px 80px;
    gap: 64px;
  }
`;

export const AboutContent = styled.div`
  width: 100%;
  max-width: 720px;
  order: 2;

  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;

  @media (min-width: 768px) {
    order: 1;
    flex: 1;
  }
`;

export const AboutImage = styled(Image)`
  display: block;
  width: 200px;
  height: 200px;
  object-fit: cover;
  border-radius: 50%;
  order: 1;
  align-self: center;

  @media (min-width: 768px) {
    order: 2;
    align-self: center;
    flex-shrink: 0;
    width: clamp(350px, 22vw, 350px);
    height: clamp(350px, 22vw, 350px);
  }
`;

export const AboutTitle = styled.h1`
  max-width: 850px;
  font-size: clamp(2.5rem, 7vw, 5rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -2px;

  @media (max-width: 480px) {
    letter-spacing: -1px;
  }
`;

export const AboutText = styled.p`
  max-width: 760px;
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1.8;

  @media (min-width: 768px) {
    font-size: 1.2rem;
  }
`;


