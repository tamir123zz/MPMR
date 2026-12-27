
export default function Home() {
  const players = [
    { rank: 1, name: "PLAYER 01", team: "MONGOLIA", points: 2500 },
    { rank: 2, name: "PLAYER 02", team: "MONGOLIA", points: 2300 },
    { rank: 3, name: "PLAYER 03", team: "MONGOLIA", points: 2100 },
    { rank: 4, name: "PLAYER 04", team: "MONGOLIA", points: 1950 },
    { rank: 5, name: "PLAYER 05", team: "MONGOLIA", points: 1800 },
  ];

  const linkStyle = {
    color: "#aaa",
    textDecoration: "none",
    fontSize: 14,
  };

  return (
    <main style={{
      background: "#080808",
      color: "white",
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",
    }}>

      {/* NAVBAR */}
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "22px 8%",
        borderBottom: "1px solid #222",
        flexWrap: "wrap",
        gap: 20,
      }}>
        <h2 style={{ margin: 0, letterSpacing: 3 }}>
          <span style={{ color: "#e63946" }}>M</span>PMR
        </h2>

        <div style={{
          display: "flex",
          gap: 25,
          flexWrap: "wrap",
        }}>
          <a href="#home" style={linkStyle}>HOME</a>
          <a href="#rankings" style={linkStyle}>RANKINGS</a>
          <a href="#tournaments" style={linkStyle}>TOURNAMENTS</a>
          <a href="#about" style={linkStyle}>ABOUT</a>
        </div>

        <a href="#rankings" style={{
          background: "#e63946",
          padding: "10px 20px",
          color: "white",
          textDecoration: "none",
          fontWeight: "bold",
          fontSize: 13,
        }}>
          VIEW RANKING
        </a>
      </nav>

      {/* HERO */}
      <section id="home" style={{
        padding: "100px 8%",
        background: "linear-gradient(110deg, #111 0%, #080808 70%)",
      }}>
        <p style={{
          color: "#e63946",
          letterSpacing: 4,
          fontSize: 12,
          fontWeight: "bold",
        }}>
          MONGOLIAN PUBG MOBILE
        </p>

        <h1 style={{
          fontSize: "clamp(42px, 7vw, 80px)",
          margin: "20px 0",
          lineHeight: 1.1,
        }}>
          THE OFFICIAL<br />
          <span style={{ color: "#e63946" }}>RANKING SYSTEM</span>
        </h1>

        <p style={{
          color: "#999",
          fontSize: 17,
          maxWidth: 500,
          lineHeight: 1.8,
        }}>
          Монголын PUBG Mobile тоглогчдын ур чадвар,
          амжилт, чансааг нэг дор.
        </p>

        <a href="#rankings" style={{
          display: "inline-block",
          marginTop: 25,
          padding: "16px 28px",
          background: "#e63946",
          color: "white",
          textDecoration: "none",
          fontWeight: "bold",
        }}>
          EXPLORE RANKINGS →
        </a>
      </section>

      {/* CATEGORIES */}
      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 15,
        padding: "30px 8%",
      }}>
        {["ALL PLAYERS", "TOURNAMENT TDM", "AMATEUR TDM", "BATTLE ROYALE"].map((item) => (
          <div key={item} style={{
            background: "#111",
            border: "1px solid #252525",
            padding: 25,
          }}>
            <p style={{ color: "#e63946", fontSize: 12 }}>MPMR CATEGORY</p>
            <h3>{item}</h3>
            <p style={{ color: "#777", fontSize: 13 }}>PLAYER RANKINGS →</p>
          </div>
        ))}
      </section>

      {/* RANKINGS */}
      <section id="rankings" style={{ padding: "70px 8%" }}>
        <p style={{ color: "#e63946", letterSpacing: 3, fontSize: 12 }}>
          MONGOLIA LEADERBOARD
        </p>

        <h2 style={{ fontSize: 35 }}>TOP PLAYERS</h2>

        <div style={{ overflowX: "auto" }}>
          <table style={{
            width: "100%",
            borderCollapse: "collapse",
            minWidth: 500,
          }}>
            <thead>
              <tr style={{ color: "#777", textAlign: "left" }}>
                <th style={{ padding: 18 }}>RANK</th>
                <th>PLAYER</th>
                <th>REGION</th>
                <th>POINTS</th>
              </tr>
            </thead>

            <tbody>
              {players.map((player) => (
                <tr key={player.rank} style={{
                  background: "#111",
                  borderTop: "1px solid #222",
                }}>
                  <td style={{ padding: 20, color: "#e63946" }}>
                    #{player.rank}
                  </td>
                  <td style={{ fontWeight: "bold" }}>{player.name}</td>
                  <td style={{ color: "#999" }}>{player.team}</td>
                  <td style={{ fontWeight: "bold" }}>{player.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p style={{ color: "#555", fontSize: 12 }}>
          DEMO DATA — NOT OFFICIAL PLAYER RESULTS
        </p>
      </section>

      {/* TOURNAMENTS */}
      <section id="tournaments" style={{
        padding: "60px 8%",
        background: "#111",
      }}>
        <p style={{ color: "#e63946", letterSpacing: 3 }}>
          COMPETITIVE SCENE
        </p>
        <h2 style={{ fontSize: 35 }}>TOURNAMENTS</h2>
        <p style={{ color: "#888" }}>
          Монголын PUBG Mobile тэмцээнүүдийн чансаа,
          үр дүн болон тоглогчдын амжилт.
        </p>
      </section>

      {/* ABOUT */}
      <section id="about" style={{
        padding: "70px 8%",
        textAlign: "center",
      }}>
        <h2>MPMR</h2>
        <p style={{ color: "#999" }}>
          Mongolian PUBG Mobile Ranking System
        </p>
        <h3 style={{ letterSpacing: 4 }}>
          TAMIR <span style={{ color: "#e63946" }}>×</span> OWARI
        </h3>
        <p style={{ color: "#555", fontSize: 12 }}>
          BUILT FOR THE MONGOLIAN PUBG MOBILE COMMUNITY
        </p>
      </section>

      <footer style={{
        padding: 25,
        borderTop: "1px solid #222",
        textAlign: "center",
        color: "#555",
        fontSize: 12,
      }}>
        © 2026 MPMR — MONGOLIAN PUBG MOBILE RANKING
      </footer>

    </main>
  );
}

