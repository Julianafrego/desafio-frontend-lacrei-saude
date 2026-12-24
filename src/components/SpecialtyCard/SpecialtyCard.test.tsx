import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ThemeProvider from "@/styles/ThemeProvider";
import SpecialtyCard from "./SpecialtyCard";

describe("SpecialtyCard", () => {
    it("deve renderizar o card com as informações corretas", async () => {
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

       expect(
        screen.getByRole("heading", { name: "Psicologia Clínica" })
        ).toBeInTheDocument();

        expect(
        screen.getByText(
            "Atendimento terapêutico individual para trabalhar emoções e comportamentos."
        )
        ).not.toBeVisible();

        const expandButton = screen.getByRole("button", {
        name: "Saiba mais sobre Psicologia Clínica",
        });

        await user.click(expandButton);

        expect(
        screen.getByText(
            "Atendimento terapêutico individual para trabalhar emoções e comportamentos."
        )
        ).not.toBeVisible();

        expect(expandButton).toHaveTextContent("Ver menos");
        expect(expandButton).toHaveAttribute("aria-expanded", "true");

        await user.click(expandButton);

        expect(
        screen.queryByText(
            "Atendimento terapêutico individual para trabalhar emoções e comportamentos."
        )
        ).not.toBeInTheDocument();

        expect(expandButton).toHaveTextContent("Saiba mais");
        expect(expandButton).toHaveAttribute("aria-expanded", "false");
    });
    });