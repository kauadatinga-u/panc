import { Geist, Geist_Mono } from "next/font/google";
import Menu from "@/components/Menu";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "PANC",
  description: "Sistema de gestÃ£o de produtos, vendas e usuÃ¡rios.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Menu />
        {children}
      </body>
    </html>
  );
}