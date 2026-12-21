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
      name: "Psicologa e Paciente mulher conversando",
    });

    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "/images/conversa.jpg");
  });
});