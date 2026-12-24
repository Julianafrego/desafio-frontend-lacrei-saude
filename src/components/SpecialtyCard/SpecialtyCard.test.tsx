
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ThemeProvider from "@/styles/ThemeProvider";
import SpecialtyCard from "./SpecialtyCard";

describe("SpecialtyCard", () => {
  it("deve renderizar o card e expandir/recolher a descrição", async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <SpecialtyCard
          name="Psicologia Clínica"
          category="Psicologia"
          shortDescription="Acolhimento e cuidado com a saúde emocional."
          description="Atendimento terapêutico individual para trabalhar emoções e comportamentos."
          icon={<span>Ícone</span>}
        />
      </ThemeProvider>
    );

    const description = screen.getByText(
      "Atendimento terapêutico individual para trabalhar emoções e comportamentos."
    );

    expect(
      screen.getByRole("heading", { name: "Psicologia Clínica" })
    ).toBeInTheDocument();

    // Inicialmente, a descrição fica escondida.
    expect(description).not.toBeVisible();

    const expandButton = screen.getByRole("button", {
      name: "Saiba mais sobre Psicologia Clínica",
    });

    expect(expandButton).toHaveAttribute("aria-expanded", "false");

    // Expandir descrição.
    await user.click(expandButton);

    expect(description).toBeVisible();
    expect(expandButton).toHaveTextContent("Ver menos");
    expect(expandButton).toHaveAttribute("aria-expanded", "true");

    // Recolher descrição.
    await user.click(expandButton);

    expect(description).not.toBeVisible();
    expect(expandButton).toHaveTextContent("Saiba mais");
    expect(expandButton).toHaveAttribute("aria-expanded", "false");
  });
});
