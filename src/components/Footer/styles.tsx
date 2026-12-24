import styled from "styled-components";
import { theme } from "@/styles/theme";

export const FooterContainer = styled.footer`
  width: 100%;
  padding: ${theme.spacing["2xl"]};
  background: ${theme.colors.brand.emerald[80]};
  color: ${theme.colors.background};
`;

export const FooterContent = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xl};

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
    gap: ${theme.spacing["2xl"]};
  }
`;

export const FooterBrand = styled.div`
  max-width: 400px;

  a {
    display: inline-block;
    padding: 4px 8px;
    margin-bottom: ${theme.spacing.sm};
    color: ${theme.colors.background};
    font-size: ${theme.typography.sizes.xl};
    font-weight: ${theme.typography.weight.extraBold};


    &:focus-visible {
      outline: none;
      border-radius: ${theme.radius.md};

      box-shadow:
        0 0 0 3px ${theme.colors.focus.assistant},
        0 0 0 7px ${theme.colors.focus.indicator};
    }   
  }
`;

export const FooterDescription = styled.p`
  max-width: 360px;
  color: ${theme.colors.background};
  font-size: ${theme.typography.sizes.md};
  line-height: 1.7;
`;

export const FooterBottom = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: ${theme.spacing["2xl"]} auto 0;
  display: flex;
  flex-direction: column;

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`;

export const FooterCopyright = styled.p`
  color: ${theme.colors.background};
  font-size: ${theme.typography.sizes.xs};
  line-height: 1.6;
`;
