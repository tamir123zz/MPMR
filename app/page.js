
"use client";

import { useState, useEffect } from "react";

const DEFAULT_PLAYERS = [
  { name: "OWARI", points: 9850, wins: 156, losses: 32, team: "OWARI" },
  { name: "TAMIR", points: 8720, wins: 134, losses: 45, team: "MPMR" },
  { name: "KEZO", points: 7940, wins: 118, losses: 51, team: "MONGOLIA" },
  { name: "POHUI", points: 7250, wins: 105, losses: 48, team: "MONGOLIA" },
  { name: "VEXA2K", points: 6810, wins: 98, losses: 55, team: "MONGOLIA" },
  { name: "isEIIEVEN", points: 6240, wins: 89, losses: 62, team: "MONGOLIA" },
  { name: "MIKOZZ", points: 5790, wins: 82, losses: 58, team: "MONGOLIA" },
  { name: "EMI", points: 5180, wins: 73, losses: 65, team: "MONGOLIA" },
  { name: "OP", points: 4620, wins: 64, losses: 71, team: "MONGOLIA" },
  { name: "MGLKILLER", points: 4150, wins: 59, losses: 76, team: "MONGOLIA" },
];

const NEWS = [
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
    text: "MPMR-ийн тоглогчдын жагсаалт болон профайл.",
  },
];

const TOURNAMENTS = [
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

const ADMINS = [
  { name: "TAMIR", role: "FOUNDER / DEVELOPER" },
  { name: "OWARI", role: "FOUNDER / DEVELOPER" },
];

export default function Home() {
  const [page, setPage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [players, setPlayers] = useState(DEFAULT_PLAYERS);
  const [loaded, setLoaded] = useState(false);

  const [admin, setAdmin] = useState(false);
  const [pin, setPin] = useState("");
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    team: "MONGOLIA",
    points: 1000,
    wins: 0,
    losses: 0,
  });

  const [editing, setEditing] = useState(null);
  const [matchPlayer, setMatchPlayer] = useState("");
  const [matchResult, setMatchResult] = useState("win");

  const red = "#e63946";
  const muted = "#929292";
  const border = "1px solid #262626";

  const inputStyle = {
    width: "100%",
    padding: 14,
    background: "#080808",
    border: "1px solid #333",
    color: "white",
    fontSize: 14,
    outline: "none",
    boxSizing: "border-box",
    borderRadius: 5,
  };

  const buttonStyle = {
    background: "#151515",
    border: border,
    color: "white",
    padding: "13px 18px",
    cursor: "pointer",
    fontSize: 13,
    borderRadius: 5,
  };

  // LOAD DATA
  useEffect(() => {
    try {
      const saved = localStorage.getItem("mpmr_players");

      if (saved) {
        setPlayers(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Player data load error", e);
    }

    setLoaded(true);
  }, []);

  // SAVE DATA
  useEffect(() => {
    if (loaded) {
      localStorage.setItem("mpmr_players", JSON.stringify(players));
    }
  }, [players, loaded]);

  // AUTO RANK
  const rankedPlayers = [...players]
    .sort((a, b) => Number(b.points) - Number(a.points))
    .map((player, index) => ({
      ...player,
      rank: index + 1,
    }));

  const filteredPlayers = rankedPlayers.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  function navigate(target) {
    setPage(target);
    setSelectedPlayer(null);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openPlayer(player) {
    setSelectedPlayer(player);
    setPage("profile");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ADMIN LOGIN
  function loginAdmin() {
    if (pin === "MPMR2026") {
      setAdmin(true);
      setPage("admin");
      setPin("");
    } else {
      alert("WRONG ADMIN PASSWORD");
    }
  }

  // ADD / EDIT PLAYER
  function savePlayer() {
    if (!form.name.trim()) {
      alert("PLAYER NAME REQUIRED");
      return;
    }

    if (editing) {
      setPlayers((prev) =>
        prev.map((p) =>
          p.name === editing
            ? {
                ...p,
                name: form.name.trim(),
                team: form.team.trim(),
                points: Number(form.points),
                wins: Number(form.wins),
                losses: Number(form.losses),
              }
            : p
        )
      );

      setEditing(null);
    } else {
      if (
        players.some(
          (p) => p.name.toLowerCase() === form.name.trim().toLowerCase()
        )
      ) {
        alert("PLAYER ALREADY EXISTS");
        return;
      }

      setPlayers((prev) => [
        ...prev,
        {
          name: form.name.trim(),
          team: form.team.trim(),
          points: Number(form.points),
          wins: Number(form.wins),
          losses: Number(form.losses),
        },
      ]);
    }

    setForm({
      name: "",
      team: "MONGOLIA",
      points: 1000,
      wins: 0,
      losses: 0,
    });
  }

  // EDIT
  function editPlayer(player) {
    setEditing(player.name);

    setForm({
      name: player.name,
      team: player.team,
      points: player.points,
      wins: player.wins,
      losses: player.losses,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // DELETE
  function deletePlayer(name) {
    if (!confirm("DELETE PLAYER " + name + "?")) return;

    setPlayers((prev) => prev.filter((p) => p.name !== name));
  }

  // MATCH RECORD
  function recordMatch() {
    if (!matchPlayer) {
      alert("SELECT PLAYER");
      return;
    }

    setPlayers((prev) =>
      prev.map((p) =>
        p.name === matchPlayer
          ? {
              ...p,
              wins: Number(p.wins) + (matchResult === "win" ? 1 : 0),
              losses: Number(p.losses) + (matchResult === "loss" ? 1 : 0),
              points: Math.max(
                0,
                Number(p.points) + (matchResult === "win" ? 25 : -10)
              ),
            }
          : p
      )
    );

    alert("MATCH RESULT SAVED");

    setMatchPlayer("");
  }

  // RESET DEMO
  function resetData() {
    if (!confirm("RESET ALL PLAYER DATA?")) return;

    setPlayers(DEFAULT_PLAYERS);
  }

  function RankingTable({ data }) {
    return (
      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            minWidth: 470,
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
                <td style={{ padding: 20, color: red, fontWeight: "bold" }}>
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

                <td style={{ color: muted }}>{player.team}</td>

                <td style={{ fontWeight: "bold", color: "#f1f1f1" }}>
                  {Number(player.points).toLocaleString()}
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
          borderRadius: 6,
        }}
      >
        <p style={{ color: muted, fontSize: 12 }}>{title}</p>

        <h2 style={{ color: red, fontSize: 30 }}>{value}</h2>
      </div>
    );
  }

  function PageTitle({ label, title, text }) {
    return (
      <div style={{ marginBottom: 40 }}>
        <p style={{ color: red, letterSpacing: 3, fontSize: 12 }}>
          {label}
        </p>

        <h1 style={{ fontSize: "clamp(30px, 6vw, 42px)", margin: "15px 0" }}>
          {title}
        </h1>

        {text && <p style={{ color: muted, lineHeight: 1.8 }}>{text}</p>}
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
          background: "#0b0b0b",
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
          <p style={{ color: red, letterSpacing: 3 }}>NAVIGATION</p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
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
              ["ADMIN PANEL", "adminLogin"],
            ].map(([name, target]) => (
              <button
                key={target}
                onClick={() => {
                  if (target === "adminLogin") {
                    navigate("adminLogin");
                  } else {
                    navigate(target);
                  }
                }}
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

      {/* HOME */}

      {page === "home" && (
        <>
          <section
            style={{
              padding: "90px 8%",
              background:
                "radial-gradient(ellipse at 80% 20%, #321419 0%, #151515 35%, #080808 75%)",
            }}
          >
            <p style={{ color: red, letterSpacing: 4, fontSize: 12 }}>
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
              <span style={{ color: red }}>RANKING SYSTEM</span>
            </h1>

            <p style={{ color: muted, maxWidth: 500, lineHeight: 1.8 }}>
              Монголын PUBG Mobile тоглогчдын ур чадвар, амжилт, чансааг нэг
              дор.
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
                borderRadius: 5,
              }}
            >
              EXPLORE RANKINGS →
            </button>
          </section>

          <section style={{ padding: "60px 8%" }}>
            <p style={{ color: red, letterSpacing: 3 }}>MONGOLIA LEADERBOARD</p>

            <h2 style={{ fontSize: 35 }}>TOP 10 PLAYERS</h2>

            <RankingTable data={rankedPlayers.slice(0, 10)} />

            <button
              onClick={() => navigate("rank")}
              style={{ ...buttonStyle, marginTop: 25 }}
            >
              VIEW ALL PLAYERS →
            </button>
          </section>

          <section style={{ padding: "60px 8%", background: "#101010" }}>
            <p style={{ color: red, letterSpacing: 3 }}>LATEST UPDATES</p>

            <h2 style={{ fontSize: 35 }}>NEWS</h2>

            {NEWS.slice(0, 2).map((item) => (
              <div
                key={item.title}
                style={{
                  padding: 25,
                  background: "#080808",
                  border: border,
                  marginBottom: 12,
                  borderRadius: 5,
                }}
              >
                <p style={{ color: red, fontSize: 12 }}>{item.date}</p>
                <h3>{item.title}</h3>
                <p style={{ color: muted }}>{item.text}</p>
              </div>
            ))}

            <button onClick={() => navigate("news")} style={buttonStyle}>
              ALL NEWS →
            </button>
          </section>
        </>
      )}

      {/* RANK */}

      {page === "rank" && (
        <section style={{ padding: "70px 8%" }}>
          <PageTitle
            label="MPMR RANKING"
            title="PLAYER RANKINGS"
            text="Монголын PUBG Mobile тоглогчдын нэгдсэн чансаа."
          />

          <input
            style={inputStyle}
            placeholder="SEARCH PLAYER..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div style={{ marginTop: 25 }}>
            <RankingTable data={filteredPlayers} />
          </div>
        </section>
      )}

      {/* PROFILE */}

      {page === "profile" && selectedPlayer && (
        <section style={{ padding: "70px 8%" }}>
          <button onClick={() => navigate("rank")} style={buttonStyle}>
            ← BACK TO RANKING
          </button>

          <div style={{ padding: "45px 0", borderBottom: border }}>
            <p style={{ color: red, letterSpacing: 3 }}>MPMR PLAYER PROFILE</p>

            <h1 style={{ fontSize: 55 }}>{selectedPlayer.name}</h1>

            <p style={{ color: muted }}>
              {selectedPlayer.team} · RANK #
              {rankedPlayers.findIndex((p) => p.name === selectedPlayer.name) + 1}
            </p>

            <h2 style={{ color: red, fontSize: 40 }}>
              {Number(selectedPlayer.points).toLocaleString()} PTS
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: 15,
              marginTop: 35,
            }}
          >
            <StatCard title="TOTAL WINS" value={selectedPlayer.wins} />
            <StatCard title="TOTAL LOSSES" value={selectedPlayer.losses} />
            <StatCard
              title="MATCHES"
              value={Number(selectedPlayer.wins) + Number(selectedPlayer.losses)}
            />
            <StatCard
              title="WIN RATE"
              value={
                (
                  (Number(selectedPlayer.wins) /
                    Math.max(
                      1,
                      Number(selectedPlayer.wins) + Number(selectedPlayer.losses)
                    )) *
                  100
                ).toFixed(1) + "%"
              }
            />
          </div>

          <h2 style={{ marginTop: 50 }}>PLAYER INFORMATION</h2>

          <div style={{ color: muted, lineHeight: 2 }}>
            <p>Player: {selectedPlayer.name}</p>
            <p>Team: {selectedPlayer.team}</p>
            <p>Ranking Points: {selectedPlayer.points}</p>
            <p>Wins: {selectedPlayer.wins}</p>
            <p>Losses: {selectedPlayer.losses}</p>
          </div>
        </section>
      )}

      {/* ADMIN LOGIN */}

      {page === "adminLogin" && (
        <section style={{ padding: "70px 8%", maxWidth: 600 }}>
          <PageTitle
            label="MPMR MANAGEMENT"
            title="ADMIN LOGIN"
            text="Administrator access only."
          />

          <input
            style={inputStyle}
            type="password"
            placeholder="ADMIN PASSWORD"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
          />

          <button
            onClick={loginAdmin}
            style={{
              background: red,
              border: "none",
              color: "white",
              padding: 16,
              marginTop: 15,
              cursor: "pointer",
              width: "100%",
              borderRadius: 5,
            }}
          >
            LOGIN →
          </button>
        </section>
      )}

      {/* ADMIN PANEL */}

      {page === "admin" && admin && (
        <section style={{ padding: "50px 6%" }}>
          <PageTitle
            label="MPMR MANAGEMENT"
            title="ADMIN PANEL"
            text="Manage players, rankings and match statistics."
          />

          <button
            onClick={() => {
              setAdmin(false);
              navigate("home");
            }}
            style={buttonStyle}
          >
            LOG OUT
          </button>

          {/* ADD PLAYER */}

          <div
            style={{
              background: "#111",
              border: border,
              padding: 25,
              borderRadius: 8,
              marginTop: 30,
            }}
          >
            <h2 style={{ color: red }}>
              {editing ? "EDIT PLAYER" : "ADD NEW PLAYER"}
            </h2>

            <div style={{ display: "grid", gap: 14, marginTop: 20 }}>
              <input
                style={inputStyle}
                placeholder="PLAYER NAME"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <input
                style={inputStyle}
                placeholder="TEAM"
                value={form.team}
                onChange={(e) => setForm({ ...form, team: e.target.value })}
              />

              <label style={{ color: muted }}>RANKING POINTS</label>

              <input
                style={inputStyle}
                type="number"
                value={form.points}
                onChange={(e) => setForm({ ...form, points: e.target.value })}
              />

              <label style={{ color: muted }}>WINS</label>

              <input
                style={inputStyle}
                type="number"
                value={form.wins}
                onChange={(e) => setForm({ ...form, wins: e.target.value })}
              />

              <label style={{ color: muted }}>LOSSES</label>

              <input
                style={inputStyle}
                type="number"
                value={form.losses}
                onChange={(e) => setForm({ ...form, losses: e.target.value })}
              />

              <button
                onClick={savePlayer}
                style={{
                  background: red,
                  color: "white",
                  border: "none",
                  padding: 16,
                  cursor: "pointer",
                  fontWeight: "bold",
                  borderRadius: 5,
                }}
              >
                {editing ? "SAVE CHANGES" : "ADD PLAYER +"}
              </button>

              {editing && (
                <button
                  onClick={() => {
                    setEditing(null);
                    setForm({
                      name: "",
                      team: "MONGOLIA",
                      points: 1000,
                      wins: 0,
                      losses: 0,
                    });
                  }}
                  style={buttonStyle}
                >
                  CANCEL EDIT
                </button>
              )}
            </div>
          </div>

          {/* RECORD MATCH */}

          <div
            style={{
              background: "#111",
              border: border,
              padding: 25,
              borderRadius: 8,
              marginTop: 25,
            }}
          >
            <h2 style={{ color: red }}>RECORD MATCH</h2>

            <p style={{ color: muted }}>
              Win: +25 points | Loss: -10 points
            </p>

            <div style={{ display: "grid", gap: 14, marginTop: 20 }}>
              <select
                style={inputStyle}
                value={matchPlayer}
                onChange={(e) => setMatchPlayer(e.target.value)}
              >
                <option value="">SELECT PLAYER</option>

                {rankedPlayers.map((p) => (
                  <option key={p.name} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>

              <select
                style={inputStyle}
                value={matchResult}
                onChange={(e) => setMatchResult(e.target.value)}
              >
                <option value="win">WIN</option>
                <option value="loss">LOSS</option>
              </select>

              <button
                onClick={recordMatch}
                style={{
                  background: red,
                  color: "white",
                  border: "none",
                  padding: 16,
                  cursor: "pointer",
                  borderRadius: 5,
                }}
              >
                SAVE MATCH RESULT
              </button>
            </div>
          </div>

          {/* MANAGE PLAYERS */}

          <div style={{ marginTop: 40 }}>
            <h2>MANAGE PLAYERS ({players.length})</h2>

            {rankedPlayers.map((p) => (
              <div
                key={p.name}
                style={{
                  background: "#111",
                  border: border,
                  padding: 18,
                  marginTop: 12,
                  borderRadius: 6,
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <div>
                  <h3 style={{ margin: 0 }}>
                    <span style={{ color: red }}>#{p.rank}</span> {p.name}
                  </h3>

                  <p style={{ color: muted, fontSize: 12 }}>
                    {p.points} PTS · W {p.wins} · L {p.losses}
                  </p>
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => editPlayer(p)} style={buttonStyle}>
                    EDIT
                  </button>

                  <button
                    onClick={() => deletePlayer(p.name)}
                    style={{
                      ...buttonStyle,
                      color: red,
                      border: "1px solid #542222",
                    }}
                  >
                    DELETE
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={resetData}
            style={{
              ...buttonStyle,
              color: red,
              marginTop: 30,
            }}
          >
            RESET DEMO DATA
          </button>
        </section>
      )}

      {/* NEWS */}

      {page === "news" && (
        <section style={{ padding: "70px 8%" }}>
          <PageTitle
            label="MPMR NEWS"
            title="NEWS & UPDATES"
            text="PUBG Mobile-ийн мэдээ болон MPMR системийн шинэчлэлт."
          />

          {NEWS.map((item, index) => (
            <article
              key={index}
              style={{
                background: "#111",
                border: border,
                padding: 30,
                marginBottom: 20,
                borderRadius: 5,
              }}
            >
              <p style={{ color: red, fontSize: 12 }}>{item.date}</p>
              <h2>{item.title}</h2>
              <p style={{ color: muted, lineHeight: 1.8 }}>{item.text}</p>
            </article>
          ))}
        </section>
      )}

      {/* TOURNAMENT */}

      {page === "tournament" && (
        <section style={{ padding: "70px 8%" }}>
          <PageTitle
            label="COMPETITIVE SCENE"
            title="TOURNAMENTS"
            text="Монголын PUBG Mobile тэмцээнүүд."
          />

          {TOURNAMENTS.map((item, index) => (
            <article
              key={index}
              style={{
                background: "#111",
                border: border,
                padding: 30,
                marginBottom: 20,
                borderRadius: 5,
              }}
            >
              <p style={{ color: red }}>{item.status}</p>
              <h2>{item.name}</h2>
              <p style={{ color: muted }}>MODE: {item.mode}</p>
              <p style={{ color: muted }}>DATE: {item.date}</p>
              <p style={{ color: muted }}>PARTICIPANTS: {item.players}</p>
            </article>
          ))}
        </section>
      )}

      {/* ADMINS */}

      {page === "admins" && (
        <section style={{ padding: "70px 8%" }}>
          <PageTitle
            label="MPMR TEAM"
            title="ADMINISTRATORS"
            text="MPMR ranking системийг хөгжүүлж буй баг."
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 20,
            }}
          >
            {ADMINS.map((admin) => (
              <div
                key={admin.name}
                style={{
                  background: "#111",
                  border: border,
                  padding: 35,
                  borderRadius: 5,
                }}
              >
                <p style={{ color: red }}>MPMR ADMIN</p>
                <h2 style={{ fontSize: 30 }}>{admin.name}</h2>
                <p style={{ color: muted }}>{admin.role}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ABOUT */}

      {page === "about" && (
        <section style={{ padding: "100px 8%", textAlign: "center" }}>
          <p style={{ color: red, letterSpacing: 4 }}>ABOUT THE PROJECT</p>

          <h1 style={{ fontSize: 55 }}>MPMR</h1>

          <h2>Mongolian PUBG Mobile Ranking</h2>

          <p
            style={{
              color: muted,
              maxWidth: 650,
              margin: "30px auto",
              lineHeight: 2,
            }}
          >
            MPMR нь Монголын PUBG Mobile тоглогчдын ур чадвар, тэмцээний
            амжилт, оноо болон чансааг нэгдсэн байдлаар харуулах зорилготой
            ranking платформ юм.
          </p>

          <h2 style={{ letterSpacing: 5 }}>
            TAMIR <span style={{ color: red }}>×</span> OWARI
          </h2>

          <p style={{ color: muted }}>FOUNDERS & DEVELOPERS</p>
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
