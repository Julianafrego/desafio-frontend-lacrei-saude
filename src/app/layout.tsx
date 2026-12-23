import type { Metadata } from "next";
import StyledComponentsRegistry from '@/lib/registry';
import { Nunito } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/styles/ThemeProvider";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});


export const metadata: Metadata = {
  title: "Lacrei Saúde | Cuidado que acolhe",
  description: "Um espaço de acolhimento, respeito e cuidado com a saúde.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-br" className={`${nunito.variable}`}>
      <body>
        <StyledComponentsRegistry>
          <ThemeProvider>
            <a href="#main-content" className="skip-link">
              Pular para o conteúdo principal
            </a>
            <Header />
            {children}
            <Footer/>
          </ThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
