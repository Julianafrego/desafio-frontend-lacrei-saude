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
        name: "Lacrei Saúde - Página inicial",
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

  it("deve fechar o menu mobile ao pressionar Escape", async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <Header />
      </ThemeProvider>
    );

    // Localiza o botão pelo atributo aria-label.
    const menuButton = document.querySelector(
      'button[aria-label="Abrir menu"]'
    ) as HTMLButtonElement;

    expect(menuButton).toBeTruthy();

    await user.click(menuButton);

    expect(
      screen.getByRole("navigation", { name: "Navegação mobile" })
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");

    expect(
      screen.queryByRole("navigation", { name: "Navegação mobile" })
    ).not.toBeInTheDocument();

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(menuButton).toHaveFocus();
  });
});
