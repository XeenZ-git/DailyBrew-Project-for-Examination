import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daily Brew — Coffee Shop in Petropavlovsk",
  description:
    "Interactive menu of the Daily Brew coffee shop: filter drinks and pastries, see ingredients, add items to a demo basket and reserve a table.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
