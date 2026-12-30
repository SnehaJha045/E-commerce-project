
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "E-commerce site",
  description: "Welcome to website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>My E-commerce Store</h1>

          <nav>
            <a href="/">Home</a>
            <a href="/products">Products</a>
            <a href="/about">About</a>
          </nav>
        </header>

        <main>
          {children}
        </main>

        <footer>
          <p>© 2026 My E-commerce Store. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}