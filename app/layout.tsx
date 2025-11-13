import "./globals.css";
import { Poppins } from "next/font/google";
import type { ReactNode } from "react";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"] });

export const metadata = {
  title: "VyomGarud | UAV Systems",
  description: "Precision-engineered drone systems built for mission success.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${poppins.className} bg-[#0d0d0d] text-white`}>
        {children}
      </body>
    </html>
  );
}
