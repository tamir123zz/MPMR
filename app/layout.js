export const metadata = {
  title: "MPMR | Mongolian PUBG Mobile Ranking",
  description: "Mongolian PUBG Mobile Ranking System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#080808", color: "white" }}>
        {children}
      </body>
    </html>
  );
}
