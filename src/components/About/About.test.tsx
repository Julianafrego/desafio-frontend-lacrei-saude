
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import ThemeProvider from "@/styles/ThemeProvider";
import About from "./About";

describe("About", () => {
  it("deve renderizar o título principal", () => {
    render(
      <ThemeProvider>
        <About />
      </ThemeProvider>
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Cuidar também é acolher.",
      })
    ).toBeInTheDocument();
  });

  it("deve renderizar todo o conteúdo institucional", () => {
    render(
      <ThemeProvider>
        <About />
      </ThemeProvider>
    );

    expect(
      screen.getByText(
        /Acreditamos que toda pessoa merece receber atendimento em saúde com respeito e acolhimento./
      )
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        /A Lacrei Saúde promove conexões entre pessoas LGBTQIAPN\+ e profissionais de saúde qualificados/
      )
    ).toBeInTheDocument();
  });

  it("deve renderizar a imagem com texto alternativo e dimensões corretas", () => {
    render(
      <ThemeProvider>
        <About />
      </ThemeProvider>
    );

    const image = screen.getByRole("img", {
      name: /Psicóloga e paciente mulher conversando.*círculo organizado sobre a psicóloga/,
    });

    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("width", "736");
    expect(image).toHaveAttribute("height", "736");

    expect(image.getAttribute("src")).toContain("conversa.webp");
  });
});
