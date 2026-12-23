import Link from "next/link";

import {
  FooterContainer,
  FooterContent,
  FooterBrand,
  FooterDescription,
  FooterBottom,
  FooterCopyright,
} from "./styles";

export default function Footer() {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterBrand>
          <Link href="/" aria-label="Lacrei Saúde - Página inicial">
            Lacrei Saúde
          </Link>

          <FooterDescription>
            Um espaço para cuidar de você com atenção, 
            respeito e acolhimento.
          </FooterDescription>
        </FooterBrand>
      </FooterContent>

      <FooterBottom>
        <FooterCopyright>
          © {new Date().getFullYear()} Lacrei Saúde.
          Todos os direitos reservados.
        </FooterCopyright>

        <FooterCopyright>
          Projeto conceitual desenvolvido para fins demonstrativos.
        </FooterCopyright>
      </FooterBottom>
    </FooterContainer>
  );
}
