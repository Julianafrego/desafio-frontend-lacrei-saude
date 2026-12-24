
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import ThemeProvider from "@/styles/ThemeProvider";
import Footer from "./Footer";

describe("Footer", () => {
  it("deve renderizar a identificação da Lacrei Saúde e sua descrição", () => {
    render(
      <ThemeProvider>
        <Footer />
      </ThemeProvider>
    );

    expect(
      screen.getByRole("link", {
        name: "Lacrei Saúde - Página inicial",
      })
    ).toHaveAttribute("href", "/");

    expect(
      screen.getByText(/Um espaço para cuidar de você com atenção, respeito e acolhimento./)
    ).toBeInTheDocument();
  });

  it("deve apresentar os avisos institucionais", () => {
    render(
      <ThemeProvider>
        <Footer />
      </ThemeProvider>
    );

    expect(
      screen.getByText(/Todos os direitos reservados./)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Projeto conceitual desenvolvido para fins demonstrativos./)
    ).toBeInTheDocument();
  });
});
