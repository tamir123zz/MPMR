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
  const gold = Number(points) >= GOLD_POINTS;
  const level = getLevel(points);
  const color = gold ? "#ffc93c" : level <= 4 ? "#ffffff" : level <= 8 ? "#4aa8ff" : "#e63946";
  return (
    <svg className={gold ? "badge gold" : "badge"} width={size * 1.2} height={size * 1.2} viewBox="0 0 48 48" role="img" aria-label={gold ? "MPMR PRO" : "LEVEL " + level} style={{ flexShrink: 0, filter: "drop-shadow(0 0 5px " + color + ")" }}>
      <path d="M24 2 43 13v22L24 46 5 35V13Z" fill="#111" stroke={color} strokeWidth="3" />
      <path d="M24 8 38 16v16L24 40 10 32V16Z" fill={color} fillOpacity="0.16" />
      {gold ? (
        <path d="M13 17l6 6 5-11 5 11 6-6-3 17H16Z" fill={color} />
      ) : (
        <text x="24" y="31" textAnchor="middle" fontSize="20" fontWeight="900" fill={color}>{level}</text>
      )}
    </svg>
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
  photo: "",
  gender: "male",
  history: [],
  tiktok: "",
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

  const [light, setLight] = useState(false);
  const [adminTab, setAdminTab] = useState("players");
  const [items, setItems] = useState([]);
  const [tourForm, setTourForm] = useState({ name: "", date: "", players: "", mode: "", status: "UPCOMING" });
  const [teamForm, setTeamForm] = useState({ name: "", role: "" });

  const [adminSearch, setAdminSearch] = useState("");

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

  // Тэмцээн ба админууд
  const fetchItems = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase.from("mpmr_items").select("*").order("id");
    if (!error) setItems(data.map((r) => ({ ...r.data, id: r.id, kind: r.kind })));
  }, []);

  useEffect(() => {
    fetchItems();
    const interval = setInterval(fetchItems, 30000);
    return () => clearInterval(interval);
  }, [fetchItems]);

  const tours = items.filter((i) => i.kind === "tournament");
  const team = items.filter((i) => i.kind === "admin");

  async function addItem(kind, data, reset) {
    if (!data.name.trim()) return alert("НЭР БИЧНЭ ҮҮ");
    const { error } = await supabase.from("mpmr_items").insert({ kind, data });
    if (error) return alert("Алдаа: " + error.message);
    reset();
    fetchItems();
  }

  async function removeItem(item) {
    if (!confirm("УСТГАХ УУ? " + item.name)) return;
    const { error } = await supabase.from("mpmr_items").delete().eq("id", item.id);
    if (error) return alert("Алдаа: " + error.message);
    fetchItems();
  }

  // Dark / Light
  useEffect(() => {
    try { setLight(localStorage.getItem("mpmr-theme") === "light"); } catch {}
  }, []);

  function toggleTheme() {
    setLight(!light);
    try { localStorage.setItem("mpmr-theme", light ? "dark" : "light"); } catch {}
  }

  async function uploadPhoto(file) {
    if (!file || !supabase) return;
    setPosting(true);
    try {
      const blob = await shrinkImage(file);
      const path = "player-" + Date.now() + ".jpg";
      const { error } = await supabase.storage.from("mpmr-news").upload(path, blob, { contentType: "image/jpeg" });
      if (error) throw error;
      const url = supabase.storage.from("mpmr-news").getPublicUrl(path).data.publicUrl;
      setForm((f) => ({ ...f, photo: url }));
    } catch (e) {
      alert("Зураг оруулахад алдаа: " + e.message);
    } finally {
      setPosting(false);
    }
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
      ...players.find((p) => p.name === editing),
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
      photo: player.photo || "", gender: player.gender || "male", history: player.history || [], tiktok: player.tiktok || "",
    });
    setAdminTab("players");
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
      history: [...(p.history || []), win ? "W" : "L"].slice(-10),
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

  const nameClass = (p) => "glow " + (p.gender === "female" ? "female" : "male") + (p.rank <= 10 ? " flame" : "");

  const winRate = (p) => ((Number(p.wins) / Math.max(1, Number(p.wins) + Number(p.losses))) * 100).toFixed(1);

  function PlayerCard({ player }) {
    return (
      <article className="player-card">
        <div className="player-rank">#{player.rank}<div><Trend player={player} /></div></div>
        <LevelBadge points={player.points} />
        <div className="player-info">
          <button className={"player-name " + nameClass(player)} onClick={() => openPlayer(player)}>{player.name} <span>↗</span></button>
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
                      <button onClick={() => openPlayer(player)} className={"table-player-name " + nameClass(player)}>{player.name} →</button>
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
    <main className={light ? "mpmr light" : "mpmr"}>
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
        .mpmr.light { filter: invert(1) hue-rotate(180deg) brightness(0.73) saturate(1.3); }
        .mpmr.light img, .mpmr.light .badge.gold { filter: brightness(1.2) invert(1) hue-rotate(180deg) !important; }
        .badge.gold { animation: glow 1.8s ease-in-out infinite; }
        @keyframes glow { 50% { filter: drop-shadow(0 0 11px #ffc93c); } }
        .bar { height: 8px; background: #262626; border-radius: 9px; overflow: hidden; margin: 6px 0 14px; }
        .bar i { display: block; height: 100%; background: linear-gradient(90deg, #e63946, #ffc93c); }
        .avatar { width: 76px; height: 76px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 34px; font-weight: 900; background: #1c1c1c; border: 3px solid #e63946; box-shadow: 0 0 18px #e6394688; }
        .tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 22px; }
        .admin-area[data-active="players"] [data-tab]:not([data-tab="players"]), .admin-area[data-active="match"] [data-tab]:not([data-tab="match"]), .admin-area[data-active="news"] [data-tab]:not([data-tab="news"]), .admin-area[data-active="tour"] [data-tab]:not([data-tab="tour"]), .admin-area[data-active="team"] [data-tab]:not([data-tab="team"]) { display: none; }
        .glow { --c: #ff2b3d; --f: #ff8a00; text-shadow: 0 0 6px var(--c), 0 0 14px var(--c); }
        .glow.female { --c: #ff4fc3; --f: #ff9ad8; }
        .glow.flame { position: relative; display: inline-block; isolation: isolate; animation: flame 0.6s ease-in-out infinite alternate; }
        .glow.flame::before, .glow.flame::after {
          content: ""; position: absolute; left: -10px; right: -10px; bottom: -3px; height: 210%; z-index: -1; pointer-events: none;
          transform-origin: bottom; filter: blur(3px);
          background:
            radial-gradient(ellipse 14% 55% at 10% 100%, #ffe94a, var(--f) 45%, transparent 100%),
            radial-gradient(ellipse 16% 85% at 30% 100%, #ffe94a, var(--f) 40%, transparent 100%),
            radial-gradient(ellipse 18% 65% at 52% 100%, #fff3a0, var(--f) 45%, transparent 100%),
            radial-gradient(ellipse 15% 90% at 72% 100%, #ffe94a, var(--c) 45%, transparent 100%),
            radial-gradient(ellipse 14% 60% at 91% 100%, #ffe94a, var(--f) 45%, transparent 100%);
          animation: burn 0.55s ease-in-out infinite alternate;
        }
        .glow.flame::after { left: -3px; right: -18px; opacity: 0.7; animation: burn 0.38s ease-in-out infinite alternate-reverse; }
        @keyframes burn {
          from { transform: scaleY(0.75) skewX(-7deg); }
          to { transform: scaleY(1.12) skewX(8deg); }
        }
        @keyframes flame {
          from { text-shadow: 0 0 4px #000, 0 0 8px var(--c), 0 -4px 10px var(--f); }
          to { text-shadow: 0 0 4px #000, 0 0 14px var(--c), 0 -8px 18px var(--f); }
        }
        @media (prefers-reduced-motion: reduce) { .glow.flame, .glow.flame::before, .glow.flame::after { animation: none; } }
        .mpmr > section { animation: fadeUp 0.45s ease both; }
        @keyframes fadeUp { from { opacity: 0; translate: 0 14px; } }
        @media (prefers-reduced-motion: reduce) { .mpmr > section, .badge.gold { animation: none; } }
        .avatar.big { width: 110px; height: 110px; font-size: 46px; }
        img.avatar { object-fit: cover; }
        .chip { border: 1px solid #e63946; background: #e6394622; border-radius: 99px; padding: 8px 12px; font-size: 12px; }
        @media (max-width: 700px) { .admin-input { font-size: 16px; } }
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
          <button onClick={toggleTheme} className="menu-toggle" aria-label="Dark / Light">{light ? "🌙" : "☀️"}</button>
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
              <h1 style={{ fontSize: "clamp(30px,6vw,66px)", lineHeight: 1.08, letterSpacing: -2 }}>
                NEXT STAGE, ONE NATION<br /><span style={{ color: red }}>NEXT STEP, ONE RANKING</span>
              </h1>
              <p className="page-description">Монголын PUBG Mobile тоглогчдын ур чадвар, амжилт, чансааг нэг дор.</p>
              <button className="red-button" style={{ marginTop: 20 }} onClick={() => navigate("rank")}>EXPLORE RANKINGS →</button>
            </div>
          </section>
          <section className="container">
            <p className="section-label">LEADERBOARD</p>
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
            <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
              {selectedPlayer.photo ? <img src={selectedPlayer.photo} alt={selectedPlayer.name} className="avatar big" /> : <div className="avatar big">{selectedPlayer.name[0].toUpperCase()}</div>}
              <h1 className={"profile-name " + nameClass(selectedPlayer)}>{selectedPlayer.name}</h1>
              <span title={selectedPlayer.gender === "female" ? "ЭМЭГТЭЙ" : "ЭРЭГТЭЙ"} style={{ fontSize: 38, fontWeight: 900, color: selectedPlayer.gender === "female" ? "#ff4fc3" : "#ff2b3d" }}>
                {selectedPlayer.gender === "female" ? "♀" : "♂"}
              </span>
              <LevelBadge points={selectedPlayer.points} size={52} />
            </div>
            <p style={{ color: muted }}>{selectedPlayer.country} · {selectedPlayer.team}</p>
            {selectedPlayer.rank <= 3 && <p style={{ color: "#ffc93c", fontWeight: 900 }}>★ TOP {selectedPlayer.rank} PLAYER</p>}
            <h2 style={{ color: red, fontSize: 38 }}>{Number(selectedPlayer.points).toLocaleString()} PTS</h2>
            <p style={{ color: muted }}>CURRENT RANK #{selectedPlayer.rank}<Trend player={selectedPlayer} /></p>
            <p style={{ color: muted, fontSize: 12 }}>WIN RATE {winRate(selectedPlayer)}%</p>
            <div className="bar"><i style={{ width: winRate(selectedPlayer) + "%" }} /></div>
            {selectedPlayer.bio && <p style={{ color: "#ddd", lineHeight: 1.7 }}>{selectedPlayer.bio}</p>}
            {selectedPlayer.gameId && <p style={{ color: muted }}>PUBG ID: {selectedPlayer.gameId} <button className="secondary-button" onClick={() => navigator.clipboard.writeText(selectedPlayer.gameId).then(() => alert("ID ХУУЛАГДЛАА"))}>COPY</button></p>}
            <button className="red-button" style={{ marginTop: 15, marginRight: 10 }} onClick={() => sharePlayer(selectedPlayer.name)}>SHARE ↗</button>
            {admin && <button className="red-button" style={{ marginTop: 15 }} onClick={() => editPlayer(selectedPlayer)}>EDIT PLAYER PROFILE</button>}
          </div>
          <div className="news-card" style={{ marginTop: 20 }}>
            <p className="section-label">СҮҮЛИЙН ТОГЛОЛТУУД</p>
            {selectedPlayer.history?.length ? (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {selectedPlayer.history.map((r, i) => (
                  <b key={i} style={{ width: 32, height: 32, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", background: r === "W" ? "#1d7a43" : "#8f1f29" }}>{r}</b>
                ))}
              </div>
            ) : <p style={{ color: muted }}>Тоглолт бүртгэгдээгүй байна.</p>}
            <p className="section-label" style={{ marginTop: 24 }}>АМЖИЛТУУД</p>
            <div className="tabs" style={{ marginTop: 0 }}>
              {[
                [selectedPlayer.rank === 1, "👑 #1 МОНГОЛ"],
                [selectedPlayer.rank <= 10, "🔥 TOP 10"],
                [Number(selectedPlayer.wins) >= 50, "⚔️ 50+ ЯЛАЛТ"],
                [Number(winRate(selectedPlayer)) >= 60, "🎯 60%+ WIN RATE"],
                [Number(selectedPlayer.tournaments) >= 10, "🏆 10+ ТЭМЦЭЭН"],
              ].filter(([ok]) => ok).map(([, label]) => <span key={label} className="chip">{label}</span>)}
            </div>
            {selectedPlayer.tiktok && <p><a style={{ color: red }} href={"https://www.tiktok.com/@" + encodeURIComponent(selectedPlayer.tiktok.replace("@", ""))} target="_blank" rel="noopener noreferrer">TIKTOK ↗</a></p>}
            {selectedPlayer.rank > 1 && <p style={{ color: muted }}>#{selectedPlayer.rank - 1} {rankedPlayers[selectedPlayer.rank - 2].name}-ийг гүйцэхэд {Number(rankedPlayers[selectedPlayer.rank - 2].points) - Number(selectedPlayer.points)} оноо дутуу</p>}
          </div>
          <div className="profile-stats">
            <StatCard title="TOTAL WINS" value={selectedPlayer.wins} />
            <StatCard title="TOTAL LOSSES" value={selectedPlayer.losses} />
            <StatCard title="MATCHES" value={Number(selectedPlayer.wins) + Number(selectedPlayer.losses)} />
            <StatCard title="WIN RATE" value={winRate(selectedPlayer) + "%"} />
            <StatCard title="TOURNAMENTS" value={selectedPlayer.tournaments || 0} />
            <StatCard title="W / L RATIO" value={(Number(selectedPlayer.wins) / Math.max(1, Number(selectedPlayer.losses))).toFixed(2)} />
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
        <section className="container admin-area" data-active={adminTab}>
          <PageTitle label="MPMR MANAGEMENT" title="ADMIN PANEL" text="Manage players, profiles, rankings and match statistics." />
          <button onClick={() => { setAdmin(false); navigate("home"); }} style={buttonStyle}>LOG OUT</button>
          {message && <p style={{ color: "#65d68a", marginTop: 20 }}>{message}</p>}
          <div className="tabs">
            {[["players", "👤 ТОГЛОГЧ"], ["match", "⚔️ MATCH"], ["news", "📰 МЭДЭЭ"], ["tour", "🏆 ТЭМЦЭЭН"], ["team", "🛡 АДМИН"]].map(([key, label]) => (
              <button key={key} className={adminTab === key ? "red-button" : "secondary-button"} onClick={() => setAdminTab(key)}>{label}</button>
            ))}
          </div>

          <div className="admin-box" data-tab="players">
            <p className="section-label">PLAYER MANAGEMENT</p>
            <h2>{editing ? "EDIT PLAYER PROFILE" : "ADD NEW PLAYER"}</h2>
            <div className="admin-form">
              {[["PLAYER NAME", "name", "text"], ["TEAM", "team", "text"], ["COUNTRY", "country", "text"], ["PUBG GAME ID", "gameId", "text"], ["RANKING POINTS", "points", "number"], ["WINS", "wins", "number"], ["LOSSES", "losses", "number"], ["TOURNAMENTS", "tournaments", "number"], ["TIKTOK USERNAME", "tiktok", "text"]].map(([label, key, type]) => (
                <div key={key}>
                  <label className="admin-label">{label}</label>
                  <input className="admin-input" type={type} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
                </div>
              ))}
              <div className="full">
                <label className="admin-label">ХҮЙС</label>
                <select className="admin-input" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
                  <option value="male">ЭРЭГТЭЙ</option>
                  <option value="female">ЭМЭГТЭЙ</option>
                </select>
              </div>
              <div className="full">
                <label className="admin-label">СҮҮЛИЙН ТОГЛОЛТУУД (W/L дээр дарвал солигдоно)</label>
                <div className="tabs" style={{ marginTop: 0 }}>
                  {form.history.map((r, i) => (
                    <button key={i} className="secondary-button" style={{ background: r === "W" ? "#1d7a43" : "#8f1f29" }} onClick={() => setForm({ ...form, history: form.history.map((x, j) => (j === i ? (x === "W" ? "L" : "W") : x)) })}>{r}</button>
                  ))}
                </div>
                <div className="tabs">
                  <button className="secondary-button" onClick={() => setForm({ ...form, history: [...form.history, "W"].slice(-10) })}>+ W</button>
                  <button className="secondary-button" onClick={() => setForm({ ...form, history: [...form.history, "L"].slice(-10) })}>+ L</button>
                  <button className="secondary-button" onClick={() => setForm({ ...form, history: form.history.slice(0, -1) })}>СҮҮЛИЙНХИЙГ УСТГАХ</button>
                </div>
              </div>
              <div className="full">
                <label className="admin-label">ПРОФАЙЛ ЗУРАГ</label>
                <input className="admin-input" type="file" accept="image/*" onChange={(e) => { uploadPhoto(e.target.files[0]); e.target.value = ""; }} />
                {posting && <p style={{ color: muted }}>Уншиж байна...</p>}
                {form.photo && (
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 10 }}>
                    <img src={form.photo} alt="" className="avatar" />
                    <button className="secondary-button" onClick={() => setForm({ ...form, photo: "" })}>ЗУРАГ АВАХ</button>
                  </div>
                )}
              </div>
              <div className="full">
                <label className="admin-label">PLAYER PROFILE DESCRIPTION / ACHIEVEMENTS</label>
                <textarea className="admin-input" rows={4} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="PLAYER INFORMATION / ACHIEVEMENTS" />
              </div>
              <button className="red-button full" onClick={savePlayer} disabled={posting}>{editing ? "SAVE PROFILE CHANGES" : "ADD PLAYER +"}</button>
              {editing && <button className="secondary-button full" onClick={() => { setEditing(null); setForm(EMPTY_FORM); }}>CANCEL EDIT</button>}
            </div>
          </div>

          <div className="admin-box" data-tab="news">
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

          <div className="admin-box" data-tab="match">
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

          <div data-tab="players" style={{ marginTop: 35 }}>
            <p className="section-label">PLAYER DATABASE</p>
            <h2>MANAGE PLAYERS ({players.length})</h2>
            <input className="admin-input" placeholder="🔍 ТОГЛОГЧ ХАЙХ..." value={adminSearch} onChange={(e) => setAdminSearch(e.target.value)} />
            {rankedPlayers.filter((p) => p.name.toLowerCase().includes(adminSearch.trim().toLowerCase())).map((p) => (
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
          <div className="admin-box" data-tab="tour">
            <h2>ШИНЭ ТЭМЦЭЭН</h2>
            <div className="admin-form">
              {[["name", "НЭР", "text"], ["date", "ОГНОО", "date"], ["players", "ОРОЛЦОГЧИЙН ТОО", "number"], ["mode", "MODE", "text"]].map(([key, label, type]) => (
                <div key={key}>
                  <label className="admin-label">{label}</label>
                  <input className="admin-input" type={type} value={tourForm[key]} onChange={(e) => setTourForm({ ...tourForm, [key]: e.target.value })} />
                </div>
              ))}
              <select className="admin-input full" value={tourForm.status} onChange={(e) => setTourForm({ ...tourForm, status: e.target.value })}>
                <option>UPCOMING</option><option>LIVE</option><option>FINISHED</option>
              </select>
              <button className="red-button full" onClick={() => addItem("tournament", tourForm, () => setTourForm({ name: "", date: "", players: "", mode: "", status: "UPCOMING" }))}>ТЭМЦЭЭН НЭМЭХ +</button>
            </div>
            {tours.map((item) => (
              <div className="admin-player" key={item.id}>
                <span>{item.name} · {item.date}</span>
                <button className="secondary-button" style={{ color: red }} onClick={() => removeItem(item)}>DELETE</button>
              </div>
            ))}
          </div>
          <div className="admin-box" data-tab="team">
            <h2>АДМИН НЭМЭХ</h2>
            <div className="admin-form">
              <input className="admin-input" placeholder="НЭР" value={teamForm.name} onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })} />
              <input className="admin-input" placeholder="ҮҮРЭГ" value={teamForm.role} onChange={(e) => setTeamForm({ ...teamForm, role: e.target.value })} />
              <button className="red-button full" onClick={() => addItem("admin", teamForm, () => setTeamForm({ name: "", role: "" }))}>НЭМЭХ +</button>
            </div>
            {team.map((item) => (
              <div className="admin-player" key={item.id}>
                <span>{item.name} · {item.role}</span>
                <button className="secondary-button" style={{ color: red }} onClick={() => removeItem(item)}>DELETE</button>
              </div>
            ))}
          </div>
          <button data-tab="players" className="secondary-button" style={{ color: red, marginTop: 30 }} onClick={resetData}>RESET DEMO DATA</button>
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
          {tours.length === 0 && <p style={{ color: muted }}>Одоогоор тэмцээн алга.</p>}
          {tours.map((item) => (
            <article className="tournament-card" key={item.id}>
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
            {team.map((item) => (
              <article className="news-card" key={item.id}>
                <p className="section-label">MPMR ADMIN</p>
                <h2>{item.name}</h2>
                <p style={{ color: muted }}>{item.role}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {page === "about" && (
        <section className="container">
          <PageTitle label="ABOUT THE PROJECT" title="MPMR гэж юу вэ?" text="Монголын PUBG Mobile тоглогчдын ур чадвар, тэмцээний амжилт, оноо болон чансааг нэг дор харуулах ranking платформ." />
          <div className="profile-stats">
            <StatCard title="ТОГЛОГЧ" value={players.length} />
            <StatCard title="БҮРТГЭСЭН ЯЛАЛТ" value={players.reduce((sum, p) => sum + Number(p.wins), 0)} />
            <StatCard title="ТЭМЦЭЭН" value={tours.length} />
          </div>
          <div className="news-card" style={{ marginTop: 20 }}>
            <p className="section-label">ОНООНЫ СИСТЕМ</p>
            <p style={{ color: muted, lineHeight: 2 }}>Match ялбал +25, ялагдвал -10 оноо. Чансаа оноогоор автоматаар эрэмбэлэгдэнэ.</p>
            {[["Level 1–4", "100–499 оноо", 100], ["Level 5–8", "500–899 оноо", 500], ["Level 9–10", "900–1099 оноо", 900], ["MPMR PRO", "1100+ оноо", 1100]].map(([label, range, pts]) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 14 }}>
                <LevelBadge points={pts} size={36} />
                <b>{label}</b>
                <span style={{ color: muted }}>{range}</span>
              </div>
            ))}
          </div>
          <div className="news-card" style={{ textAlign: "center" }}>
            <p className="section-label">FOUNDERS & DEVELOPERS</p>
            <h2 style={{ letterSpacing: 5 }}>TAMIR <span style={{ color: red }}>×</span> OWARI</h2>
            <button className="red-button" onClick={() => navigate("contact")}>ХОЛБОО БАРИХ →</button>
          </div>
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
