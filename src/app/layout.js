import { Archivo } from "next/font/google";
import StyledComponentsRegistry from "@/lib/registry";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["wdth"],
});

export const metadata = {
  title: "Age Calculator",
  description:
    "Enter a date of birth to see the exact age in years, months and days, plus the time until the next birthday.",
  authors: [{ name: "Mukesh Sharma", url: "https://mukesh-sharma.vercel.app/" }],
  creator: "Mukesh Sharma",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={archivo.className}>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
      </body>
    </html>
  );
}
