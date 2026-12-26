export default function Home() {
  return (
    <main style={{
      background: "#0b0b0f",
      color: "white",
      minHeight: "100vh",
      padding: "40px",
      fontFamily: "Arial"
    }}>
      <h1>MPMR</h1>
      <p>Mongolian PUBG Mobile Ranking</p>

      <h2>TOP PLAYERS</h2>

      <div style={{
        background: "#18181f",
        padding: "20px",
        borderRadius: "12px"
      }}>
        <h3>#1 TAMIR</h3>
        <p>Rating: 2500 ELO</p>
        <p>Country: Mongolia 🇲🇳</p>
      </div>
    </main>
  );
}
