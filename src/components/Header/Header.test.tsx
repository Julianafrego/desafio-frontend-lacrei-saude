import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ThemeProvider from "@/styles/ThemeProvider";
import Header from "./Header";

describe("Header", () => {
  it("deve renderizar os links de navegação", () => {
    render(
    <ThemeProvider>
        <Header />
    </ThemeProvider>
    );

    const navigation = screen.getByRole("navigation", {
      name: "Navegação principal",
    });

    expect(
      screen.getByRole("link", {
        name: "Abrigo de Si - Página inicial",
      })
    ).toHaveAttribute("href", "/");

    expect(
      within(navigation).getByRole("link", {
        name: "Início",
      })
    ).toHaveAttribute("href", "/");

    expect(
      within(navigation).getByRole("link", {
        name: "Especialidades",
      })
    ).toHaveAttribute("href", "/#especialidades");

    expect(
      within(navigation).getByRole("link", {
        name: "Contate-nos",
      })
    ).toHaveAttribute("href", "/contact");
  });

});
