'use client';

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  HeaderContainer,
  LogoLink,
  Logo,
  Navigation,
  ContactButton,
  MobileMenuButton,
  MobileNavigation,
} from "./styles";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <HeaderContainer>
      <nav aria-label="Navegação principal">
        <LogoLink href="/" aria-label="Lacrei Saúde - Página inicial">
          <Logo src="/images/logo.webp" alt="Lacrei Saúde" width={2000} height={2000} sizes="150px" preload/>
        </LogoLink>

        <Navigation>
          <Link href="/">Início</Link>
          <Link href="/#especialidades">Especialidades</Link>
          <ContactButton href="/contact">Contate-nos</ContactButton>
        </Navigation>

        <MobileMenuButton
          type="button"
          ref={menuButtonRef}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </MobileMenuButton>       
      </nav>
        {menuOpen && (
        <MobileNavigation
          id="mobile-navigation"
          aria-label="Navegação mobile"
        >
          <Link href="/" onClick={closeMenu}>Início</Link>
          <Link href="/#especialidades" onClick={closeMenu}>
            Especialidades
          </Link>
          <Link href="/contact" onClick={closeMenu}>
            Contate-nos
          </Link>
        </MobileNavigation>
      )}
    </HeaderContainer>
  );
}