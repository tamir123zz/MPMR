"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase =
  SUPABASE_URL && SUPABASE_KEY
    ? createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: { persistSession: false },
      })
    : null;

// ↓↓↓ ЭНД Supabase дээр үүсгэсэн админ имэйлээ бич ↓↓↓
const ADMIN_EMAIL = "misshankk@gmail.com";

// ↓↓↓ ХОЛБОО БАРИХ: линкээ "" дотор бичнэ. Хоосон бол харагдахгүй ↓↓↓
const CONTACTS = [
  { label: "INSTAGRAM", url: "https://www.instagram.com/tamiriushka" },
  { label: "TIKTOK", url: "https://www.tiktok.com/@tamir927k" },
];

// Level 1 = 100, Level 2 = 200 ... Level 10 = 1000, түүнээс дээш АЛТАН
const LEVEL_STEP = 100;
const GOLD_POINTS = 1100;
const getLevel = (points) => Math.min(10, Math.max(1, Math.floor(Number(points) / LEVEL_STEP)));

function LevelBadge({ points, size = 30 }) {
  // Алтан тэмдэг: титэм + онь (crosshair)
  if (Number(points) >= GOLD_POINTS) {
    return (
      <svg width={size * 1.15} height={size * 1.15} viewBox="0 0 48 48" role="img" aria-label="GOLD RANK" style={{ flexShrink: 0, filter: "drop-shadow(0 0 4px #ffc93c88)" }}>
        <path d="M24 2 44 13v22L24 46 4 35V13Z" fill="#2a2108" stroke="#ffc93c" strokeWidth="3" />
        <path d="M13 19l5 4 6-9 6 9 5-4-3 11H16Z" fill="#ffc93c" />
        <g stroke="#ffe08a" strokeWidth="2" fill="none">
          <circle cx="24" cy="36" r="4" />
          <path d="M24 30v3M24 39v3M18 36h3M27 36h3" />
        </g>
      </svg>
    );
  }
  const level = getLevel(points);
  const color = level <= 4 ? "#ffffff" : level <= 8 ? "#4aa8ff" : "#e63946";
  return (
    <span
      title={"LEVEL " + level}
      style={{ display: "inline-flex", flexShrink: 0, alignItems: "center", justifyContent: "center", width: size, height: size, borderRadius: size / 4, border: "2px solid " + color, color, background: color + "22", fontWeight: 900, fontSize: size * 0.45 }}
    >
      {level}
    </span>
  );
}

// ▲ өссөн, ▼ буурсан
function Trend({ player }) {
  const diff = player.prevRank ? player.prevRank - player.rank : 0;
  const color = diff > 0 ? "#65d68a" : diff < 0 ? "#e63946" : "#666";
  return (
    <span style={{ color, fontSize: 11, fontWeight: "bold", marginLeft: 6, whiteSpace: "nowrap" }}>
      {diff > 0 ? "▲" + diff : diff < 0 ? "▼" + -diff : "–"}
    </span>
  );
}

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
  points: 100,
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
  const [syncStatus, setSyncStatus] = useState("CONNECTING");

  const [admin, setAdmin] = useState(false);
  const [pin, setPin] = useState("");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState(EMPTY_FORM);
  const [matchPlayer, setMatchPlayer] = useState("");
  const [matchResult, setMatchResult] = useState("win");

  const [news, setNews] = useState([]);
  const [newsForm, setNewsForm] = useState({ title: "", text: "" });
  const [newsFile, setNewsFile] = useState(null);
  const [fileKey, setFileKey] = useState(0);
  const [posting, setPosting] = useState(false);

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

  const fetchPlayers = useCallback(async () => {
    if (!supabase) {
      setSyncStatus("SUPABASE NOT CONFIGURED");
      setLoaded(true);
      return;
    }

    try {
      const { data, error } = await supabase
        .from("mpmr_players")
        .select("name,data")
        .order("name");

      if (error) throw error;

      if (data && data.length > 0) {
        setPlayers(data.map((row) => ({ ...row.data, name: row.name })));
      } else {
        setPlayers(DEFAULT_PLAYERS);
      }

      setSyncStatus("LIVE DATABASE");
    } catch (e) {
      console.error("MPMR SUPABASE LOAD ERROR", e);
      setSyncStatus("DATABASE ERROR");
      setMessage("Database алдаа: " + e.message);
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    fetchPlayers();

    if (!supabase) return;

    const channel = supabase
      .channel("mpmr-player-live-updates")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "mpmr_players",
        },
        fetchPlayers
      )
      .subscribe();

    const interval = setInterval(fetchPlayers, 10000);

    return () => {
      clearInterval(interval);
      supabase.removeChannel(channel);
    };
  }, [fetchPlayers]);

  // LOG OUT дарахад Supabase-аас бас гарна
  useEffect(() => {
    if (!admin) supabase?.auth.signOut();
  }, [admin]);

  const fetchNews = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from("mpmr_news")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) console.error("MPMR NEWS LOAD ERROR", error);
    else setNews(data);
  }, []);

  useEffect(() => {
    fetchNews();
    const interval = setInterval(fetchNews, 30000);
    return () => clearInterval(interval);
  }, [fetchNews]);

  // Утасны том зургийг жижигрүүлнэ
  async function shrinkImage(file) {
    const img = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
    return new Promise((resolve, reject) =>
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Зураг боловсруулж чадсангүй"))), "image/jpeg", 0.85)
    );
  }

  async function publishNews() {
    if (!supabase) return alert("SUPABASE NOT CONFIGURED");
    if (!newsForm.title.trim()) return alert("ГАРЧИГ БИЧНЭ ҮҮ");
    setPosting(true);
    try {
      let image_url = null;
      let image_path = null;
      if (newsFile) {
        const blob = await shrinkImage(newsFile);
        image_path = Date.now() + ".jpg";
        const { error } = await supabase.storage
          .from("mpmr-news")
          .upload(image_path, blob, { contentType: "image/jpeg" });
        if (error) throw error;
        image_url = supabase.storage.from("mpmr-news").getPublicUrl(image_path).data.publicUrl;
      }
      const { error } = await supabase.from("mpmr_news").insert({
        title: newsForm.title.trim(),
        text: newsForm.text.trim(),
        image_url,
        image_path,
      });
      if (error) throw error;
      setNewsForm({ title: "", text: "" });
      setNewsFile(null);
      setFileKey((k) => k + 1);
      setMessage("МЭДЭЭ НИЙТЛЭГДЛЭЭ");
      fetchNews();
    } catch (e) {
      setMessage("Мэдээ нийтлэхэд алдаа: " + e.message);
      alert("Алдаа: " + e.message);
    } finally {
      setPosting(false);
    }
  }

  async function deleteNews(item) {
    if (!confirm("МЭДЭЭ УСТГАХ УУ? " + item.title)) return;
    const { error } = await supabase.from("mpmr_news").delete().eq("id", item.id);
    if (error) return alert("Алдаа: " + error.message);
    if (item.image_path) await supabase.storage.from("mpmr-news").remove([item.image_path]);
    fetchNews();
  }

  async function persistPlayers(nextPlayers) {
    if (!supabase) {
      setMessage("Supabase холболт хийгдээгүй байна.");
      return false;
    }

    setSyncStatus("SAVING...");

    // Байр өөрчлөгдсөн тоглогчийн өмнөх байрыг хадгална
    const order = (list) =>
      [...list].sort((a, b) => Number(b.points) - Number(a.points)).map((p) => p.name);
    const before = order(players);
    const after = order(nextPlayers);
    nextPlayers = nextPlayers.map((p) => {
      const old = before.indexOf(p.name);
      if (old >= 0 && old !== after.indexOf(p.name)) return { ...p, prevRank: old + 1 };
      return { ...p, prevRank: players.find((x) => x.name === p.name)?.prevRank };
    });

    try {
      const rows = nextPlayers.map((p) => ({
        name: p.name,
        data: p,
        updated_at: new Date().toISOString(),
      }));

      const { error } = await supabase
        .from("mpmr_players")
        .upsert(rows, { onConflict: "name" });

      if (error) throw error;

      setPlayers(nextPlayers);
      setSyncStatus("LIVE DATABASE");
      return true;
    } catch (e) {
      console.error("MPMR SAVE ERROR", e);
      setSyncStatus("SAVE ERROR");
      setMessage("Database-д хадгалахад алдаа гарлаа: " + e.message);
      return false;
    }
  }

  const rankedPlayers = [...players]
    .sort((a, b) => Number(b.points) - Number(a.points))
    .map((player, index) => ({
      ...player,
      rank: index + 1,
    }));

  const filteredPlayers = rankedPlayers.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const selectedPlayer = rankedPlayers.find(
    (p) => p.name === selectedName
  );

  // ?player=НЭР линкээр шууд профайл нээнэ
  useEffect(() => {
    function readUrl() {
      const name = new URLSearchParams(window.location.search).get("player");
      if (name) {
        setSelectedName(name);
        setPage("profile");
      } else {
        setPage((current) => (current === "profile" ? "home" : current));
      }
    }
    readUrl();
    window.addEventListener("popstate", readUrl);
    return () => window.removeEventListener("popstate", readUrl);
  }, []);

  async function sharePlayer(name) {
    const url = window.location.origin + "/?player=" + encodeURIComponent(name);
    try {
      if (navigator.share) {
        await navigator.share({ title: name + " | MPMR", url });
      } else {
        await navigator.clipboard.writeText(url);
        alert("ЛИНК ХУУЛАГДЛАА");
      }
    } catch (e) {
      if (e.name !== "AbortError") alert(url);
    }
  }

  function navigate(target) {
    window.history.pushState(null, "", window.location.pathname);
    setPage(target);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openPlayer(player) {
    window.history.pushState(null, "", "?player=" + encodeURIComponent(player.name));
    setSelectedName(player.name);
    setPage("profile");
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function loginAdmin() {
    if (!supabase) {
      setMessage("Supabase холболт хийгдээгүй байна.");
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: ADMIN_EMAIL,
      password: pin,
    });

    if (error) {
      setMessage("Нэвтрэх алдаа: " + error.message);
      return;
    }

    setAdmin(true);
    setPage("admin");
    setPin("");
    setMessage("");
  }


  async function savePlayer() {
    if (!form.name.trim()) return alert("PLAYER NAME REQUIRED");
    const newName = form.name.trim();
    if (players.some((p) => p.name.toLowerCase() === newName.toLowerCase() && p.name !== editing))
      return alert("PLAYER ALREADY EXISTS");
    const num = (v) => Math.max(0, Number(v) || 0);
    const updated = {
      ...form, name: newName,
      team: form.team.trim(), country: form.country.trim(),
      points: num(form.points), wins: num(form.wins), losses: num(form.losses), tournaments: num(form.tournaments),
      gameId: form.gameId.trim(), bio: form.bio.trim(),
    };
    const next = editing ? players.map((p) => (p.name === editing ? updated : p)) : [...players, updated];
    if (editing && editing !== newName && supabase) {
      const { error } = await supabase.from("mpmr_players").delete().eq("name", editing);
      if (error) return setMessage("Хуучин player нэрийг устгаж чадсангүй: " + error.message);
    }
    if (await persistPlayers(next)) {
      if (selectedName === editing) setSelectedName(newName);
      setMessage(editing ? "PLAYER PROFILE UPDATED — ALL VISITORS SYNCED" : "PLAYER ADDED SUCCESSFULLY");
    }
    setEditing(null);
    setForm(EMPTY_FORM);
  }

  function editPlayer(player) {
    setEditing(player.name);
    setForm({
      name: player.name, team: player.team || "MONGOLIA", country: player.country || "MONGOLIA",
      points: player.points, wins: player.wins, losses: player.losses,
      tournaments: player.tournaments || 0, gameId: player.gameId || "", bio: player.bio || "",
    });
    setPage("admin");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deletePlayer(name) {
    if (!confirm("DELETE PLAYER " + name + "?")) return;
    if (supabase) {
      const { error } = await supabase.from("mpmr_players").delete().eq("name", name);
      if (error) return setMessage("DELETE ERROR: " + error.message);
    }
    setPlayers(players.filter((p) => p.name !== name));
    if (selectedName === name) { setSelectedName(null); setPage("rank"); }
    setMessage("PLAYER DELETED — ALL VISITORS SYNCED");
  }

  async function recordMatch() {
    if (!matchPlayer) return alert("SELECT PLAYER");
    const win = matchResult === "win";
    const next = players.map((p) => p.name === matchPlayer ? {
      ...p,
      wins: Number(p.wins) + (win ? 1 : 0),
      losses: Number(p.losses) + (win ? 0 : 1),
      points: Math.max(0, Number(p.points) + (win ? 25 : -10)),
    } : p);
    if (await persistPlayers(next)) setMessage("MATCH RESULT SAVED — ALL VISITORS SYNCED");
    setMatchPlayer("");
  }

  async function resetData() {
    if (!confirm("RESET ALL PLAYER DATA?")) return;
    if (!supabase) { setPlayers(DEFAULT_PLAYERS); return setMessage("SUPABASE NOT CONFIGURED"); }
    const { error: deleteError } = await supabase.from("mpmr_players").delete().neq("name", "__never__");
    if (deleteError) return setMessage("RESET ERROR: " + deleteError.message);
    const { error } = await supabase.from("mpmr_players").upsert(DEFAULT_PLAYERS.map((p) => ({ name: p.name, data: p })));
    if (error) return setMessage("RESET ERROR: " + error.message);
    setPlayers(DEFAULT_PLAYERS);
    setMessage("DEMO DATA RESET — DATABASE SYNCED");
  }

  const winRate = (p) => ((Number(p.wins) / Math.max(1, Number(p.wins) + Number(p.losses))) * 100).toFixed(1);

  function PlayerCard({ player }) {
    return (
      <article className="player-card">
        <div className="player-rank">#{player.rank}<div><Trend player={player} /></div></div>
        <LevelBadge points={player.points} />
        <div className="player-info">
          <button className="player-name" onClick={() => openPlayer(player)}>{player.name} <span>↗</span></button>
          <p className="player-team">{player.team}</p>
          <div className="player-mini-stats">
            <span>W {player.wins}</span><span>L {player.losses}</span><span>{winRate(player)}% WR</span>
          </div>
        </div>
        <div className="player-points">
          <strong>{Number(player.points).toLocaleString()}</strong><span>POINTS</span>
        </div>
      </article>
    );
  }

  function RankingTable({ data }) {
    return (
      <>
        <div className="desktop-table">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 470, borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ color: muted, textAlign: "left" }}>
                  <th style={{ padding: 18 }}>RANK</th><th>PLAYER</th><th>LEVEL</th><th>TEAM</th><th>POINTS</th>
                </tr>
              </thead>
              <tbody>
                {data.map((player) => (
                  <tr key={player.name} className="ranking-row">
                    <td style={{ padding: 20, color: red, fontWeight: "bold" }}>#{player.rank}<Trend player={player} /></td>
                    <td style={{ padding: 12 }}>
                      <button onClick={() => openPlayer(player)} className="table-player-name">{player.name} →</button>
                    </td>
                    <td><LevelBadge points={player.points} /></td>
                    <td style={{ color: muted }}>{player.team}</td>
                    <td style={{ fontWeight: "bold" }}>{Number(player.points).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mobile-ranking">
          {data.map((player) => <PlayerCard key={player.name} player={player} />)}
        </div>
      </>
    );
  }

  function StatCard({ title, value }) {
    return <div className="stat-card"><p>{title}</p><h2>{value}</h2></div>;
  }

  function PageTitle({ label, title, text }) {
    return (
      <div className="page-heading">
        <p className="section-label">{label}</p>
        <h1 className="page-title">{title}</h1>
        {text && <p className="page-description">{text}</p>}
      </div>
    );
  }

  const newsList = (items) =>
    items.length === 0 ? (
      <p style={{ color: muted }}>Одоогоор мэдээ алга.</p>
    ) : (
      items.map((item) => (
        <article className="news-card" key={item.id}>
          {item.image_url && (
            <img
              src={item.image_url}
              alt={item.title}
              style={{ display: "block", width: "100%", maxHeight: 500, objectFit: "contain", borderRadius: 7, marginBottom: 15 }}
            />
          )}
          <p style={{ color: red, fontSize: 12 }}>
            {new Date(item.created_at).toLocaleDateString("mn-MN")}
          </p>
          <h3>{item.title}</h3>
          <p style={{ color: muted, lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{item.text}</p>
        </article>
      ))
    );

  return (
    <main className="mpmr">
      <style jsx global>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; background: #080808; }
        button, input, select, textarea { font-family: Arial, sans-serif; }
        button { transition: background 0.2s, border 0.2s, transform 0.15s; }
        button:hover { filter: brightness(1.15); }
        .mpmr { background: #080808; color: #fff; min-height: 100vh; font-family: Arial, sans-serif; overflow-x: hidden; }
        .container { width: 100%; max-width: 1250px; margin: 0 auto; padding: 60px 6%; }
        .section-label { color: #e63946; letter-spacing: 3px; font-size: 11px; font-weight: bold; }
        .page-title { font-size: clamp(30px, 5vw, 48px); margin: 15px 0; letter-spacing: -1px; }
        .page-description { color: #929292; line-height: 1.8; max-width: 650px; font-size: 14px; }
        .ranking-row { background: #111; border-top: 1px solid #292929; }
        .ranking-row:hover { background: #191919; }
        .mobile-ranking { display: none; }
        .player-card { display: flex; align-items: center; gap: 12px; background: linear-gradient(120deg, #171717, #101010); border: 1px solid #292929; border-radius: 9px; padding: 15px 12px; margin-bottom: 10px; min-width: 0; }
        .player-rank { min-width: 35px; color: #e63946; font-size: 16px; font-weight: 900; }
        .player-info { flex: 1; min-width: 0; }
        .player-name { color: white; background: none; border: none; padding: 0; font-size: 14px; font-weight: bold; cursor: pointer; text-align: left; overflow-wrap: anywhere; }
        .player-name span { color: #e63946; }
        .player-team { color: #777; font-size: 10px; margin: 5px 0 8px; }
        .player-mini-stats { display: flex; flex-wrap: wrap; gap: 8px; color: #aaa; font-size: 10px; }
        .player-points { text-align: right; min-width: 65px; }
        .player-points strong { display: block; color: white; font-size: 15px; }
        .player-points span { display: block; color: #777; font-size: 9px; margin-top: 5px; letter-spacing: 1px; }
        .stat-card { background: linear-gradient(140deg, #171717, #101010); border: 1px solid #292929; padding: 20px; border-radius: 8px; min-width: 0; }
        .stat-card p { color: #929292; font-size: 11px; }
        .stat-card h2 { color: #e63946; font-size: clamp(22px, 5vw, 30px); overflow-wrap: anywhere; }
        .admin-box { background: #111; border: 1px solid #292929; padding: 24px; border-radius: 10px; margin-top: 25px; }
        .admin-form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin-top: 20px; }
        .admin-form .full { grid-column: 1 / -1; }
        .admin-label { display: block; color: #929292; font-size: 11px; margin-bottom: 8px; }
        .admin-input { width: 100%; background: #080808; border: 1px solid #333; color: white; padding: 13px; border-radius: 6px; font-size: 14px; }
        .admin-player { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; background: #111; border: 1px solid #292929; padding: 17px; border-radius: 8px; margin-top: 12px; }
        .red-button { background: #e63946; color: white; border: none; padding: 14px 18px; border-radius: 6px; cursor: pointer; font-weight: bold; }
        .secondary-button { background: #151515; color: white; border: 1px solid #292929; padding: 12px 15px; border-radius: 6px; cursor: pointer; }
        .profile-hero { background: radial-gradient(ellipse at 85% 20%, #40151b, #101010 55%); padding: 35px; border: 1px solid #292929; border-radius: 12px; overflow-wrap: anywhere; }
        .profile-name { font-size: clamp(35px, 9vw, 65px); margin: 15px 0; overflow-wrap: anywhere; }
        .profile-stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 25px; }
        .menu-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
        .menu-button { background: #151515; border: 1px solid #292929; color: white; text-align: left; padding: 18px; border-radius: 7px; cursor: pointer; }
        .news-card, .tournament-card { background: #111; border: 1px solid #292929; padding: 24px; border-radius: 9px; margin-bottom: 15px; }
        .table-player-name { background: none; border: none; color: white; font-weight: bold; cursor: pointer; font-size: 15px; }
        .sync-pill { font-size: 9px; letter-spacing: 1px; color: #65d68a; border: 1px solid #234b32; background: #0d1b12; padding: 7px 9px; border-radius: 99px; }
        @media (min-width: 800px) { .profile-stats { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
        @media (max-width: 700px) {
          .container { padding: 38px 5%; }
          .desktop-table { display: none; }
          .mobile-ranking { display: block; }
          .menu-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .admin-form { grid-template-columns: 1fr; }
          .admin-form .full { grid-column: auto; }
          .admin-box { padding: 18px; }
          .profile-hero { padding: 22px; }
          .player-card { padding: 13px 10px; }
          .player-mini-stats { gap: 6px; }
          .admin-player { align-items: flex-start; }
          .admin-player-actions { display: flex; width: 100%; gap: 8px; }
          .admin-player-actions button { flex: 1; }
          .page-heading { margin-bottom: 28px; }
        }
        @media (max-width: 360px) {
          .player-points { min-width: 55px; }
          .player-points strong { font-size: 13px; }
          .player-rank { min-width: 28px; font-size: 14px; }
          .player-name { font-size: 12px; }
          .player-mini-stats { font-size: 9px; }
        }
      `}</style>

      <nav className="navbar">
        <button onClick={() => navigate("home")} className="brand"><span>M</span>PMR</button>
        <div className="nav-right">
          <span className="sync-pill">{syncStatus}</span>
          <button onClick={() => setMenuOpen(!menuOpen)} className="menu-toggle">{menuOpen ? "✕" : "☰"}</button>
        </div>
      </nav>

      <style jsx>{`
        .navbar { display: flex; justify-content: space-between; align-items: center; padding: 16px 6%; border-bottom: 1px solid #292929; background: #0b0b0b; position: sticky; top: 0; z-index: 20; }
        .brand { background: none; border: none; color: white; font-size: 25px; font-weight: bold; letter-spacing: 3px; cursor: pointer; }
        .brand span { color: #e63946; }
        .nav-right { display: flex; align-items: center; gap: 12px; }
        .menu-toggle { background: #151515; border: 1px solid #292929; color: white; font-size: 22px; padding: 9px 14px; border-radius: 7px; cursor: pointer; }
        @media (max-width: 420px) { .navbar { padding: 14px 5%; } .sync-pill { font-size: 8px; padding: 6px; } }
      `}</style>

      {menuOpen && (
        <section className="container" style={{ paddingTop: 25, paddingBottom: 25 }}>
          <p className="section-label">NAVIGATION</p>
          <div className="menu-grid">
            {[["HOME", "home"], ["RANK", "rank"], ["NEWS", "news"], ["TOURNAMENT", "tournament"], ["ADMINS", "admins"], ["ABOUT", "about"], ["CONTACT", "contact"], ["ADMIN PANEL", "adminLogin"]].map(([name, target]) => (
              <button key={target} className="menu-button" onClick={() => navigate(target)}>{name} →</button>
            ))}
          </div>
        </section>
      )}

      {page === "home" && (
        <>
          <section style={{ background: "radial-gradient(ellipse at 80% 20%,#40151b,#151515 40%,#080808 80%)" }}>
            <div className="container" style={{ paddingTop: 80, paddingBottom: 80 }}>
              <p className="section-label">MONGOLIAN PUBG MOBILE</p>
              <h1 style={{ fontSize: "clamp(38px,8vw,78px)", lineHeight: 1.08, letterSpacing: -2 }}>
                THE OFFICIAL<br /><span style={{ color: red }}>RANKING SYSTEM</span>
              </h1>
              <p className="page-description">Монголын PUBG Mobile тоглогчдын ур чадвар, амжилт, чансааг нэг дор.</p>
              <button className="red-button" style={{ marginTop: 20 }} onClick={() => navigate("rank")}>EXPLORE RANKINGS →</button>
            </div>
          </section>
          <section className="container">
            <p className="section-label">MONGOLIA LEADERBOARD</p>
            <h2 style={{ fontSize: 32 }}>TOP 10 PLAYERS</h2>
            <RankingTable data={rankedPlayers.slice(0, 10)} />
            <button onClick={() => navigate("rank")} style={{ ...buttonStyle, marginTop: 20 }}>VIEW ALL PLAYERS →</button>
          </section>
          <section className="container" style={{ background: "#101010" }}>
            <p className="section-label">LATEST UPDATES</p>
            <h2 style={{ fontSize: 32 }}>NEWS</h2>
            {newsList(news.slice(0, 2))}
            <button onClick={() => navigate("news")} style={buttonStyle}>ALL NEWS →</button>
          </section>
        </>
      )}

      {page === "rank" && (
        <section className="container">
          <PageTitle label="MPMR RANKING" title="PLAYER RANKINGS" text="Монголын PUBG Mobile тоглогчдын нэгдсэн чансаа." />
          <input style={inputStyle} placeholder="SEARCH PLAYER..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <div style={{ marginTop: 25 }}><RankingTable data={filteredPlayers} /></div>
          <p style={{ color: "#555", fontSize: 11, marginTop: 25 }}>RANK AUTOMATICALLY CALCULATED BY POINTS</p>
        </section>
      )}

      {page === "profile" && selectedPlayer && (
        <section className="container">
          <button onClick={() => navigate("rank")} style={buttonStyle}>← BACK TO RANKING</button>
          <div className="profile-hero" style={{ marginTop: 25 }}>
            <p className="section-label">MPMR PLAYER PROFILE</p>
            <h1 className="profile-name">{selectedPlayer.name}</h1>
            <p style={{ color: muted }}>{selectedPlayer.country} · {selectedPlayer.team}</p>
            <h2 style={{ color: red, fontSize: 38 }}>{Number(selectedPlayer.points).toLocaleString()} PTS</h2>
            <p style={{ color: muted }}>CURRENT RANK #{selectedPlayer.rank}<Trend player={selectedPlayer} /></p>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <LevelBadge points={selectedPlayer.points} size={52} />
              <span style={{ color: muted, fontSize: 12 }}>
                {Number(selectedPlayer.points) >= GOLD_POINTS
                  ? "АЛТАН RANK"
                  : getLevel(selectedPlayer.points) < 10
                    ? "LEVEL " + (getLevel(selectedPlayer.points) + 1) + " ХҮРТЭЛ " + ((getLevel(selectedPlayer.points) + 1) * LEVEL_STEP - Number(selectedPlayer.points)) + " ОНОО"
                    : "АЛТАН RANK ХҮРТЭЛ " + (GOLD_POINTS - Number(selectedPlayer.points)) + " ОНОО"}
              </span>
            </div>
            {selectedPlayer.bio && <p style={{ color: "#ddd", lineHeight: 1.7 }}>{selectedPlayer.bio}</p>}
            {selectedPlayer.gameId && <p style={{ color: muted }}>PUBG ID: {selectedPlayer.gameId}</p>}
            <button className="red-button" style={{ marginTop: 15, marginRight: 10 }} onClick={() => sharePlayer(selectedPlayer.name)}>SHARE ↗</button>
            {admin && <button className="red-button" style={{ marginTop: 15 }} onClick={() => editPlayer(selectedPlayer)}>EDIT PLAYER PROFILE</button>}
          </div>
          <div className="profile-stats">
            <StatCard title="TOTAL WINS" value={selectedPlayer.wins} />
            <StatCard title="TOTAL LOSSES" value={selectedPlayer.losses} />
            <StatCard title="MATCHES" value={Number(selectedPlayer.wins) + Number(selectedPlayer.losses)} />
            <StatCard title="WIN RATE" value={winRate(selectedPlayer) + "%"} />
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
              <p>Tournaments: {selectedPlayer.tournaments || 0}</p>
            </div>
          </div>
        </section>
      )}

      {page === "adminLogin" && (
        <section className="container" style={{ maxWidth: 600 }}>
          <PageTitle label="MPMR MANAGEMENT" title="ADMIN LOGIN" text="Administrator access only." />
          <input style={inputStyle} type="password" placeholder="ADMIN PASSWORD" value={pin} onChange={(e) => setPin(e.target.value)} />
          {message && <p style={{ color: red, marginTop: 15 }}>{message}</p>}
          <button className="red-button" style={{ width: "100%", marginTop: 15 }} onClick={loginAdmin}>LOGIN →</button>
        </section>
      )}

      {page === "admin" && admin && (
        <section className="container">
          <PageTitle label="MPMR MANAGEMENT" title="ADMIN PANEL" text="Manage players, profiles, rankings and match statistics." />
          <button onClick={() => { setAdmin(false); navigate("home"); }} style={buttonStyle}>LOG OUT</button>
          {message && <p style={{ color: "#65d68a", marginTop: 20 }}>{message}</p>}

          <div className="admin-box">
            <p className="section-label">PLAYER MANAGEMENT</p>
            <h2>{editing ? "EDIT PLAYER PROFILE" : "ADD NEW PLAYER"}</h2>
            <div className="admin-form">
              {[["PLAYER NAME", "name", "text"], ["TEAM", "team", "text"], ["COUNTRY", "country", "text"], ["PUBG GAME ID", "gameId", "text"], ["RANKING POINTS", "points", "number"], ["WINS", "wins", "number"], ["LOSSES", "losses", "number"], ["TOURNAMENTS", "tournaments", "number"]].map(([label, key, type]) => (
                <div key={key}>
                  <label className="admin-label">{label}</label>
                  <input className="admin-input" type={type} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
                </div>
              ))}
              <div className="full">
                <label className="admin-label">PLAYER PROFILE DESCRIPTION / ACHIEVEMENTS</label>
                <textarea className="admin-input" rows={4} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="PLAYER INFORMATION / ACHIEVEMENTS" />
              </div>
              <button className="red-button full" onClick={savePlayer}>{editing ? "SAVE PROFILE CHANGES" : "ADD PLAYER +"}</button>
              {editing && <button className="secondary-button full" onClick={() => { setEditing(null); setForm(EMPTY_FORM); }}>CANCEL EDIT</button>}
            </div>
          </div>

          <div className="admin-box">
            <p className="section-label">NEWS MANAGEMENT</p>
            <h2>ШИНЭ МЭДЭЭ</h2>
            <div style={{ display: "grid", gap: 15, marginTop: 20 }}>
              <input className="admin-input" placeholder="ГАРЧИГ" value={newsForm.title} onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })} />
              <textarea className="admin-input" rows={5} placeholder="МЭДЭЭНИЙ ТЕКСТ" value={newsForm.text} onChange={(e) => setNewsForm({ ...newsForm, text: e.target.value })} />
              <label className="admin-label">ЗУРАГ (заавал биш)</label>
              <input key={fileKey} className="admin-input" type="file" accept="image/*" onChange={(e) => setNewsFile(e.target.files[0] || null)} />
              <button className="red-button" onClick={publishNews} disabled={posting}>
                {posting ? "НИЙТЭЛЖ БАЙНА..." : "МЭДЭЭ НИЙТЛЭХ +"}
              </button>
            </div>
            {news.map((item) => (
              <div className="admin-player" key={item.id}>
                <span>{item.title}</span>
                <button className="secondary-button" style={{ color: red }} onClick={() => deleteNews(item)}>DELETE</button>
              </div>
            ))}
          </div>

          <div className="admin-box">
            <p className="section-label">MATCH MANAGEMENT</p>
            <h2>RECORD MATCH</h2>
            <p style={{ color: muted, fontSize: 12 }}>Win: +25 points | Loss: -10 points</p>
            <div style={{ display: "grid", gap: 15, marginTop: 20 }}>
              <select className="admin-input" value={matchPlayer} onChange={(e) => setMatchPlayer(e.target.value)}>
                <option value="">SELECT PLAYER</option>
                {rankedPlayers.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}
              </select>
              <select className="admin-input" value={matchResult} onChange={(e) => setMatchResult(e.target.value)}>
                <option value="win">WIN</option>
                <option value="loss">LOSS</option>
              </select>
              <button className="red-button" onClick={recordMatch}>SAVE MATCH RESULT</button>
            </div>
          </div>

          <div style={{ marginTop: 35 }}>
            <p className="section-label">PLAYER DATABASE</p>
            <h2>MANAGE PLAYERS ({players.length})</h2>
            {rankedPlayers.map((p) => (
              <div className="admin-player" key={p.name}>
                <div>
                  <h3 style={{ margin: 0 }}><span style={{ color: red }}>#{p.rank}</span> {p.name}</h3>
                  <p style={{ color: muted, fontSize: 12 }}>{p.points} PTS · W {p.wins} · L {p.losses}</p>
                </div>
                <div className="admin-player-actions">
                  <button className="secondary-button" onClick={() => editPlayer(p)}>EDIT</button>
                  <button className="secondary-button" style={{ color: red }} onClick={() => deletePlayer(p.name)}>DELETE</button>
                  <button className="secondary-button" onClick={() => openPlayer(p)}>PROFILE</button>
                </div>
              </div>
            ))}
          </div>
          <button className="secondary-button" style={{ color: red, marginTop: 30 }} onClick={resetData}>RESET DEMO DATA</button>
        </section>
      )}

      {page === "news" && (
        <section className="container">
          <PageTitle label="MPMR NEWS" title="NEWS & UPDATES" text="PUBG Mobile-ийн мэдээ болон MPMR системийн шинэчлэлт." />
          {newsList(news)}
        </section>
      )}

      {page === "tournament" && (
        <section className="container">
          <PageTitle label="COMPETITIVE SCENE" title="TOURNAMENTS" text="Монголын PUBG Mobile тэмцээнүүд." />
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

      {page === "admins" && (
        <section className="container">
          <PageTitle label="MPMR TEAM" title="ADMINISTRATORS" text="MPMR ranking системийг хөгжүүлж буй баг." />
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

      {page === "about" && (
        <section className="container" style={{ textAlign: "center" }}>
          <p className="section-label">ABOUT THE PROJECT</p>
          <h1 style={{ fontSize: 60 }}>MPMR</h1>
          <h2>Mongolian PUBG Mobile Ranking</h2>
          <p style={{ color: muted, maxWidth: 650, margin: "30px auto", lineHeight: 2 }}>
            MPMR нь Монголын PUBG Mobile тоглогчдын ур чадвар, тэмцээний амжилт, оноо болон чансааг нэгдсэн байдлаар харуулах зорилготой ranking платформ юм.
          </p>
          <h2 style={{ letterSpacing: 5 }}>TAMIR <span style={{ color: red }}>×</span> OWARI</h2>
          <p style={{ color: muted }}>FOUNDERS & DEVELOPERS</p>
        </section>
      )}

      {page === "contact" && (
        <section className="container">
          <PageTitle label="MPMR CONTACT" title="ХОЛБОО БАРИХ" text="Санал хүсэлт, тэмцээний талаар бидэнтэй холбогдоорой." />
          {CONTACTS.every((c) => !c.url) && <p style={{ color: muted }}>Удахгүй.</p>}
          <div className="menu-grid">
            {CONTACTS.filter((c) => c.url).map((c) => (
              <a key={c.label} className="menu-button" style={{ textDecoration: "none" }} href={c.url} target="_blank" rel="noopener noreferrer">
                {c.label} →
              </a>
            ))}
          </div>
        </section>
      )}

      <footer style={{ padding: 30, borderTop: border, textAlign: "center", color: "#555", fontSize: 11 }}>
        © 2026 MPMR — MONGOLIAN PUBG MOBILE RANKING
      </footer>
    </main>
  );
}
