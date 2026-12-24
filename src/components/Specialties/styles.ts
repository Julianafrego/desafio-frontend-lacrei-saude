import styled from "styled-components";
import { theme } from "@/styles/theme";

export const SpecialtiesContainer = styled.section`
  width: 100%;
  padding: 72px 24px;
  background: ${theme.colors.brand.emerald[80]};
  color: ${theme.colors.background};
`;

export const SpecialtiesContent = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
`;

export const SpecialtiesLabel = styled.span`
  display: block;
  margin-bottom: 16px;
  color: ${theme.colors.background};
  font-size: ${theme.typography.sizes.sm};
  font-weight: ${theme.typography.weight.extraBold};
  letter-spacing: 2px;
`;

export const SpecialtiesTitle = styled.h2`
  max-width: 750px;
  margin-bottom: 16px;
  color: ${theme.colors.background};
  font-size: clamp(2.25rem, 5vw, 3.5rem);
  font-weight: ${theme.typography.weight.extraBold};
  line-height: 1.15;
  letter-spacing: -1.5px;
`;

export const SpecialtiesDescription = styled.p`
  max-width: 650px;
  margin-bottom: 40px;
  color: ${theme.colors.background};
  font-size: ${theme.typography.sizes.lg};
  line-height: 1.7;
`;

export const SpecialtiesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;

  @media (min-width: 600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1000px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }
`;


export const FilterGroup = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin: 24px 0 32px;
`;

export const FilterButton = styled.button<{ $active: boolean }>`
  padding: 10px 20px;
  border: 1px solid ${theme.colors.brand.emerald[70]};
  border-radius: ${theme.radius.full};

  background: ${({ $active }) =>
    $active
      ? theme.colors.brand.emerald[80]
      : theme.colors.background};

  color: ${({ $active }) =>
    $active
      ? theme.colors.background
      : theme.colors.brand.emerald[80]};

  font-family: inherit;
  font-size: ${theme.typography.sizes.md};
  font-weight: ${theme.typography.weight.bold};
  cursor: pointer;

  transition: background 0.2s ease, color 0.2s ease;

  &:hover {
    background: ${({ $active }) =>
      $active
        ? theme.colors.brand.emerald[70]
        : theme.colors.brand.emerald[10]};
  }

  &:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 3px ${theme.colors.focus.indicator},
      0 0 0 6px ${theme.colors.focus.assistant};
  }
`;