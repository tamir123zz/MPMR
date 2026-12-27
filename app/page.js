
"use client";

import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const [players, setPlayers] = useState([
    {
      rank: 1,
      name: "OWARI",
      team: "MONGOLIA",
      points: 9999,
      mvp: 12,
      tournaments: 8,
      wins: 15,
      bio: "Mongolian PUBG Mobile Player",
    },
    {
      rank: 2,
      name: "TAMIR",
      team: "MONGOLIA",
      points: 2300,
      mvp: 5,
      tournaments: 6,
      wins: 9,
      bio: "Mongolian PUBG Mobile Player",
    },
    {
      rank: 3,
      name: "KEZO",
      team: "MONGOLIA",
      points: 2100,
      mvp: 3,
      tournaments: 4,
      wins: 6,
      bio: "Mongolian PUBG Mobile Player",
    },
    {
      rank: 4,
      name: "POHUI",
      team: "MONGOLIA",
      points: 1950,
      mvp: 2,
      tournaments: 3,
      wins: 5,
      bio: "Mongolian PUBG Mobile Player",
    },
  ]);

  const [news, setNews] = useState([
    {
      title: "MPMR RANKING SYSTEM",
      description:
        "Монголын PUBG Mobile тоглогчдын чансааны систем.",
      date: "2026",
    },
  ]);

  const [newPlayer, setNewPlayer] = useState({
    name: "",
    team: "MONGOLIA",
    points: 100,
  });

  const [newNews, setNewNews] = useState({
    title: "",
    description: "",
  });

  const [editPoints, setEditPoints] = useState("");

  const categories = [
    "ALL PLAYERS",
    "TOURNAMENT TDM",
    "AMATEUR TDM",
    "BATTLE ROYALE",
  ];

  const linkStyle = {
    color: "#aaa",
    textDecoration: "none",
    fontSize: 14,
  };

  function addPlayer() {
    if (!newPlayer.name.trim()) return;

    setPlayers((prev) => [
      ...prev,
      {
        rank: prev.length + 1,
        name: newPlayer.name.toUpperCase(),
        team: newPlayer.team,
        points: Number(newPlayer.points),
        mvp: 0,
        tournaments: 0,
        wins: 0,
        bio: "Mongolian PUBG Mobile Player",
      },
    ]);

    setNewPlayer({
      name: "",
      team: "MONGOLIA",
      points: 100,
    });
  }

  function deletePlayer(name) {
    setPlayers((prev) =>
      prev
        .filter((player) => player.name !== name)
        .map((player, index) => ({
          ...player,
          rank: index + 1,
        }))
    );

    if (selectedPlayer?.name === name) {
      setSelectedPlayer(null);
    }
  }

  function updatePoints(name, points) {
    setPlayers((prev) =>
      prev.map((player) =>
        player.name === name
          ? { ...player, points: Number(points) }
          : player
      )
    );
  }

  function addNews() {
    if (!newNews.title.trim()) return;

    setNews((prev) => [
      {
        title: newNews.title,
        description: newNews.description,
        date: new Date().getFullYear(),
      },
      ...prev,
    ]);

    setNewNews({
      title: "",
      description: "",
    });
  }

  const inputStyle = {
    background: "#080808",
    color: "white",
    border: "1px solid #333",
    padding: 12,
    width: "100%",
    boxSizing: "border-box",
    marginBottom: 12,
  };

  const buttonStyle = {
    background: "#e63946",
    color: "white",
    border: "none",
    padding: "12px 20px",
    cursor: "pointer",
    fontWeight: "bold",
  };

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
          borderBottom: "1px solid #222",
          flexWrap: "wrap",
          gap: 20,
        }}
      >
        <a
          href="#home"
          style={{
            textDecoration: "none",
            color: "white",
          }}
        >
          <h2 style={{ margin: 0, letterSpacing: 3 }}>
            <span style={{ color: "#e63946" }}>M</span>PMR
          </h2>
        </a>

        <div
          style={{
            display: "flex",
            gap: 25,
            flexWrap: "wrap",
          }}
        >
          <a href="#home" style={linkStyle}>
            HOME
          </a>

          <a href="#rankings" style={linkStyle}>
            RANKINGS
          </a>

          <a href="#tournaments" style={linkStyle}>
            TOURNAMENTS
          </a>

          <a href="#news" style={linkStyle}>
            NEWS
          </a>

          <a href="#about" style={linkStyle}>
            ABOUT
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "#111",
            border: "1px solid #333",
            color: "white",
            padding: "10px 16px",
            fontSize: 20,
            cursor: "pointer",
          }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* CATEGORY MENU */}

      {menuOpen && (
        <section
          style={{
            background: "#111",
            padding: "35px 8%",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(220px,1fr))",
              gap: 15,
            }}
          >
            {categories.map((item) => (
              <a
                key={item}
                href="#rankings"
                onClick={() => setMenuOpen(false)}
                style={{
                  background: "#080808",
                  border: "1px solid #252525",
                  padding: 25,
                  textDecoration: "none",
                  color: "white",
                }}
              >
                <p style={{ color: "#e63946" }}>
                  MPMR CATEGORY
                </p>

                <h3>{item}</h3>

                <p style={{ color: "#777" }}>
                  PLAYER RANKINGS →
                </p>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* HOME */}

      <section
        id="home"
        style={{
          padding: "100px 8%",
          background:
            "linear-gradient(110deg,#111,#080808 70%)",
        }}
      >
        <p
          style={{
            color: "#e63946",
            letterSpacing: 4,
            fontSize: 12,
          }}
        >
          MONGOLIAN PUBG MOBILE
        </p>

        <h1
          style={{
            fontSize: "clamp(42px,7vw,80px)",
            lineHeight: 1.1,
          }}
        >
          THE OFFICIAL
          <br />
          <span style={{ color: "#e63946" }}>
            RANKING SYSTEM
          </span>
        </h1>

        <p
          style={{
            color: "#999",
            maxWidth: 500,
            lineHeight: 1.8,
          }}
        >
          Монголын PUBG Mobile тоглогчдын ур чадвар,
          амжилт, чансааг нэг дор.
        </p>

        <a
          href="#rankings"
          style={{
            display: "inline-block",
            marginTop: 25,
            padding: "16px 28px",
            background: "#e63946",
            color: "white",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          EXPLORE RANKINGS →
        </a>
      </section>

      {/* RANKING */}

      <section id="rankings" style={{ padding: "70px 8%" }}>
        <p
          style={{
            color: "#e63946",
            letterSpacing: 3,
          }}
        >
          MONGOLIA LEADERBOARD
        </p>

        <h2 style={{ fontSize: 35 }}>
          TOP PLAYERS
        </h2>

        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: 500,
            }}
          >
            <thead>
              <tr style={{ color: "#777", textAlign: "left" }}>
                <th style={{ padding: 18 }}>RANK</th>
                <th>PLAYER</th>
                <th>TEAM</th>
                <th>POINTS</th>
              </tr>
            </thead>

            <tbody>
              {players
                .slice()
                .sort((a, b) => b.points - a.points)
                .map((player, index) => (
                  <tr
                    key={player.name}
                    style={{
                      background: "#111",
                      borderTop: "1px solid #222",
                    }}
                  >
                    <td style={{ padding: 20, color: "#e63946" }}>
                      #{index + 1}
                    </td>

                    <td>
                      <button
                        onClick={() => {
                          setSelectedPlayer(player);
                          setEditPoints(String(player.points));
                        }}
                        style={{
                          background: "transparent",
                          border: "none",
                          color: "white",
                          fontWeight: "bold",
                          cursor: "pointer",
                          fontSize: 15,
                        }}
                      >
                        {player.name} ↗
                      </button>
                    </td>

                    <td style={{ color: "#999" }}>
                      {player.team}
                    </td>

                    <td style={{ fontWeight: "bold" }}>
                      {player.points}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        <p style={{ color: "#555", fontSize: 12 }}>
          DEMO DATA — NOT OFFICIAL PLAYER RESULTS
        </p>
      </section>

      {/* PLAYER PROFILE */}

      {selectedPlayer && (
        <section
          style={{
            padding: "70px 8%",
            background: "#111",
            borderTop: "1px solid #333",
          }}
        >
          <button
            onClick={() => setSelectedPlayer(null)}
            style={{
              background: "transparent",
              color: "#999",
              border: "1px solid #333",
              padding: 12,
              cursor: "pointer",
            }}
          >
            ← BACK TO RANKING
          </button>

          <p
            style={{
              color: "#e63946",
              letterSpacing: 3,
              marginTop: 35,
            }}
          >
            PLAYER PROFILE
          </p>

          <h1
            style={{
              fontSize: "clamp(40px,7vw,70px)",
              margin: "15px 0",
            }}
          >
            {selectedPlayer.name}
          </h1>

          <p style={{ color: "#999" }}>
            {selectedPlayer.team}
          </p>

          <p style={{ color: "#777" }}>
            {selectedPlayer.bio}
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(180px,1fr))",
              gap: 15,
              marginTop: 35,
            }}
          >
            {[
              ["REGION RANK", "#" + selectedPlayer.rank],
              ["RANK POINTS", selectedPlayer.points],
              ["MVP AWARDS", selectedPlayer.mvp],
              ["TOURNAMENTS", selectedPlayer.tournaments],
              ["MATCH WINS", selectedPlayer.wins],
            ].map(([label, value]) => (
              <div
                key={label}
                style={{
                  background: "#080808",
                  border: "1px solid #252525",
                  padding: 25,
                }}
              >
                <p style={{ color: "#777", fontSize: 12 }}>
                  {label}
                </p>

                <h2 style={{ color: "#e63946" }}>
                  {value}
                </h2>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* NEWS */}

      <section
        id="news"
        style={{
          padding: "70px 8%",
          background: "#111",
        }}
      >
        <p style={{ color: "#e63946", letterSpacing: 3 }}>
          LATEST UPDATES
        </p>

        <h2 style={{ fontSize: 35 }}>
          NEWS & ANNOUNCEMENTS
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(250px,1fr))",
            gap: 15,
          }}
        >
          {news.map((item, index) => (
            <div
              key={index}
              style={{
                background: "#080808",
                border: "1px solid #252525",
                padding: 25,
              }}
            >
              <p style={{ color: "#e63946", fontSize: 12 }}>
                MPMR NEWS / {item.date}
              </p>

              <h3>{item.title}</h3>

              <p style={{ color: "#888", lineHeight: 1.7 }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TOURNAMENTS */}

      <section
        id="tournaments"
        style={{
          padding: "60px 8%",
        }}
      >
        <p style={{ color: "#e63946", letterSpacing: 3 }}>
          COMPETITIVE SCENE
        </p>

        <h2 style={{ fontSize: 35 }}>
          TOURNAMENTS
        </h2>

        <p style={{ color: "#888" }}>
          Монголын PUBG Mobile тэмцээнүүдийн чансаа,
          үр дүн болон тоглогчдын амжилт.
        </p>
      </section>

      {/* ADMIN DASHBOARD */}

      <section
        style={{
          padding: "40px 8%",
          borderTop: "1px solid #222",
        }}
      >
        <button
          onClick={() => setAdminOpen(!adminOpen)}
          style={buttonStyle}
        >
          {adminOpen ? "CLOSE ADMIN PANEL" : "ADMIN DASHBOARD ⚙"}
        </button>

        {adminOpen && (
          <div
            style={{
              marginTop: 35,
              padding: 30,
              background: "#111",
              border: "1px solid #333",
            }}
          >
            <p style={{ color: "#e63946", letterSpacing: 3 }}>
              MPMR MANAGEMENT
            </p>

            <h2>ADMIN DASHBOARD</h2>

            {/* ADD PLAYER */}

            <h3>ADD PLAYER</h3>

            <input
              style={inputStyle}
              placeholder="Player Name"
              value={newPlayer.name}
              onChange={(e) =>
                setNewPlayer({
                  ...newPlayer,
                  name: e.target.value,
                })
              }
            />

            <input
              style={inputStyle}
              placeholder="Team"
              value={newPlayer.team}
              onChange={(e) =>
                setNewPlayer({
                  ...newPlayer,
                  team: e.target.value,
                })
              }
            />

            <input
              style={inputStyle}
              type="number"
              placeholder="Ranking Points"
              value={newPlayer.points}
              onChange={(e) =>
                setNewPlayer({
                  ...newPlayer,
                  points: e.target.value,
                })
              }
            />

            <button onClick={addPlayer} style={buttonStyle}>
              + ADD PLAYER
            </button>

            {/* MANAGE PLAYERS */}

            <h3 style={{ marginTop: 45 }}>
              MANAGE PLAYERS
            </h3>

            {players.map((player) => (
              <div
                key={player.name}
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: 12,
                  padding: 15,
                  background: "#080808",
                  borderBottom: "1px solid #222",
                }}
              >
                <strong style={{ flex: 1 }}>
                  {player.name}
                </strong>

                <input
                  type="number"
                  value={player.points}
                  onChange={(e) =>
                    updatePoints(player.name, e.target.value)
                  }
                  style={{
                    ...inputStyle,
                    width: 120,
                    margin: 0,
                  }}
                />

                <button
                  onClick={() => deletePlayer(player.name)}
                  style={{
                    background: "#7d1d25",
                    color: "white",
                    border: "none",
                    padding: 12,
                    cursor: "pointer",
                  }}
                >
                  DELETE
                </button>
              </div>
            ))}

            {/* ADD NEWS */}

            <h3 style={{ marginTop: 45 }}>
              PUBLISH NEWS
            </h3>

            <input
              style={inputStyle}
              placeholder="News Title"
              value={newNews.title}
              onChange={(e) =>
                setNewNews({
                  ...newNews,
                  title: e.target.value,
                })
              }
            />

            <textarea
              style={{
                ...inputStyle,
                minHeight: 120,
              }}
              placeholder="News Description"
              value={newNews.description}
              onChange={(e) =>
                setNewNews({
                  ...newNews,
                  description: e.target.value,
                })
              }
            />

            <button onClick={addNews} style={buttonStyle}>
              PUBLISH NEWS
            </button>
          </div>
        )}
      </section>

      {/* ABOUT */}

      <section
        id="about"
        style={{
          padding: "70px 8%",
          textAlign: "center",
        }}
      >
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

      {/* FOOTER */}

      <footer
        style={{
          padding: 25,
          borderTop: "1px solid #222",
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
