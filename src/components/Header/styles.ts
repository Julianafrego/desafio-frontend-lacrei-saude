import styled from "styled-components";
import Image from "next/image";
import { theme } from "@/styles/theme";
import Link from "next/link";

export const HeaderContainer = styled.header`
  width: 100%;
  background: ${({ theme }) => theme.colors.background};
  border-bottom: 1px solid ${({ theme }) => theme.colors.system.gray[20]};
  position: sticky;
  top: 0;
  z-index: 100;

  nav {
    max-width: 1280px;
    min-height: 72px;
    margin: 0 auto;
    padding: 0 32px;

    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  @media (max-width: 768px) {
    nav {
      min-height: 52px;
      padding: 0 20px;
    }
  }
`;

export const LogoLink = styled(Link)`
  display: inline-flex;
  align-items: center;


  &:focus-visible {
    outline: none;
    border-radius: ${theme.radius.md};

    box-shadow:
      0 0 0 3px ${theme.colors.focus.assistant},
      0 0 0 6px ${theme.colors.focus.indicator};
  }   
`;


export const Logo = styled(Image)`
  width: 100px;
  height: 100px;
  object-fit: contain;
`;


export const Navigation = styled.div`
  display: flex;
  align-items: center;
  gap: 32px;

  a {
    font-size: 16px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.foreground};
    transition: color 0.2s ease;

    &:hover {
      color: ${({ theme }) => theme.colors.brand.emerald[60]};
    }


    &:focus-visible {
      outline: none;
      border-radius: ${theme.radius.md};

      box-shadow:
        0 0 0 3px ${theme.colors.focus.assistant},
        0 0 0 6px ${theme.colors.focus.indicator};
    }   
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

export const ContactButton = styled(Link)`
  background: ${({ theme }) => theme.colors.brand.emerald[70]};
  color: white !important;
  padding: 12px 24px;
  border-radius: ${({ theme }) => theme.radius.full};
  font-weight: 800 !important;

  &:hover {
    background: ${({ theme }) => theme.colors.brand.emerald[60]};
  }
`;


export const MobileMenuButton = styled.button`
  display: none;
  width: 42px;
  height: 42px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: ${({ theme }) => theme.colors.brand.emerald[70]};
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 5px;

  span {
    width: 24px;
    height: 2px;
    border-radius: 2px;
    background: currentColor;
    transition: transform 0.2s ease;
  }

  &[aria-expanded="true"] span:first-child {
    transform: translateY(7px) rotate(45deg);
  }

  &[aria-expanded="true"] span:nth-child(2) {
    opacity: 0;
  }

  &[aria-expanded="true"] span:last-child {
    transform: translateY(-7px) rotate(-45deg);
  }


  &:focus-visible {
    outline: none;
    border-radius: ${theme.radius.md};

    box-shadow:
      0 0 0 3px ${theme.colors.focus.assistant},
      0 0 0 6px ${theme.colors.focus.indicator};
  }   


  @media (max-width: 768px) {
    display: flex;
  }
`;

export const MobileNavigation = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px 24px 28px;
  background: ${({ theme }) => theme.colors.background};
  border-top: 1px solid ${({ theme }) => theme.colors.system.gray[20]};

  a {
    color: ${({ theme }) => theme.colors.foreground};
    font-size: 1rem;
    font-weight: 700;
    text-decoration: none;

    &:focus-visible {
      outline: none;
      border-radius: ${theme.radius.md};

      box-shadow:
        0 0 0 3px ${theme.colors.focus.assistant},
        0 0 0 6px ${theme.colors.focus.indicator};
    }   
  }
`;
