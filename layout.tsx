import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "RevisaPRO - Sua Plataforma de Estudos",
  description: "Sua plataforma completa de estudos para o ENEM e vestibulares.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body>
        <header>
          <div className="container">
            <h1><Link href="/">RevisaPRO 🚀</Link></h1>
            <nav>
              <Link href="/">Início</Link>
              <Link href="#">Sobre</Link>
              <Link href="#">Contato</Link>
            </nav>
          </div>
        </header>
        
        <main className="container">
          {children}
        </main>

        <footer>
          <div className="container">
            <p>&copy; 2025 RevisaPRO. Todos os direitos reservados.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}