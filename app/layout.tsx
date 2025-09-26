import type { Metadata } from "next";
import "./globals.css"
import { Inter, Poppins} from "next/font/google";
import DotGrid from "./components/DotGrid/DotGrid";
import { twMerge } from "tailwind-merge";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "700"],
})


export const metadata: Metadata = {
  title: "My Portofolio",
  description: "Created by Tarsisius Risto Ardianto",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={twMerge(inter.className, poppins.className,"text-white antialiased")}>
        {children}
      </body>
    </html>
  );
}
