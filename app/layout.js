export const metadata = { title: "Node.js test page", robots: { index: false, follow: false } };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", margin: "4rem" }}>{children}</body>
    </html>
  );
}
