'use client';

import { useState } from "react";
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

  return (
    <HeaderContainer>
      <nav aria-label="Navegação principal">
        <LogoLink href="/" aria-label="Abrigo de Si - Página inicial">
          <Logo src="/images/logo_abrigo_de_si.webp" alt="Abrigo de Si" width={2000} height={2000} sizes="150px" preload/>
        </LogoLink>

        <Navigation>
          <Link href="/">Início</Link>
          <Link href="/#especialidades">Especialidades</Link>
          <ContactButton href="/contact">Contate-nos</ContactButton>
        </Navigation>

        <MobileMenuButton
          type="button"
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