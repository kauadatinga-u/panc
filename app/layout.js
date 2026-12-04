import { Suspense } from "react";
import "./globals.css";
import Menu from "@/components/Menu";
 
export const metadata = {
  title: "PANC – Estoque e Vendas",
  description: "Controle de estoque e vendas de uma loja-restaurante de PANCs",
};
 
export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        {/* O menu depende do usuário logado; enquanto carrega, mostra a barra vazia */}
        <Suspense fallback={<header className="menu" />}>
          <Menu />
        </Suspense>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}