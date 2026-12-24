import styled from "styled-components";
import { theme } from "@/styles/theme";

export const Card = styled.article`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  height: 100%;
  padding: 28px;
  border: 1px solid ${theme.colors.brand.emerald[20]};
  border-radius: 16px;
  background: ${theme.colors.background};
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
  }
`;

export const CardIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  color: ${theme.colors.brand.emerald[80]};
`;

export const CardTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: ${theme.typography.weight.extraBold};
  color: ${theme.colors.brand.emerald[80]};
`;

export const CardDescription = styled.p`
  font-size: 0.95rem;
  line-height: 1.6;
  color: ${theme.colors.brand.emerald[80]};
`;

export const ExpandedDescription = styled.p`
  font-size: 0.9rem;
  line-height: 1.7;
  color: ${theme.colors.brand.emerald[80]};
`;

export const ExpandButton = styled.button`
  margin-top: auto;
  padding: 8px 7px;
  border-radius: 10px;
  border: none;
  background: ${theme.colors.brand.emerald[80]};
  color: ${theme.colors.background};
  font-size: 0.95rem;
  font-weight: ${theme.typography.weight.extraBold};
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }

  &[aria-expanded="true"] {
    background: ${theme.colors.background};
    color: ${theme.colors.brand.emerald[80]};
    border: 1px solid ${theme.colors.brand.emerald[80]};
  }



  &:focus-visible {
    outline: none;
    border-radius: ${theme.radius.md};

    box-shadow:
      0 0 0 3px ${theme.colors.focus.assistant},
      0 0 0 6px ${theme.colors.focus.indicator};
  }   
`;
