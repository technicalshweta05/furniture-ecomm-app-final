import "./globals.css";
import 'izitoast/dist/css/iziToast.min.css';
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";

import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";

export const metadata = {
  title: "Monsta Furniture",
  description: "Furniture Store",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>

        <WishlistProvider>

          <CartProvider>

            <Header />

            <main>{children}</main>

            <Footer />

          </CartProvider>

        </WishlistProvider>

      </body>
    </html>
  );
}