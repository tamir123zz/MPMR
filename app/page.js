
"use client";

import { useState } from "react";

const categories = [
  {
    title: "ALL PLAYERS",
    description: "All player rankings",
    href: "#all-players",
  },
  {
    title: "TOURNAMENT TDM",
    description: "Tournament TDM rankings",
    href: "#tournament-tdm",
  },
  {
    title: "AMATEUR TDM",
    description: "Amateur TDM rankings",
    href: "#amateur-tdm",
  },
  {
    title: "BATTLE ROYALE",
    description: "Battle Royale rankings",
    href: "#battle-royale",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#080808",
        color: "white",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <header
        style={{
          height: "75px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 6%",
          borderBottom: "1px solid #222",
        }}
      >
        <a
          href="/"
          style={{
            color: "white",
            fontSize: "25px",
            fontWeight: "bold",
            textDecoration: "none",
            letterSpacing: "2px",
          }}
        >
          MPMR<span style={{ color: "#e63946" }}>.</span>
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "transparent",
            border: "1px solid #333",
            color: "white",
            fontSize: "26px",
            width: "48px",
            height: "45px",
            cursor: "pointer",
          }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </header>

      {menuOpen && (
        <nav
          style={{
            position: "absolute",
            right: "6%",
            top: "85px",
            width: "280px",
            background: "#111",
            border: "1px solid #333",
            zIndex: 10,
          }}
        >
          {categories.map((category, index) => (
            <a
              key={index}
              href={category.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block",
                padding: "22px",
                color: "white",
                textDecoration: "none",
                borderBottom: "1px solid #222",
                fontSize: "14px",
                fontWeight: "bold",
              }}
            >
              <span style={{ color: "#e63946" }}>0{index + 1}</span>
              {"  "}
              {category.title}
            </a>
          ))}
        </nav>
      )}

      <section
        style={{
          minHeight: "75vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "30px",
        }}
      >
        <p
          style={{
            color: "#e63946",
            letterSpacing: "5px",
            fontSize: "12px",
          }}
        >
          MONGOLIAN PUBG MOBILE RANKING
        </p>

        <h1
          style={{
            fontSize: "clamp(45px, 9vw, 100px)",
            fontWeight: "900",
            margin: "15px 0",
            letterSpacing: "-3px",
          }}
        >
          MPMR
        </h1>

        <p style={{ color: "#777", fontSize: "14px" }}>
          Mongolia's Competitive PUBG Mobile Ranking System
        </p>

        <div
          style={{
            width: "45px",
            height: "3px",
            background: "#e63946",
            marginTop: "30px",
          }}
        />

        <p
          style={{
            marginTop: "50px",
            color: "#555",
            fontSize: "12px",
            letterSpacing: "3px",
          }}
        >
          TAMIR × OWARI
        </p>
      </section>

      <footer
        style={{
          padding: "25px",
          textAlign: "center",
          borderTop: "1px solid #222",
          color: "#555",
          fontSize: "12px",
        }}
      >
        MPMR © 2026
      </footer>
    </main>
  );
}
