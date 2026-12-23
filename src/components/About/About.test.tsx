import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import ThemeProvider from "@/styles/ThemeProvider";
import About from "./About";

describe("About", () => {
  it("deve renderizar a imagem com o texto alternativo correto", () => {
    render(
      <ThemeProvider>
        <About />
      </ThemeProvider>
    );

    const image = screen.getByRole("img", {
      name: /Psicóloga e paciente mulher conversando sentadas em poltronas azuis. Acima das duas, um emaranhado de linhas sobre a paciente se transforma em um círculo organizado sobre a psicóloga./
    });

    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("width", "736");
    expect(image).toHaveAttribute("height", "736");
    
    expect(image.getAttribute("src")).toContain("/_next/image");
    expect(image.getAttribute("src")).toContain("conversa.jpg");
  });
});