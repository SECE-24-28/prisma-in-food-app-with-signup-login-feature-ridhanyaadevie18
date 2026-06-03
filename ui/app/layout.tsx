import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "./CartContext";
import { AuthProvider } from "./auth/AuthContext";
import Navbar from "./Navbar";

export const metadata: Metadata = {
  title: "Swiggy",
  description: "Order food online",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <CartProvider>
            <Navbar />
            {children}
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
