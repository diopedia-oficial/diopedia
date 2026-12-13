import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DIOPEDIA | Conocimiento y soluciones",
  description: "Conocimiento útil, soluciones prácticas y aprendizaje para todos."
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="es"><body>{children}</body></html>;
}
