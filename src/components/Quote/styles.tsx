import styled from "styled-components";
import { theme } from "@/styles/theme";

export const QuoteSection = styled.section`
  width: 100%;
  padding: ${theme.spacing["3xl"]} ${theme.spacing.lg};
  background: ${theme.colors.background};
`;

export const QuoteContent = styled.figure`
  width: 100%;
  max-width: 900px;
  margin: 0 auto;

  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: ${theme.spacing.md};
`;

export const QuoteLabel = styled.span`
  color: ${theme.colors.brand.emerald[80]};
  font-size: ${theme.typography.sizes.xs};
  font-weight: ${theme.typography.weight.extraBold};
  letter-spacing: 2px;
  text-transform: uppercase;
`;

export const QuoteMark = styled.span`
  color: ${theme.colors.brand.emerald[80]};
  font-family: Georgia, serif;
  font-size: clamp(4rem, 8vw, 6rem);
  font-weight: ${theme.typography.weight.black};
  line-height: 0.7;
`;

export const QuoteText = styled.blockquote`
  max-width: 850px;
  color: ${theme.colors.brand.emerald[80]};
  font-size: clamp(1.25rem, 3vw, 2rem);
  font-weight: ${theme.typography.weight.semiBold};
  line-height: 1.5;
`;

export const QuoteAttribution = styled.figcaption`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.md};

  &::before {
    content: "";
    width: 28px;
    height: 2px;
    background: ${theme.colors.brand.emerald[50]};
  }
`;

export const QuoteAuthor = styled.span`
  color: ${theme.colors.foreground};
  font-size: ${theme.typography.sizes.sm};
  font-weight: ${theme.typography.weight.bold};
`;
