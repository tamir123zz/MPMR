export const metadata = {
  title: "MPMR | Mongolian PUBG Mobile Ranking",
  description: "Mongolia PUBG Mobile Ranking System"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
