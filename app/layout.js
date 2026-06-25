import "./globals.css";

export const metadata = {
  title: "Merkato Store",
  description: "Modern E-Commerce Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}