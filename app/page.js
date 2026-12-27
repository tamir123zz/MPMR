
"use client";

import { useState } from "react";

export default function Home() {
  const [page, setPage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  // MPMR TOP 10 PLAYERS — DEMO DATA
  const players = [
    {
      rank: 1,
      name: "OWARI",
      country: "MONGOLIA",
      points: 9850,
      wins: 156,
      losses: 32,
      tournaments: 24,
      team: "OWARI",
    },
    {
      rank: 2,
      name: "TAMIR",
      country: "MONGOLIA",
      points: 8720,
      wins: 134,
      losses: 45,
      tournaments: 21,
      team: "MPMR",
    },
    {
      rank: 3,
      name: "KEZO",
      country: "MONGOLIA",
      points: 7940,
      wins: 118,
      losses: 51,
      tournaments: 19,
      team: "MONGOLIA",
    },
    {
      rank: 4,
      name: "POHUI",
      country: "MONGOLIA",
      points: 7250,
      wins: 105,
      losses: 48,
      tournaments: 17,
      team: "MONGOLIA",
    },
    {
      rank: 5,
      name: "VEXA2K",
      country: "MONGOLIA",
      points: 6810,
      wins: 98,
      losses: 55,
      tournaments: 16,
      team: "MONGOLIA",
    },
    {
      rank: 6,
      name: "isEIIEVEN",
      country: "MONGOLIA",
      points: 6240,
      wins: 89,
      losses: 62,
      tournaments: 15,
      team: "MONGOLIA",
    },
    {
      rank: 7,
      name: "MIKOZZ",
      country: "MONGOLIA",
      points: 5790,
      wins: 82,
      losses: 58,
      tournaments: 14,
      team: "MONGOLIA",
    },
    {
      rank: 8,
      name: "EMI",
      country: "MONGOLIA",
      points: 5180,
      wins: 73,
      losses: 65,
      tournaments: 13,
      team: "MONGOLIA",
    },
    {
      rank: 9,
      name: "OP",
      country: "MONGOLIA",
      points: 4620,
      wins: 64,
      losses: 71,
      tournaments: 12,
      team: "MONGOLIA",
    },
    {
      rank: 10,
      name: "MGLKILLER",
      country: "MONGOLIA",
      points: 4150,
      wins: 59,
      losses: 76,
      tournaments: 11,
      team: "MONGOLIA",
    },
  ];

  const news = [
    {
      title: "MPMR RANKING SYSTEM",
      date: "2026.12.28",
      text: "Монголын PUBG Mobile тоглогчдын чансааны нэгдсэн систем.",
    },
    {
      title: "COMPETITIVE SCENE",
      date: "2026.12.28",
      text: "Монголын PUBG Mobile тэмцээнүүд болон тоглогчдын амжилтыг нэг дор харуулна.",
    },
    {
      title: "TOP 10 PLAYERS",
      date: "2026.12.28",
      text: "MPMR-ийн эхний 10 тоглогчийн жагсаалт болон профайл танилцуулга.",
    },
  ];

  const tournaments = [
    {
      name: "MPMR TDM OPEN",
      date: "2027.01.15",
      players: 32,
      status: "UPCOMING",
      mode: "TOURNAMENT TDM",
    },
    {
      name: "MPMR AMATEUR CUP",
      date: "2027.01.20",
      players: 16,
      status: "UPCOMING",
      mode: "AMATEUR TDM",
    },
  ];

  const admins = [
    {
      name: "TAMIR",
      role: "FOUNDER / DEVELOPER",
    },
    {
      name: "OWARI",
      role: "FOUNDER / DEVELOPER",
    },
  ];

  const red = "#e63946";
  const muted = "#888";
  const border = "1px solid #252525";

  const buttonStyle = {
    background: "#111",
    border: border,
    color: "white",
    padding: "12px 18px",
    cursor: "pointer",
    fontSize: 13,
    transition: "0.2s",
  };

  function navigate(target) {
    setPage(target);
    setSelectedPlayer(null);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openPlayer(player) {
    setSelectedPlayer(player);
    setPage("profile");
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function RankingTable({ data }) {
    return (
      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            minWidth: 500,
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr style={{ color: muted, textAlign: "left" }}>
              <th style={{ padding: 18 }}>RANK</th>
              <th>PLAYER</th>
              <th>COUNTRY</th>
              <th>POINTS</th>
            </tr>
          </thead>

          <tbody>
            {data.map((player) => (
              <tr
                key={player.name}
                style={{
                  background: "#111",
                  borderTop: border,
                }}
              >
                <td
                  style={{
                    padding: 20,
                    color: red,
                    fontWeight: "bold",
                  }}
                >
                  #{player.rank}
                </td>

                <td style={{ padding: 12 }}>
                  <button
                    onClick={() => openPlayer(player)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "white",
                      fontWeight: "bold",
                      cursor: "pointer",
                      fontSize: 15,
                    }}
                  >
                    {player.name} →
                  </button>
                </td>

                <td style={{ color: muted }}>
                  {player.country}
                </td>

                <td style={{ fontWeight: "bold" }}>
                  {player.points.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  function StatCard({ title, value }) {
    return (
      <div
        style={{
          background: "#111",
          border: border,
          padding: 25,
        }}
      >
        <p style={{ color: muted, fontSize: 12 }}>
          {title}
        </p>

        <h2 style={{ color: red, fontSize: 30 }}>
          {value}
        </h2>
      </div>
    );
  }

  function PageTitle({ label, title, text }) {
    return (
      <div style={{ marginBottom: 40 }}>
        <p
          style={{
            color: red,
            letterSpacing: 3,
            fontSize: 12,
          }}
        >
          {label}
        </p>

        <h1 style={{ fontSize: 42, margin: "15px 0" }}>
          {title}
        </h1>

        {text && (
          <p style={{ color: muted, lineHeight: 1.8 }}>
            {text}
          </p>
        )}
      </div>
    );
  }

  return (
    <main
      style={{
        background: "#080808",
        color: "white",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* NAVBAR */}

      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "22px 8%",
          borderBottom: border,
          flexWrap: "wrap",
          gap: 20,
        }}
      >
        <button
          onClick={() => navigate("home")}
          style={{
            background: "none",
            border: "none",
            color: "white",
            fontSize: 24,
            fontWeight: "bold",
            letterSpacing: 3,
            cursor: "pointer",
          }}
        >
          <span style={{ color: red }}>M</span>PMR
        </button>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            ...buttonStyle,
            fontSize: 22,
          }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* MENU */}

      {menuOpen && (
        <section
          style={{
            background: "#101010",
            padding: "35px 8%",
            borderBottom: border,
          }}
        >
          <p style={{ color: red, letterSpacing: 3 }}>
            NAVIGATION
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 12,
            }}
          >
            {[
              ["HOME", "home"],
              ["RANK", "rank"],
              ["NEWS", "news"],
              ["TOURNAMENT", "tournament"],
              ["ADMINS", "admins"],
              ["ABOUT", "about"],
            ].map(([name, target]) => (
              <button
                key={target}
                onClick={() => navigate(target)}
                style={{
                  ...buttonStyle,
                  textAlign: "left",
                  padding: 22,
                }}
              >
                {name} →
              </button>
            ))}
          </div>
        </section>
      )}

      {/* HOME PAGE */}

      {page === "home" && (
        <>
          <section
            style={{
              padding: "90px 8%",
              background:
                "linear-gradient(110deg, #151515, #080808 75%)",
            }}
          >
            <p
              style={{
                color: red,
                letterSpacing: 4,
                fontSize: 12,
              }}
            >
              MONGOLIAN PUBG MOBILE
            </p>

            <h1
              style={{
                fontSize: "clamp(40px, 7vw, 75px)",
                lineHeight: 1.1,
              }}
            >
              THE OFFICIAL
              <br />
              <span style={{ color: red }}>
                RANKING SYSTEM
              </span>
            </h1>

            <p
              style={{
                color: muted,
                maxWidth: 500,
                lineHeight: 1.8,
              }}
            >
              Монголын PUBG Mobile тоглогчдын ур чадвар,
              амжилт, чансааг нэг дор.
            </p>

            <button
              onClick={() => navigate("rank")}
              style={{
                background: red,
                border: "none",
                color: "white",
                padding: "16px 28px",
                marginTop: 20,
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              EXPLORE RANKINGS →
            </button>
          </section>

          {/* HOME RANKING */}

          <section style={{ padding: "60px 8%" }}>
            <p style={{ color: red, letterSpacing: 3 }}>
              MONGOLIA LEADERBOARD
            </p>

            <h2 style={{ fontSize: 35 }}>
              TOP 10 PLAYERS
            </h2>

            <RankingTable data={players} />

            <button
              onClick={() => navigate("rank")}
              style={{
                ...buttonStyle,
                marginTop: 25,
              }}
            >
              VIEW ALL PLAYERS →
            </button>
          </section>

          {/* HOME NEWS */}

          <section
            style={{
              padding: "60px 8%",
              background: "#111",
            }}
          >
            <p style={{ color: red, letterSpacing: 3 }}>
              LATEST UPDATES
            </p>

            <h2 style={{ fontSize: 35 }}>NEWS</h2>

            {news.slice(0, 2).map((item) => (
              <div
                key={item.title}
                style={{
                  padding: 25,
                  background: "#080808",
                  border: border,
                  marginBottom: 12,
                }}
              >
                <p style={{ color: red, fontSize: 12 }}>
                  {item.date}
                </p>

                <h3>{item.title}</h3>

                <p style={{ color: muted }}>
                  {item.text}
                </p>
              </div>
            ))}

            <button
              onClick={() => navigate("news")}
              style={buttonStyle}
            >
              ALL NEWS →
            </button>
          </section>
        </>
      )}

      {/* RANK PAGE */}

      {page === "rank" && (
        <section style={{ padding: "70px 8%" }}>
          <PageTitle
            label="MPMR RANKING"
            title="PLAYER RANKINGS"
            text="Монголын PUBG Mobile тоглогчдын нэгдсэн чансаа."
          />

          <RankingTable data={players} />

          <p style={{ color: "#555", fontSize: 12, marginTop: 25 }}>
            DEMO DATA — FICTIONAL PLAYER STATISTICS
          </p>
        </section>
      )}

      {/* PLAYER PROFILE PAGE */}

      {page === "profile" && selectedPlayer && (
        <section style={{ padding: "70px 8%" }}>
          <button
            onClick={() => navigate("rank")}
            style={buttonStyle}
          >
            ← BACK TO RANKING
          </button>

          <div
            style={{
              padding: "45px 0",
              borderBottom: border,
            }}
          >
            <p style={{ color: red, letterSpacing: 3 }}>
              MPMR PLAYER PROFILE
            </p>

            <h1 style={{ fontSize: 55 }}>
              {selectedPlayer.name}
            </h1>

            <p style={{ color: muted }}>
              {selectedPlayer.country} · RANK #
              {selectedPlayer.rank}
            </p>

            <h2 style={{ color: red, fontSize: 40 }}>
              {selectedPlayer.points.toLocaleString()} PTS
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 15,
              marginTop: 35,
            }}
          >
            <StatCard
              title="TOTAL WINS"
              value={selectedPlayer.wins}
            />

            <StatCard
              title="TOTAL LOSSES"
              value={selectedPlayer.losses}
            />

            <StatCard
              title="TOURNAMENTS"
              value={selectedPlayer.tournaments}
            />

            <StatCard
              title="RANK"
              value={"#" + selectedPlayer.rank}
            />
          </div>

          <h2 style={{ marginTop: 50 }}>
            PLAYER INFORMATION
          </h2>

          <div style={{ color: muted, lineHeight: 2 }}>
            <p>Player: {selectedPlayer.name}</p>
            <p>Country: {selectedPlayer.country}</p>
            <p>Team: {selectedPlayer.team}</p>
            <p>
              Ranking Points:{" "}
              {selectedPlayer.points.toLocaleString()}
            </p>
            <p>
              Win Rate:{" "}
              {(
                (selectedPlayer.wins /
                  (selectedPlayer.wins + selectedPlayer.losses)) *
                100
              ).toFixed(1)}
              %
            </p>
            <p>Matches Played: {selectedPlayer.wins + selectedPlayer.losses}</p>
          </div>
        </section>
      )}

      {/* NEWS PAGE */}

      {page === "news" && (
        <section style={{ padding: "70px 8%" }}>
          <PageTitle
            label="MPMR NEWS"
            title="NEWS & UPDATES"
            text="PUBG Mobile-ийн мэдээ, мэдээлэл болон MPMR системийн шинэчлэлт."
          />

          {news.map((item, index) => (
            <article
              key={index}
              style={{
                background: "#111",
                border: border,
                padding: 30,
                marginBottom: 20,
              }}
            >
              <p style={{ color: red, fontSize: 12 }}>
                {item.date}
              </p>

              <h2>{item.title}</h2>

              <p style={{ color: muted, lineHeight: 1.8 }}>
                {item.text}
              </p>
            </article>
          ))}
        </section>
      )}

      {/* TOURNAMENT PAGE */}

      {page === "tournament" && (
        <section style={{ padding: "70px 8%" }}>
          <PageTitle
            label="COMPETITIVE SCENE"
            title="TOURNAMENTS"
            text="Монголын PUBG Mobile тэмцээнүүдийн зар, оролцогчид болон үр дүн."
          />

          {tournaments.map((item, index) => (
            <article
              key={index}
              style={{
                background: "#111",
                border: border,
                padding: 30,
                marginBottom: 20,
              }}
            >
              <p style={{ color: red }}>
                {item.status}
              </p>

              <h2>{item.name}</h2>

              <p style={{ color: muted }}>
                MODE: {item.mode}
              </p>

              <p style={{ color: muted }}>
                DATE: {item.date}
              </p>

              <p style={{ color: muted }}>
                PARTICIPANTS: {item.players}
              </p>

              <p style={{ color: muted }}>
                Монголын PUBG Mobile тэмцээний мэдээлэл.
              </p>
            </article>
          ))}
        </section>
      )}

      {/* ADMINS PAGE */}

      {page === "admins" && (
        <section style={{ padding: "70px 8%" }}>
          <PageTitle
            label="MPMR TEAM"
            title="ADMINISTRATORS"
            text="MPMR ranking системийг хөгжүүлж, удирдаж буй баг."
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 20,
            }}
          >
            {admins.map((admin) => (
              <div
                key={admin.name}
                style={{
                  background: "#111",
                  border: border,
                  padding: 35,
                }}
              >
                <p style={{ color: red }}>
                  MPMR ADMIN
                </p>

                <h2 style={{ fontSize: 30 }}>
                  {admin.name}
                </h2>

                <p style={{ color: muted }}>
                  {admin.role}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ABOUT PAGE */}

      {page === "about" && (
        <section
          style={{
            padding: "100px 8%",
            textAlign: "center",
          }}
        >
          <p style={{ color: red, letterSpacing: 4 }}>
            ABOUT THE PROJECT
          </p>

          <h1 style={{ fontSize: 55 }}>
            MPMR
          </h1>

          <h2>
            Mongolian PUBG Mobile Ranking
          </h2>

          <p
            style={{
              color: muted,
              maxWidth: 650,
              margin: "30px auto",
              lineHeight: 2,
            }}
          >
            MPMR нь Монголын PUBG Mobile тоглогчдын
            ур чадвар, тэмцээний амжилт, оноо болон
            чансааг нэгдсэн байдлаар харуулах зорилготой
            ranking платформ юм.
          </p>

          <h2 style={{ letterSpacing: 5 }}>
            TAMIR
            <span style={{ color: red }}> × </span>
            OWARI
          </h2>

          <p style={{ color: muted }}>
            FOUNDERS & DEVELOPERS
          </p>
        </section>
      )}

      {/* FOOTER */}

      <footer
        style={{
          padding: 30,
          borderTop: border,
          textAlign: "center",
          color: "#555",
          fontSize: 12,
        }}
      >
        © 2026 MPMR — MONGOLIAN PUBG MOBILE RANKING
      </footer>
    </main>
  );
}
