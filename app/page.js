
"use client";

import { useState, useEffect } from "react";

const DEFAULT_PLAYERS = [
  { name: "OWARI", points: 9850, wins: 156, losses: 32, team: "OWARI", country: "MONGOLIA", tournaments: 24, gameId: "", bio: "MPMR TOP PLAYER" },
  { name: "TAMIR", points: 8720, wins: 134, losses: 45, team: "MPMR", country: "MONGOLIA", tournaments: 21, gameId: "", bio: "MPMR FOUNDER" },
  { name: "KEZO", points: 7940, wins: 118, losses: 51, team: "MONGOLIA", country: "MONGOLIA", tournaments: 19, gameId: "", bio: "" },
  { name: "POHUI", points: 7250, wins: 105, losses: 48, team: "MONGOLIA", country: "MONGOLIA", tournaments: 17, gameId: "", bio: "" },
  { name: "VEXA2K", points: 6810, wins: 98, losses: 55, team: "MONGOLIA", country: "MONGOLIA", tournaments: 16, gameId: "", bio: "" },
  { name: "isEIIEVEN", points: 6240, wins: 89, losses: 62, team: "MONGOLIA", country: "MONGOLIA", tournaments: 15, gameId: "", bio: "" },
  { name: "MIKOZZ", points: 5790, wins: 82, losses: 58, team: "MONGOLIA", country: "MONGOLIA", tournaments: 14, gameId: "", bio: "" },
  { name: "EMI", points: 5180, wins: 73, losses: 65, team: "MONGOLIA", country: "MONGOLIA", tournaments: 13, gameId: "", bio: "" },
  { name: "OP", points: 4620, wins: 64, losses: 71, team: "MONGOLIA", country: "MONGOLIA", tournaments: 12, gameId: "", bio: "" },
  { name: "MGLKILLER", points: 4150, wins: 59, losses: 76, team: "MONGOLIA", country: "MONGOLIA", tournaments: 11, gameId: "", bio: "" },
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

const EMPTY_FORM = {
  name: "",
  team: "MONGOLIA",
  country: "MONGOLIA",
  points: 1000,
  wins: 0,
  losses: 0,
  tournaments: 0,
  gameId: "",
  bio: "",
};

export default function Home() {
  const [page, setPage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedName, setSelectedName] = useState(null);
  const [players, setPlayers] = useState(DEFAULT_PLAYERS);
  const [loaded, setLoaded] = useState(false);

  const [admin, setAdmin] = useState(false);
  const [pin, setPin] = useState("");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState(EMPTY_FORM);

  const [matchPlayer, setMatchPlayer] = useState("");
  const [matchResult, setMatchResult] = useState("win");

  const red = "#e63946";
  const muted = "#969696";
  const border = "1px solid #292929";

  const inputStyle = {
    width: "100%",
    padding: 14,
    background: "#090909",
    border: "1px solid #333",
    color: "white",
    fontSize: 14,
    boxSizing: "border-box",
    borderRadius: 7,
    outline: "none",
  };

  const buttonStyle = {
    background: "#151515",
    border: border,
    color: "white",
    padding: "13px 18px",
    cursor: "pointer",
    fontSize: 13,
    borderRadius: 7,
  };

  // LOAD SAVED DATA

  useEffect(() => {
    try {
      const saved = localStorage.getItem("mpmr_players");

      if (saved) {
        setPlayers(JSON.parse(saved));
      }
    } catch (e) {
      console.error("MPMR DATA ERROR", e);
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

  // LIVE PROFILE DATA
  // Admin зассан мэдээлэл Profile дээр автоматаар харагдана.

  const selectedPlayer = rankedPlayers.find(
    (p) => p.name === selectedName
  );

  function navigate(target) {
    setPage(target);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openPlayer(player) {
    setSelectedName(player.name);
    setPage("profile");
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ADMIN LOGIN

  function loginAdmin() {
    if (pin === "MPMR2026") {
      setAdmin(true);
      setPage("admin");
      setPin("");
      setMessage("");
    } else {
      setMessage("WRONG ADMIN PASSWORD");
    }
  }

  // ADD OR EDIT PLAYER

  function savePlayer() {
    if (!form.name.trim()) {
      alert("PLAYER NAME REQUIRED");
      return;
    }

    const newName = form.name.trim();

    if (
      players.some(
        (p) =>
          p.name.toLowerCase() === newName.toLowerCase() &&
          p.name !== editing
      )
    ) {
      alert("PLAYER ALREADY EXISTS");
      return;
    }

    const updated = {
      ...form,
      name: newName,
      team: form.team.trim(),
      country: form.country.trim(),
      points: Math.max(0, Number(form.points) || 0),
      wins: Math.max(0, Number(form.wins) || 0),
      losses: Math.max(0, Number(form.losses) || 0),
      tournaments: Math.max(0, Number(form.tournaments) || 0),
      gameId: form.gameId.trim(),
      bio: form.bio.trim(),
    };

    if (editing) {
      setPlayers((prev) =>
        prev.map((p) => (p.name === editing ? updated : p))
      );

      if (selectedName === editing) {
        setSelectedName(newName);
      }

      setMessage("PLAYER PROFILE UPDATED");
    } else {
      setPlayers((prev) => [...prev, updated]);
      setMessage("PLAYER ADDED SUCCESSFULLY");
    }

    setEditing(null);
    setForm(EMPTY_FORM);
  }

  // EDIT PLAYER

  function editPlayer(player) {
    setEditing(player.name);

    setForm({
      name: player.name,
      team: player.team || "MONGOLIA",
      country: player.country || "MONGOLIA",
      points: player.points,
      wins: player.wins,
      losses: player.losses,
      tournaments: player.tournaments || 0,
      gameId: player.gameId || "",
      bio: player.bio || "",
    });

    setPage("admin");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // DELETE PLAYER

  function deletePlayer(name) {
    if (!confirm("DELETE PLAYER " + name + "?")) return;

    setPlayers((prev) => prev.filter((p) => p.name !== name));

    if (selectedName === name) {
      setSelectedName(null);
      setPage("rank");
    }

    setMessage("PLAYER DELETED");
  }

  // RECORD MATCH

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

    setMessage("MATCH RESULT SAVED");
    setMatchPlayer("");
  }

  // RESET

  function resetData() {
    if (!confirm("RESET ALL PLAYER DATA?")) return;

    setPlayers(DEFAULT_PLAYERS);
    setMessage("DEMO DATA RESET");
  }

  // RANKING CARD

  function PlayerCard({ player }) {
    const total = Number(player.wins) + Number(player.losses);

    const winRate =
      total > 0 ? ((Number(player.wins) / total) * 100).toFixed(1) : "0.0";

    return (
      <article className="player-card">
        <div className="player-rank">
          #{player.rank}
        </div>

        <div className="player-info">
          <button
            className="player-name"
            onClick={() => openPlayer(player)}
          >
            {player.name} <span>↗</span>
          </button>

          <p className="player-team">{player.team}</p>

          <div className="player-mini-stats">
            <span>W {player.wins}</span>
            <span>L {player.losses}</span>
            <span>{winRate}% WR</span>
          </div>
        </div>

        <div className="player-points">
          <strong>{Number(player.points).toLocaleString()}</strong>
          <span>POINTS</span>
        </div>
      </article>
    );
  }

  function RankingTable({ data }) {
    return (
      <>
        <div className="desktop-table">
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
                  <th>TEAM</th>
                  <th>POINTS</th>
                </tr>
              </thead>

              <tbody>
                {data.map((player) => (
                  <tr key={player.name} className="ranking-row">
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

                    <td style={{ fontWeight: "bold" }}>
                      {Number(player.points).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mobile-ranking">
          {data.map((player) => (
            <PlayerCard key={player.name} player={player} />
          ))}
        </div>
      </>
    );
  }

  function StatCard({ title, value }) {
    return (
      <div className="stat-card">
        <p>{title}</p>
        <h2>{value}</h2>
      </div>
    );
  }

  function PageTitle({ label, title, text }) {
    return (
      <div style={{ marginBottom: 35 }}>
        <p className="section-label">{label}</p>

        <h1 className="page-title">{title}</h1>

        {text && <p className="page-description">{text}</p>}
      </div>
    );
  }

  return (
    <main className="mpmr">
      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background: #080808;
        }

        button,
        input,
        select,
        textarea {
          font-family: Arial, sans-serif;
        }

        button {
          transition: background 0.2s, border 0.2s, transform 0.15s;
        }

        button:hover {
          filter: brightness(1.18);
        }

        .mpmr {
          background: #080808;
          color: #fff;
          min-height: 100vh;
          font-family: Arial, sans-serif;
          overflow-x: hidden;
        }

        .container {
          width: 100%;
          max-width: 1250px;
          margin: 0 auto;
          padding: 60px 6%;
        }

        .section-label {
          color: #e63946;
          letter-spacing: 3px;
          font-size: 11px;
          font-weight: bold;
        }

        .page-title {
          font-size: clamp(30px, 5vw, 48px);
          margin: 15px 0;
          letter-spacing: -1px;
        }

        .page-description {
          color: #929292;
          line-height: 1.8;
          max-width: 650px;
          font-size: 14px;
        }

        .ranking-row {
          background: #111;
          border-top: 1px solid #292929;
        }

        .ranking-row:hover {
          background: #191919;
        }

        .mobile-ranking {
          display: none;
        }

        .player-card {
          display: flex;
          align-items: center;
          gap: 12px;
          background: linear-gradient(120deg, #151515, #101010);
          border: 1px solid #292929;
          border-radius: 9px;
          padding: 15px 12px;
          margin-bottom: 10px;
          min-width: 0;
        }

        .player-rank {
          min-width: 35px;
          color: #e63946;
          font-size: 16px;
          font-weight: 900;
        }

        .player-info {
          flex: 1;
          min-width: 0;
        }

        .player-name {
          color: white;
          background: none;
          border: none;
          padding: 0;
          font-size: 14px;
          font-weight: bold;
          cursor: pointer;
          text-align: left;
          overflow-wrap: anywhere;
        }

        .player-name span {
          color: #e63946;
        }

        .player-team {
          color: #777;
          font-size: 10px;
          margin: 5px 0 8px;
        }

        .player-mini-stats {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          color: #aaa;
          font-size: 10px;
        }

        .player-points {
          text-align: right;
          min-width: 65px;
        }

        .player-points strong {
          display: block;
          color: white;
          font-size: 15px;
        }

        .player-points span {
          display: block;
          color: #777;
          font-size: 9px;
          margin-top: 5px;
          letter-spacing: 1px;
        }

        .stat-card {
          background: #121212;
          border: 1px solid #292929;
          padding: 20px;
          border-radius: 8px;
          min-width: 0;
        }

        .stat-card p {
          color: #929292;
          font-size: 11px;
        }

        .stat-card h2 {
          color: #e63946;
          font-size: clamp(22px, 5vw, 30px);
          overflow-wrap: anywhere;
        }

        .admin-box {
          background: #111;
          border: 1px solid #292929;
          padding: 24px;
          border-radius: 10px;
          margin-top: 25px;
        }

        .admin-form {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
          margin-top: 20px;
        }

        .admin-form .full {
          grid-column: 1 / -1;
        }

        .admin-label {
          display: block;
          color: #929292;
          font-size: 11px;
          margin-bottom: 8px;
        }

        .admin-input {
          width: 100%;
          background: #080808;
          border: 1px solid #333;
          color: white;
          padding: 13px;
          border-radius: 6px;
          font-size: 14px;
        }

        .admin-player {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          background: #111;
          border: 1px solid #292929;
          padding: 17px;
          border-radius: 8px;
          margin-top: 12px;
        }

        .red-button {
          background: #e63946;
          color: white;
          border: none;
          padding: 14px 18px;
          border-radius: 6px;
          cursor: pointer;
          font-weight: bold;
        }

        .secondary-button {
          background: #151515;
          color: white;
          border: 1px solid #292929;
          padding: 12px 15px;
          border-radius: 6px;
          cursor: pointer;
        }

        .profile-hero {
          background: radial-gradient(ellipse at 85% 20%, #351419, #101010 55%);
          padding: 35px;
          border: 1px solid #292929;
          border-radius: 12px;
          overflow-wrap: anywhere;
        }

        .profile-name {
          font-size: clamp(35px, 9vw, 65px);
          margin: 15px 0;
          overflow-wrap: anywhere;
        }

        .menu-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }

        .menu-button {
          background: #151515;
          border: 1px solid #292929;
          color: white;
          text-align: left;
          padding: 18px;
          border-radius: 7px;
          cursor: pointer;
        }

        .news-card,
        .tournament-card {
          background: #111;
          border: 1px solid #292929;
          padding: 24px;
          border-radius: 9px;
          margin-bottom: 15px;
        }

        @media (max-width: 700px) {
          .container {
            padding: 38px 5%;
          }

          .desktop-table {
            display: none;
          }

          .mobile-ranking {
            display: block;
          }

          .menu-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .admin-form {
            grid-template-columns: 1fr;
          }

          .admin-form .full {
            grid-column: auto;
          }

          .admin-box {
            padding: 18px;
          }

          .profile-hero {
            padding: 22px;
          }

          .player-card {
            padding: 13px 10px;
          }

          .player-mini-stats {
            gap: 6px;
          }

          .admin-player {
            align-items: flex-start;
          }

          .admin-player-actions {
            display: flex;
            width: 100%;
            gap: 8px;
          }

          .admin-player-actions button {
            flex: 1;
          }
        }

        @media (max-width: 360px) {
          .player-points {
            min-width: 55px;
          }

          .player-points strong {
            font-size: 13px;
          }

          .player-rank {
            min-width: 28px;
            font-size: 14px;
          }

          .player-name {
            font-size: 12px;
          }

          .player-mini-stats {
            font-size: 9px;
          }
        }
      `}</style>

      {/* NAVBAR */}

      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "18px 6%",
          borderBottom: border,
          background: "#0b0b0b",
          position: "sticky",
          top: 0,
          zIndex: 20,
        }}
      >
        <button
          onClick={() => navigate("home")}
          style={{
            background: "none",
            border: "none",
            color: "white",
            fontSize: 25,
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
            padding: "9px 14px",
          }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* MENU */}

      {menuOpen && (
        <section className="container" style={{ paddingTop: 25, paddingBottom: 25 }}>
          <p className="section-label">NAVIGATION</p>

          <div className="menu-grid">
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
                className="menu-button"
                onClick={() => navigate(target)}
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
              background:
                "radial-gradient(ellipse at 80% 20%, #351419, #151515 40%, #080808 80%)",
            }}
          >
            <div className="container" style={{ paddingTop: 80, paddingBottom: 80 }}>
              <p className="section-label">MONGOLIAN PUBG MOBILE</p>

              <h1
                style={{
                  fontSize: "clamp(38px, 8vw, 78px)",
                  lineHeight: 1.08,
                  letterSpacing: -2,
                }}
              >
                THE OFFICIAL
                <br />
                <span style={{ color: red }}>RANKING SYSTEM</span>
              </h1>

              <p className="page-description">
                Монголын PUBG Mobile тоглогчдын ур чадвар, амжилт, чансааг
                нэг дор.
              </p>

              <button
                className="red-button"
                style={{ marginTop: 20 }}
                onClick={() => navigate("rank")}
              >
                EXPLORE RANKINGS →
              </button>
            </div>
          </section>

          <section className="container">
            <p className="section-label">MONGOLIA LEADERBOARD</p>

            <h2 style={{ fontSize: 32 }}>TOP 10 PLAYERS</h2>

            <RankingTable data={rankedPlayers.slice(0, 10)} />

            <button
              onClick={() => navigate("rank")}
              style={{ ...buttonStyle, marginTop: 20 }}
            >
              VIEW ALL PLAYERS →
            </button>
          </section>

          <section className="container" style={{ background: "#101010" }}>
            <p className="section-label">LATEST UPDATES</p>

            <h2 style={{ fontSize: 32 }}>NEWS</h2>

            {NEWS.slice(0, 2).map((item) => (
              <article className="news-card" key={item.title}>
                <p style={{ color: red, fontSize: 11 }}>{item.date}</p>
                <h3>{item.title}</h3>
                <p style={{ color: muted, lineHeight: 1.7 }}>{item.text}</p>
              </article>
            ))}

            <button onClick={() => navigate("news")} style={buttonStyle}>
              ALL NEWS →
            </button>
          </section>
        </>
      )}

      {/* RANK */}

      {page === "rank" && (
        <section className="container">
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

          <p style={{ color: "#555", fontSize: 11, marginTop: 25 }}>
            RANK AUTOMATICALLY CALCULATED BY POINTS
          </p>
        </section>
      )}

      {/* PLAYER PROFILE */}

      {page === "profile" && selectedPlayer && (
        <section className="container">
          <button onClick={() => navigate("rank")} style={buttonStyle}>
            ← BACK TO RANKING
          </button>

          <div className="profile-hero" style={{ marginTop: 25 }}>
            <p className="section-label">MPMR PLAYER PROFILE</p>

            <h1 className="profile-name">{selectedPlayer.name}</h1>

            <p style={{ color: muted }}>
              {selectedPlayer.country} · {selectedPlayer.team}
            </p>

            <h2 style={{ color: red, fontSize: 38 }}>
              {Number(selectedPlayer.points).toLocaleString()} PTS
            </h2>

            <p style={{ color: muted }}>
              CURRENT RANK #{selectedPlayer.rank}
            </p>

            {selectedPlayer.bio && (
              <p style={{ color: "#ddd", lineHeight: 1.7 }}>
                {selectedPlayer.bio}
              </p>
            )}

            {selectedPlayer.gameId && (
              <p style={{ color: muted }}>
                PUBG ID: {selectedPlayer.gameId}
              </p>
            )}

            {admin && (
              <button
                className="red-button"
                style={{ marginTop: 15 }}
                onClick={() => editPlayer(selectedPlayer)}
              >
                EDIT PLAYER PROFILE
              </button>
            )}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 12,
              marginTop: 25,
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
                      Number(selectedPlayer.wins) +
                        Number(selectedPlayer.losses)
                    )) *
                  100
                ).toFixed(1) + "%"
              }
            />

            <StatCard title="TOURNAMENTS" value={selectedPlayer.tournaments || 0} />

            <StatCard title="CURRENT RANK" value={"#" + selectedPlayer.rank} />
          </div>

          <div style={{ marginTop: 35 }}>
            <h2>PLAYER INFORMATION</h2>

            <div style={{ color: muted, lineHeight: 2 }}>
              <p>Player: {selectedPlayer.name}</p>
              <p>Country: {selectedPlayer.country}</p>
              <p>Team: {selectedPlayer.team}</p>
              <p>Game ID: {selectedPlayer.gameId || "NOT SET"}</p>
              <p>Points: {selectedPlayer.points}</p>
              <p>Wins: {selectedPlayer.wins}</p>
              <p>Losses: {selectedPlayer.losses}</p>
            </div>
          </div>
        </section>
      )}

      {/* ADMIN LOGIN */}

      {page === "adminLogin" && (
        <section className="container" style={{ maxWidth: 600 }}>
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

          {message && (
            <p style={{ color: red, marginTop: 15 }}>{message}</p>
          )}

          <button
            className="red-button"
            style={{ width: "100%", marginTop: 15 }}
            onClick={loginAdmin}
          >
            LOGIN →
          </button>
        </section>
      )}

      {/* ADMIN PANEL */}

      {page === "admin" && admin && (
        <section className="container">
          <PageTitle
            label="MPMR MANAGEMENT"
            title="ADMIN PANEL"
            text="Manage players, profiles, rankings and match statistics."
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

          {message && (
            <p style={{ color: "#65d68a", marginTop: 20 }}>{message}</p>
          )}

          {/* ADD / EDIT PLAYER */}

          <div className="admin-box">
            <p className="section-label">PLAYER MANAGEMENT</p>

            <h2>{editing ? "EDIT PLAYER PROFILE" : "ADD NEW PLAYER"}</h2>

            <div className="admin-form">
              <div>
                <label className="admin-label">PLAYER NAME</label>

                <input
                  className="admin-input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div>
                <label className="admin-label">TEAM</label>

                <input
                  className="admin-input"
                  value={form.team}
                  onChange={(e) => setForm({ ...form, team: e.target.value })}
                />
              </div>

              <div>
                <label className="admin-label">COUNTRY</label>

                <input
                  className="admin-input"
                  value={form.country}
                  onChange={(e) =>
                    setForm({ ...form, country: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="admin-label">PUBG GAME ID</label>

                <input
                  className="admin-input"
                  value={form.gameId}
                  onChange={(e) => setForm({ ...form, gameId: e.target.value })}
                />
              </div>

              <div>
                <label className="admin-label">RANKING POINTS</label>

                <input
                  className="admin-input"
                  type="number"
                  value={form.points}
                  onChange={(e) => setForm({ ...form, points: e.target.value })}
                />
              </div>

              <div>
                <label className="admin-label">WINS</label>

                <input
                  className="admin-input"
                  type="number"
                  value={form.wins}
                  onChange={(e) => setForm({ ...form, wins: e.target.value })}
                />
              </div>

              <div>
                <label className="admin-label">LOSSES</label>

                <input
                  className="admin-input"
                  type="number"
                  value={form.losses}
                  onChange={(e) => setForm({ ...form, losses: e.target.value })}
                />
              </div>

              <div>
                <label className="admin-label">TOURNAMENTS</label>

                <input
                  className="admin-input"
                  type="number"
                  value={form.tournaments}
                  onChange={(e) =>
                    setForm({ ...form, tournaments: e.target.value })
                  }
                />
              </div>

              <div className="full">
                <label className="admin-label">PLAYER PROFILE DESCRIPTION</label>

                <textarea
                  className="admin-input"
                  rows={4}
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  placeholder="PLAYER INFORMATION / ACHIEVEMENTS"
                />
              </div>

              <button className="red-button full" onClick={savePlayer}>
                {editing ? "SAVE PROFILE CHANGES" : "ADD PLAYER +"}
              </button>

              {editing && (
                <button
                  className="secondary-button full"
                  onClick={() => {
                    setEditing(null);
                    setForm(EMPTY_FORM);
                  }}
                >
                  CANCEL EDIT
                </button>
              )}
            </div>
          </div>

          {/* RECORD MATCH */}

          <div className="admin-box">
            <p className="section-label">MATCH MANAGEMENT</p>

            <h2>RECORD MATCH</h2>

            <p style={{ color: muted, fontSize: 12 }}>
              Win: +25 points | Loss: -10 points
            </p>

            <div style={{ display: "grid", gap: 15, marginTop: 20 }}>
              <select
                className="admin-input"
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
                className="admin-input"
                value={matchResult}
                onChange={(e) => setMatchResult(e.target.value)}
              >
                <option value="win">WIN</option>
                <option value="loss">LOSS</option>
              </select>

              <button className="red-button" onClick={recordMatch}>
                SAVE MATCH RESULT
              </button>
            </div>
          </div>

          {/* MANAGE PLAYERS */}

          <div style={{ marginTop: 35 }}>
            <p className="section-label">PLAYER DATABASE</p>

            <h2>MANAGE PLAYERS ({players.length})</h2>

            {rankedPlayers.map((p) => (
              <div className="admin-player" key={p.name}>
                <div>
                  <h3 style={{ margin: 0 }}>
                    <span style={{ color: red }}>#{p.rank}</span> {p.name}
                  </h3>

                  <p style={{ color: muted, fontSize: 12 }}>
                    {p.points} PTS · W {p.wins} · L {p.losses}
                  </p>
                </div>

                <div className="admin-player-actions">
                  <button
                    className="secondary-button"
                    onClick={() => editPlayer(p)}
                  >
                    EDIT
                  </button>

                  <button
                    className="secondary-button"
                    style={{ color: red }}
                    onClick={() => deletePlayer(p.name)}
                  >
                    DELETE
                  </button>

                  <button
                    className="secondary-button"
                    onClick={() => openPlayer(p)}
                  >
                    PROFILE
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            className="secondary-button"
            style={{ color: red, marginTop: 30 }}
            onClick={resetData}
          >
            RESET DEMO DATA
          </button>
        </section>
      )}

      {/* NEWS */}

      {page === "news" && (
        <section className="container">
          <PageTitle
            label="MPMR NEWS"
            title="NEWS & UPDATES"
            text="PUBG Mobile-ийн мэдээ болон MPMR системийн шинэчлэлт."
          />

          {NEWS.map((item) => (
            <article className="news-card" key={item.title}>
              <p style={{ color: red, fontSize: 12 }}>{item.date}</p>
              <h2>{item.title}</h2>
              <p style={{ color: muted, lineHeight: 1.8 }}>{item.text}</p>
            </article>
          ))}
        </section>
      )}

      {/* TOURNAMENT */}

      {page === "tournament" && (
        <section className="container">
          <PageTitle
            label="COMPETITIVE SCENE"
            title="TOURNAMENTS"
            text="Монголын PUBG Mobile тэмцээнүүд."
          />

          {TOURNAMENTS.map((item) => (
            <article className="tournament-card" key={item.name}>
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
        <section className="container">
          <PageTitle
            label="MPMR TEAM"
            title="ADMINISTRATORS"
            text="MPMR ranking системийг хөгжүүлж буй баг."
          />

          <div className="menu-grid">
            {ADMINS.map((item) => (
              <article className="news-card" key={item.name}>
                <p className="section-label">MPMR ADMIN</p>
                <h2>{item.name}</h2>
                <p style={{ color: muted }}>{item.role}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ABOUT */}

      {page === "about" && (
        <section className="container" style={{ textAlign: "center" }}>
          <p className="section-label">ABOUT THE PROJECT</p>

          <h1 style={{ fontSize: 60 }}>MPMR</h1>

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
          fontSize: 11,
        }}
      >
        © 2026 MPMR — MONGOLIAN PUBG MOBILE RANKING
      </footer>
    </main>
  );
}
