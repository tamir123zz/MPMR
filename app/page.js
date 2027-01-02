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
// Модераторын бүртгэл (нууц үгийг КОДОНД БИШ, Supabase дээр тохируулна)
const MOD_EMAIL = "misshankk+mod@gmail.com";

// ↓↓↓ ХОЛБОО БАРИХ: линкээ "" дотор бичнэ. Хоосон бол харагдахгүй ↓↓↓
const CONTACTS = [
  { label: "INSTAGRAM", url: "https://www.instagram.com/tamiriushka" },
  { label: "TIKTOK", url: "https://www.tiktok.com/@mpmr.ub.mn" },
];

// Level 1 = 100, Level 2 = 200 ... Level 10 = 1000, түүнээс дээш АЛТАН
const LEVEL_STEP = 100;
const GOLD_POINTS = 1100;
const getLevel = (points) => Math.min(10, Math.max(1, Math.floor(Number(points) / LEVEL_STEP)));

function BanIcon({ size = 30 }) {
  return (
    <svg width={size * 1.2} height={size * 1.2} viewBox="0 0 48 48" role="img" aria-label="BANNED" style={{ flexShrink: 0, filter: "drop-shadow(0 0 5px #ff1f1f)" }}>
      <circle cx="24" cy="24" r="20" fill="#2a0508" stroke="#ff1f1f" strokeWidth="5" />
      <path d="M10 10 38 38" stroke="#ff1f1f" strokeWidth="5" />
      <text x="24" y="29" textAnchor="middle" fontSize="13" fontWeight="900" fill="#fff">BAN</text>
    </svg>
  );
}

// Дурсгалын далавч
function Wing({ flip }) {
  return (
    <span className={flip ? "wing right" : "wing left"} aria-hidden="true">
      <svg viewBox="0 0 120 90" width="100%" style={{ transform: flip ? "scaleX(-1)" : "none" }}>
        <g fill="url(#wg)" stroke="#fff" strokeOpacity="0.5" strokeWidth="0.6">
          <path d="M118 52C90 10 50 2 4 6c22 8 34 14 44 24C34 27 22 28 10 32c20 4 32 10 42 18-13-1-23 1-32 7 20 0 32 5 43 13-9 0-16 3-22 8 26 4 56-4 77-26Z" />
          <path d="M112 50C92 24 66 16 34 14c18 8 30 17 38 28M108 54C90 38 70 34 48 34M104 58C88 52 74 51 60 53" fill="none" />
        </g>
        <defs>
          <linearGradient id="wg" x1="1" x2="0">
            <stop offset="0" stopColor="#fff6d5" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.15" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}

// Модераторын тэмдэг: эргэдэг цагирагтай бамбай
function ModIcon({ size = 34 }) {
  return (
    <svg className="mod-icon" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <circle className="ring" cx="24" cy="24" r="22" fill="none" stroke="#ffd24a" strokeWidth="2" strokeDasharray="10 7" />
      <path d="M24 8 37 13v10c0 9-6 15-13 18-7-3-13-9-13-18V13Z" fill="#e63946" stroke="#fff" strokeWidth="2" />
      <path className="star" d="m24 15 3 6 6 1-4.500 4 1 7-5.500-3-5.500 3 1-7-4.500-4 6-1Z" fill="#fff6b0" />
    </svg>
  );
}

// Админы тэмдэг: титэм, хоёр эргэдэг цагираг, цацраг
function AdminIcon({ size = 128 }) {
  return (
    <svg className="mod-icon admin-icon" width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">
      <g className="ring" stroke="#ffd700" strokeWidth="2">
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M48 1v9" transform={"rotate(" + i * 30 + " 48 48)"} />)}
      </g>
      <circle className="ring back" cx="48" cy="48" r="36" fill="none" stroke="#fff3a0" strokeWidth="2.5" strokeDasharray="18 8 4 8" />
      <path d="M48 18 72 27v20c0 16-10 27-24 33-14-6-24-17-24-33V27Z" fill="#4a0a10" stroke="#ffd700" strokeWidth="3" />
      <path className="star" d="m33 37 8 8 7-15 7 15 8-8-4 22H37Z" fill="#ffd700" />
      <path d="M37 64h22" stroke="#fff6b0" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

// Дараагийн тэмцээн хүртэлх хугацаа
function Countdown({ tour, label }) {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  if (!tour || !now) return null;
  const left = Math.max(0, Math.floor((new Date(tour.date + "T00:00:00") - now) / 1000));
  const parts = [[Math.floor(left / 86400), "DAYS"], [Math.floor(left / 3600) % 24, "HRS"], [Math.floor(left / 60) % 60, "MIN"], [left % 60, "SEC"]];
  return (
    <section className="container">
      <div className="count">
        <p className="section-label">{label}</p>
        <h2>{tour.name}</h2>
        <div>{parts.map(([v, u]) => <span key={u}><b>{String(v).padStart(2, "0")}</b>{u}</span>)}</div>
      </div>
    </section>
  );
}

// 1 vs 1 харьцуулалт
function VsArena({ list, title }) {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const one = list.find((p) => p.name === a) || list[0];
  const two = list.find((p) => p.name === b) || list[1];
  if (!one || !two) return null;
  const rate = (p) => Math.round((Number(p.wins) / Math.max(1, Number(p.wins) + Number(p.losses))) * 100);
  const rows = [["POINTS", Number(one.points), Number(two.points)], ["WINS", Number(one.wins), Number(two.wins)], ["WIN RATE %", rate(one), rate(two)], ["TOURNAMENTS", Number(one.tournaments) || 0, Number(two.tournaments) || 0]];
  const side = (p, set) => (
    <div className="fighter">
      {p.photo ? <img src={p.photo} alt="" className="avatar big" /> : <span className="avatar big">{p.name[0].toUpperCase()}</span>}
      <select className="admin-input" value={p.name} onChange={(e) => set(e.target.value)}>
        {list.map((x) => <option key={x.name}>{x.name}</option>)}
      </select>
    </div>
  );
  return (
    <section className="container">
      <p className="section-label">1 VS 1</p>
      <h2 style={{ fontSize: 32 }}>{title}</h2>
      <div className="arena">
        <div className="fighters">{side(one, setA)}<strong>VS</strong>{side(two, setB)}</div>
        {rows.map(([label, x, y]) => (
          <div key={label} className="vs-row">
            <b className={x >= y ? "win" : ""}>{x}</b>
            <div><small>{label}</small><i><u style={{ width: (x + y ? (x / (x + y)) * 100 : 50) + "%" }} /></i></div>
            <b className={y >= x ? "win" : ""}>{y}</b>
          </div>
        ))}
      </div>
    </section>
  );
}

// Top 3-ын нэмэлт хүрээ
function LevelBadge({ points, size = 30, rank, banned }) {
  if (banned) return <BanIcon size={size} />;
  if (!rank || rank > 3) return <Badge points={points} size={size} />;
  return (
    <span className={"frame f" + rank} style={{ width: size * 1.2, height: size * 1.2 }} title={"TOP " + rank}>
      {rank === 1 && <span className="rays" />}
      <span className={"crown c" + rank} style={{ fontSize: rank === 1 ? size * 0.6 : size * 0.42 }}>{rank === 1 ? "👑" : "✦"}</span>
      <Badge points={points} size={size * 0.75} />
    </span>
  );
}

function Badge({ points, size = 30 }) {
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

  const [adminTab, setAdminTab] = useState("players");
  const [items, setItems] = useState([]);
  const [tourForm, setTourForm] = useState({ name: "", date: "", players: "", mode: "", status: "UPCOMING" });

  const [adminSearch, setAdminSearch] = useState("");
  const [role, setRole] = useState("admin");
  const [loginAs, setLoginAs] = useState("admin");
  const [modPass, setModPass] = useState("");
  const boss = role === "admin";

  async function changeModPassword() {
    if (modPass.length < 8) return alert("Нууц үг дор хаяж 8 тэмдэгт байна");
    const { error } = await supabase.rpc("mpmr_set_mod_password", { new_password: modPass });
    if (error) return alert("Алдаа: " + error.message);
    setModPass("");
    alert("Модераторын нууц үг солигдлоо. Хуучин нууц үг ажиллахгүй.");
  }

  // Хэл: MN / EN
  const [lang, setLang] = useState("mn");
  const t = (mn, en) => (lang === "en" ? en : mn);
  useEffect(() => {
    try { setLang(localStorage.getItem("mpmr-lang") || "mn"); } catch {}
  }, []);
  function toggleLang() {
    const next = lang === "mn" ? "en" : "mn";
    setLang(next);
    try { localStorage.setItem("mpmr-lang", next); } catch {}
  }

  // Шинэ тоглогчийн хүсэлт
  const EMPTY_APPLY = { name: "", team: "", country: "MONGOLIA", gameId: "", tiktok: "", gender: "male", photo: "", note: "", bio: "" };
  const [apply, setApply] = useState(EMPTY_APPLY);
  const [sending, setSending] = useState(false);
  const [requests, setRequests] = useState([]);

  async function pickPhoto(file) {
    if (!file) return;
    try {
      const img = await createImageBitmap(file);
      const scale = Math.min(1, 400 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      const photo = canvas.toDataURL("image/jpeg", 0.8);
      setApply((a) => ({ ...a, photo }));
    } catch {
      alert(t("Энэ зургийг уншиж чадсангүй", "Could not read this image"));
    }
  }

  async function sendApply() {
    if (!supabase) return;
    if (!apply.name.trim() || !apply.gameId.trim()) return alert(t("Нэр болон PUBG ID-гаа бичнэ үү", "Enter your name and PUBG ID"));
    setSending(true);
    const { error } = await supabase.from("mpmr_requests").insert({ data: apply });
    setSending(false);
    if (error) return alert(error.message);
    setApply(EMPTY_APPLY);
    alert(t("Хүсэлт илгээгдлээ! Админ шалгаад профайл үүсгэнэ.", "Request sent! An admin will review it."));
  }

  const fetchRequests = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase.from("mpmr_requests").select("*").order("id");
    if (!error) setRequests(data);
  }, []);

  useEffect(() => {
    if (!admin) return;
    fetchRequests();
    const interval = setInterval(fetchRequests, 20000);
    return () => clearInterval(interval);
  }, [admin, fetchRequests]);

  async function removeRequest(id) {
    const { error } = await supabase.from("mpmr_requests").delete().eq("id", id);
    if (error) return alert(error.message);
    fetchRequests();
  }

  async function approveRequest(req) {
    const d = req.data;
    const text = (v) => String(v || "").trim().slice(0, 40);
    const name = text(d.name);
    const norm = (n) => String(n).toLowerCase().replace(/\s+/g, "");
    if (!name || players.some((p) => norm(p.name) === norm(name))) return alert("Нэр хоосон эсвэл аль хэдийн бүртгэгдсэн: " + name);
    setSending(true);
    try {
      let photo = "";
      if (String(d.photo).startsWith("data:image/jpeg;base64,")) {
        const blob = await (await fetch(d.photo)).blob();
        const path = "player-" + Date.now() + ".jpg";
        const { error } = await supabase.storage.from("mpmr-news").upload(path, blob, { contentType: "image/jpeg" });
        if (error) throw error;
        photo = supabase.storage.from("mpmr-news").getPublicUrl(path).data.publicUrl;
      }
      // Зөвхөн эдгээр талбарыг авна (оноог хэрэглэгч өөрөө тавьж чадахгүй)
      const player = { ...EMPTY_FORM, name, team: text(d.team) || "MONGOLIA", country: text(d.country) || "MONGOLIA", gameId: text(d.gameId), tiktok: text(d.tiktok), bio: String(d.bio || "").trim().slice(0, 500), gender: d.gender === "female" ? "female" : "male", photo };
      if (await persistPlayers([...players, player])) {
        await removeRequest(req.id);
        setMessage(name + " профайл үүслээ");
      }
    } catch (e) {
      alert("Алдаа: " + e.message);
    } finally {
      setSending(false);
    }
  }

  // Дурсгалын лаа
  const [candles, setCandles] = useState(0);
  const [lit, setLit] = useState(false);
  const fetchCandles = useCallback(async () => {
    if (!supabase) return;
    const { count, error } = await supabase.from("mpmr_candles").select("*", { count: "exact", head: true });
    if (!error) setCandles(count || 0);
  }, []);
  useEffect(() => {
    fetchCandles();
    try { setLit(localStorage.getItem("mpmr-candle") === "1"); } catch {}
  }, [fetchCandles]);
  async function lightCandle() {
    if (lit || !supabase) return;
    setLit(true);
    const { error } = await supabase.from("mpmr_candles").insert({});
    if (error) {
      setLit(false);
      return alert(t("Лаа асааж чадсангүй. Дахин оролдоно уу.", "Could not light the candle. Please try again."));
    }
    try { localStorage.setItem("mpmr-candle", "1"); } catch {}
    fetchCandles();
  }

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
  const mods = items.filter((i) => i.kind === "moderator");
  const [modForm, setModForm] = useState({ name: "", tiktok: "", role: "moderator" });
  const [modId, setModId] = useState(null);
  const tiktokName = (v) => String(v || "").trim().replace(/^.*@/, "").split(/[/?]/)[0];

  async function saveMod() {
    const data = { name: modForm.name.trim(), tiktok: tiktokName(modForm.tiktok), role: modForm.role };
    if (!data.name) return alert("НЭР БИЧНЭ ҮҮ");
    const table = supabase.from("mpmr_items");
    const { error } = modId ? await table.update({ data }).eq("id", modId) : await table.insert({ kind: "moderator", data });
    if (error) return alert("Алдаа: " + error.message);
    setModForm({ name: "", tiktok: "", role: "moderator" });
    setModId(null);
    fetchItems();
  }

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
      email: loginAs === "admin" ? ADMIN_EMAIL : MOD_EMAIL,
      password: pin,
    });

    if (error) {
      setMessage("Нэвтрэх алдаа: " + error.message);
      return;
    }

    setRole(loginAs);
    setAdminTab("players");
    setAdmin(true);
    setPage("admin");
    setPin("");
    setMessage("");
  }


  // Том жижиг үсэг, зайг үл харгалзан ижил нэр хайна
  const normName = (n) => String(n).toLowerCase().replace(/\s+/g, "");
  const duplicate = players.find((p) => p.name !== editing && normName(p.name) === normName(form.name));

  async function savePlayer() {
    if (!form.name.trim()) return alert("PLAYER NAME REQUIRED");
    const newName = form.name.trim();
    if (duplicate) return alert("'" + duplicate.name + "' нэртэй тоглогч аль хэдийн бүртгэгдсэн байна!");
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
      points: Math.max(0, Number(p.points) + (win ? 35 : -33)),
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

  async function toggleBan(player) {
    if (!confirm((player.banned ? "UNBAN " : "BAN ") + player.name + "?")) return;
    const next = players.map((p) => (p.name === player.name ? { ...p, banned: !p.banned } : p));
    if (await persistPlayers(next)) setMessage(player.name + (player.banned ? " — BAN ЦУЦЛАГДЛАА" : " — BANNED"));
  }

  const nameClass = (p) => p.banned ? "banned" : "glow " + (p.gender === "female" ? "female" : "male") + (p.rank <= 10 ? " flame" : "");

  const winRate = (p) => ((Number(p.wins) / Math.max(1, Number(p.wins) + Number(p.losses))) * 100).toFixed(1);

  function PlayerCard({ player }) {
    return (
      <article className="player-card" key={player.name} onClick={() => openPlayer(player)}>
        <div className="player-rank">#{player.rank}<div><Trend player={player} /></div></div>
        <button className="badge-btn" aria-label={player.name + " profile"}><LevelBadge points={player.points} rank={player.rank} banned={player.banned} size={26} /></button>
        <div className="player-info">
          <span className={"player-name " + nameClass(player)}>{player.name}</span>
          <p className="player-team">{player.team}</p>
          <div className="player-mini-stats">
            <span>W {player.wins}</span><span>L {player.losses}</span><span>{winRate(player)}% WR</span>
          </div>
        </div>
        <div className="player-points">
          <strong>{Number(player.points).toLocaleString()}</strong><span>{t("ОНОО", "POINTS")}</span>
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
                  <th style={{ padding: 18 }}>{t("RANK", "RANK")}</th><th>{t("ТОГЛОГЧ", "PLAYER")}</th><th>{t("LEVEL", "LEVEL")}</th><th>{t("БАГ", "TEAM")}</th><th>{t("ОНОО", "POINTS")}</th>
                </tr>
              </thead>
              <tbody>
                {data.map((player) => (
                  <tr key={player.name} className="ranking-row" onClick={() => openPlayer(player)}>
                    <td style={{ padding: 20, color: red, fontWeight: "bold" }}>#{player.rank}<Trend player={player} /></td>
                    <td style={{ padding: 12 }}>
                      <span className={"table-player-name " + nameClass(player)}>{player.name}</span>
                    </td>
                    <td><button className="badge-btn" aria-label={player.name + " profile"}><LevelBadge points={player.points} rank={player.rank} banned={player.banned} /></button></td>
                    <td style={{ color: muted }}>{player.team}</td>
                    <td style={{ fontWeight: "bold" }}>{Number(player.points).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mobile-ranking">
          {data.map((player) => PlayerCard({ player }))}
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
        <span className="ghost" aria-hidden="true">{label.replace("MPMR ", "")}</span>
        <p className="section-label">{label}</p>
        <h1 className="page-title">{title}</h1>
        {text && <p className="page-description">{text}</p>}
      </div>
    );
  }

  const newsList = (items) =>
    items.length === 0 ? (
      <p style={{ color: muted }}>{t("Одоогоор мэдээ алга.", "No news yet.")}</p>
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
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=Oswald:wght@500;700&display=swap" />
      <div className="embers" aria-hidden="true">
        {Array.from({ length: 45 }, (_, i) => (
          <i key={i} style={{ left: ((i * 37) % 100) + "%", width: 3 + (i % 4) * 2, height: 3 + (i % 4) * 2, animationDuration: 9 + (i % 7) * 2 + "s", animationDelay: -i * 1.3 + "s" }} />
        ))}
      </div>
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
        .badge.gold { animation: glow 1.8s ease-in-out infinite; }
        @keyframes glow { 50% { filter: drop-shadow(0 0 11px #ffc93c); } }
        .bar { height: 8px; background: #262626; border-radius: 9px; overflow: hidden; margin: 6px 0 14px; }
        .bar i { display: block; height: 100%; background: linear-gradient(90deg, #e63946, #ffc93c); }
        .avatar { width: 76px; height: 76px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 34px; font-weight: 900; background: #1c1c1c; border: 3px solid #e63946; box-shadow: 0 0 18px #e6394688; }
        .tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 22px; }
        .admin-area[data-active="mod"] [data-tab]:not([data-tab="mod"]) { display: none; }
        .admin-area[data-active="players"] [data-tab]:not([data-tab="players"]), .admin-area[data-active="match"] [data-tab]:not([data-tab="match"]), .admin-area[data-active="news"] [data-tab]:not([data-tab="news"]), .admin-area[data-active="tour"] [data-tab]:not([data-tab="tour"]), .admin-area[data-active="apply"] [data-tab]:not([data-tab="apply"]) { display: none; }
        .frame { position: relative; display: inline-flex; flex-shrink: 0; align-items: center; justify-content: center; isolation: isolate; border-radius: 50%; }
        .frame::before { content: ""; position: absolute; inset: 0; border-radius: 50%; z-index: -2; }
        .frame::after { content: ""; position: absolute; inset: 3px; border-radius: 50%; background: #0d0d0d; z-index: -1; }
        .f1::before { background: conic-gradient(#ffd700, #fff6b0, #ff8c00, #ffd700, #fff6b0, #ff8c00, #ffd700); animation: spin 2s linear infinite; }
        .f1 { box-shadow: 0 0 9px #ffd700, 0 0 15px #ff9d00aa; }
        .f2::before { background: conic-gradient(#ffffff, #38c6ff, #0b4f8a, #ffffff, #38c6ff, #0b4f8a, #ffffff); animation: spin 2.8s linear infinite; }
        .f2 { animation: pulse2 1.6s ease-in-out infinite; }
        .f3::before { background: conic-gradient(#ffe0b5, #ff7a1a, #7a2e00, #ffe0b5, #ff7a1a, #7a2e00, #ffe0b5); animation: spin 3.6s linear infinite; }
        .f3 { animation: pulse3 1.9s ease-in-out infinite; }
        @keyframes pulse2 { 0%, 100% { box-shadow: 0 0 6px #38c6ff; } 50% { box-shadow: 0 0 14px #9fe4ff, 0 0 20px #38c6ff88; } }
        @keyframes pulse3 { 0%, 100% { box-shadow: 0 0 5px #ff7a1a; } 50% { box-shadow: 0 0 12px #ffb066, 0 0 17px #ff7a1a77; } }
        .crown { position: absolute; top: -0.75em; left: 50%; translate: -50% 0; line-height: 1; filter: drop-shadow(0 0 5px #ffd700); }
        .crown.c2 { color: #d9f4ff; filter: drop-shadow(0 0 4px #38c6ff) drop-shadow(0 0 2px #38c6ff); }
        .crown.c3 { color: #ffd2a1; filter: drop-shadow(0 0 4px #ff7a1a) drop-shadow(0 0 2px #ff7a1a); }
        .f1::before { background: conic-gradient(#fff, #ffd700, #ff5a00, #fff, #ffd700, #ff5a00, #fff); animation: spin 1.2s linear infinite; }
        .f1 { animation: pulse1 1s ease-in-out infinite; }
        @keyframes pulse1 { 0%, 100% { box-shadow: 0 0 8px #ffd700, 0 0 16px #ff8c00; } 50% { box-shadow: 0 0 14px #fff3a0, 0 0 26px #ffb300, 0 0 38px #ff5a0099; } }
        .rays { position: absolute; inset: -7px; border-radius: 50%; z-index: -3; pointer-events: none; background: repeating-conic-gradient(#ffd700 0deg 9deg, transparent 9deg 30deg); -webkit-mask: radial-gradient(circle, transparent 55%, #000 58%, transparent 74%); mask: radial-gradient(circle, transparent 55%, #000 58%, transparent 74%); animation: spin 5s linear infinite reverse; }
        .rays::before, .rays::after { content: "✦"; position: absolute; color: #fff6b0; font-size: 10px; text-shadow: 0 0 6px #ffd700; }
        .rays::before { top: 8%; right: 2%; }
        .rays::after { bottom: 8%; left: 2%; }
        .crown.c1 { animation: bob 1.2s ease-in-out infinite; filter: drop-shadow(0 0 4px #fff3a0) drop-shadow(0 0 9px #ff8c00); }
        @keyframes bob { 50% { translate: -50% -3px; scale: 1.15; } }
        @media (prefers-reduced-motion: reduce) { .rays, .crown.c1 { animation: none !important; } }
        @keyframes spin { to { rotate: 360deg; } }
        @media (prefers-reduced-motion: reduce) { .frame, .frame::before { animation: none !important; } }
        .contact-card { display: flex; align-items: center; gap: 16px; padding: 22px; border-radius: 12px; border: 1px solid #3a1a1f; background: linear-gradient(130deg, #2a1015, #111 60%); color: white; text-decoration: none; transition: translate 0.2s, border-color 0.2s; }
        .contact-card:hover { translate: 0 -4px; border-color: #e63946; }
        .contact-icon { width: 52px; height: 52px; flex-shrink: 0; border-radius: 14px; background: #e63946; display: flex; align-items: center; justify-content: center; font-size: 26px; }
        .contact-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; margin-bottom: 20px; }
        .memorial { position: relative; overflow: hidden; text-align: center; padding: 40px 16px; margin: 10px 0 20px; border-radius: 16px; border: 1px solid #5a4a22; background: radial-gradient(ellipse at 50% 30%, #2b2414, #0b0b0b 70%); box-shadow: 0 0 30px #ffd77a22; }
        .memorial-label { color: #d9c48a; letter-spacing: 4px; font-size: 11px; }
        .wings { display: flex; align-items: center; justify-content: center; }
        .wings h2 { margin: 0 -8px; z-index: 1; font-size: clamp(30px, 8vw, 62px); letter-spacing: 5px; color: #fffaf0; text-shadow: 0 0 12px #ffe3a0, 0 0 30px #ffd77a88; }
        .wing { width: clamp(80px, 24vw, 220px); flex-shrink: 1; filter: drop-shadow(0 0 9px #ffeab088); }
        .wing.left { transform-origin: 100% 60%; animation: flapL 4s ease-in-out infinite; }
        .wing.right { transform-origin: 0 60%; animation: flapR 4s ease-in-out infinite; }
        @keyframes flapL { 50% { rotate: 11deg; scale: 0.95 1.04; } }
        @keyframes flapR { 50% { rotate: -11deg; scale: 0.95 1.04; } }
        .memorial-date { color: #b9a878; font-size: 13px; }
        .memorial-text { color: #e8e2d0; max-width: 520px; margin: 18px auto; line-height: 1.9; }
        .candle { position: relative; width: 14px; height: 38px; margin: 34px auto 18px; border-radius: 3px; background: linear-gradient(#fff6e0, #cdbb92); }
        .candle b { position: absolute; left: 2px; bottom: 100%; width: 10px; height: 18px; border-radius: 50% 50% 45% 45%; opacity: 0; }
        .candle.on b { opacity: 1; background: radial-gradient(circle at 50% 70%, #fff, #ffd45a 45%, #ff7a00); box-shadow: 0 0 18px 7px #ffb34788; animation: flicker 1.1s ease-in-out infinite alternate; }
        @keyframes flicker { to { scale: 0.9 1.15; rotate: 3deg; } }
        .memorial-button { background: none; border: 1px solid #d9c48a; color: #f3e6bd; border-radius: 99px; padding: 12px 22px; cursor: pointer; }
        .memorial-button:disabled { opacity: 0.7; cursor: default; }
        .spark { position: absolute; bottom: 0; width: 4px; height: 4px; border-radius: 50%; background: #ffe9b0; box-shadow: 0 0 8px #ffe9b0; opacity: 0; animation: rise 7s linear infinite; pointer-events: none; }
        @keyframes rise { 20% { opacity: 0.8; } 100% { translate: 0 -420px; opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .wing, .spark, .candle b { animation: none !important; } }
        .banned { opacity: 0.55; text-decoration: line-through; }
        .glow { --c: #ff2b3d; --f: #ff8a00; text-shadow: 0 0 6px var(--c), 0 0 14px var(--c); }
        .glow.female { --c: #ff4fc3; --f: #ff9ad8; }
        .glow.flame { --hot: #fff1a8; --mid: #ff9d1f; animation: flame 0.9s ease-in-out infinite alternate; }
        .glow.female.flame { --hot: #ffe3f4; --mid: #ff66c4; }
        @keyframes flame {
          0% { text-shadow: 0 0 2px var(--hot), 0 -1px 4px var(--mid), 1px -3px 6px var(--c), -1px -5px 9px var(--c); }
          35% { text-shadow: 0 0 3px var(--hot), -1px -2px 4px var(--mid), -1px -5px 7px var(--c), 1px -7px 11px var(--c); }
          70% { text-shadow: 0 0 2px var(--hot), 1px -2px 5px var(--mid), 2px -4px 7px var(--c), 0 -8px 10px var(--c); }
          100% { text-shadow: 0 0 3px var(--hot), 0 -2px 4px var(--mid), -2px -4px 8px var(--c), 1px -6px 10px var(--c); }
        }
        @media (prefers-reduced-motion: reduce) { .glow.flame { animation: none; } }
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
        ::selection { background: #ff2b3d; color: #fff; }
        ::-webkit-scrollbar { width: 10px; }
        ::-webkit-scrollbar-thumb { background: linear-gradient(#ff2b3d, #6d0b14); border-radius: 9px; }
        .mpmr nav.navbar { background: #0b0b0bcc; backdrop-filter: blur(12px); border-bottom: 1px solid #e6394666; box-shadow: 0 4px 24px #e6394622; }
        .hero { position: relative; overflow: hidden; isolation: isolate; background: radial-gradient(ellipse at 80% 15%, #6b121d, transparent 55%), radial-gradient(ellipse at 0% 100%, #3b0a10, transparent 50%), #0a0607; }
        .hero::before { content: ""; position: absolute; inset: 0; z-index: -2; background: linear-gradient(#ff2b3d12 1px, transparent 1px) 0 0 / 44px 44px, linear-gradient(90deg, #ff2b3d12 1px, transparent 1px) 0 0 / 44px 44px; -webkit-mask: linear-gradient(#000, transparent); mask: linear-gradient(#000, transparent); }
        .embers { position: fixed; inset: 0; z-index: 15; pointer-events: none; overflow: hidden; container-type: size; }
        .embers i { position: absolute; bottom: -12px; border-radius: 50%; background: #ff4655; box-shadow: 0 0 10px 2px #ff1f33aa; opacity: 0; animation: ember linear infinite; }
        @keyframes ember { 15% { opacity: 0.65; } 50% { transform: translate(22px, -50cqh); } 100% { transform: translate(-14px, -105cqh); opacity: 0; } }
        .section-label::before { content: ""; display: inline-block; width: 26px; height: 2px; background: #ff2b3d; box-shadow: 0 0 8px #ff2b3d; vertical-align: middle; margin-right: 10px; }
        .red-button { background: linear-gradient(120deg, #ff3b4a, #a80f1e); box-shadow: 0 6px 20px #e6394655; }
        .red-button:hover { translate: 0 -2px; }
        .news-card, .tournament-card, .stat-card, .admin-box, .menu-button { background: linear-gradient(145deg, #1c1113, #0e0d0d 65%); border-color: #3a2024; }
        .stat-card { border-top: 2px solid #e63946; }
        .news-card, .tournament-card, .stat-card, .player-card, .menu-button { transition: translate 0.2s, border-color 0.2s, box-shadow 0.2s; }
        .tournament-card:hover, .stat-card:hover, .player-card:hover, .menu-button:hover { translate: 0 -3px; border-color: #e63946; box-shadow: 0 8px 24px #e6394630; }
        .fame { text-align: center; font-size: clamp(28px, 6vw, 48px); letter-spacing: 6px; background: linear-gradient(100deg, #a9781c 30%, #fff6c4 50%, #a9781c 70%) 0 0 / 250% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: shine 3.5s linear infinite; }
        @keyframes shine { to { background-position: -250% 0; } }
        .podium { display: flex; align-items: flex-end; justify-content: center; gap: 6px; padding-top: 30px; }
        .step { --m: #ffd700; position: relative; flex: 1; min-width: 0; max-width: 240px; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 0; background: none; border: none; color: white; cursor: pointer; overflow-wrap: anywhere; animation: rise-in 0.9s cubic-bezier(0.2, 1.4, 0.4, 1) both; }
        .s1 { order: 2; animation-delay: 0.5s; }
        .s2 { --m: #7fd6ff; order: 1; animation-delay: 0.25s; }
        .s3 { --m: #ff8a3a; order: 3; }
        @keyframes rise-in { from { opacity: 0; translate: 0 90px; scale: 0.8; } }
        .beam { position: absolute; bottom: 0; left: 0; right: 0; height: 125%; pointer-events: none; background: linear-gradient(var(--m), transparent); clip-path: polygon(38% 0, 62% 0, 100% 100%, 0 100%); opacity: 0.12; animation: sway 3s ease-in-out infinite alternate; }
        @keyframes sway { to { opacity: 0.28; } }
        .medal { font-size: 30px; filter: drop-shadow(0 0 10px var(--m)); animation: float 2s ease-in-out infinite alternate; }
        .s1 .medal { font-size: 46px; }
        .orb { position: relative; display: flex; padding: 5px; border-radius: 50%; isolation: isolate; animation: float 3s ease-in-out infinite alternate; }
        .orb::before { content: ""; position: absolute; inset: 0; border-radius: 50%; z-index: -1; background: conic-gradient(var(--m), transparent 30%, var(--m) 50%, transparent 80%, var(--m)); animation: spin 2.5s linear infinite; box-shadow: 0 0 25px var(--m); }
        .orb .avatar { width: clamp(64px, 17vw, 96px); height: clamp(64px, 17vw, 96px); border-color: #0b0b0b; }
        .s1 .orb .avatar { width: clamp(80px, 22vw, 130px); height: clamp(80px, 22vw, 130px); }
        .s1 .orb::after { content: ""; position: absolute; inset: -30px; z-index: -2; border-radius: 50%; background: repeating-conic-gradient(#ffd70066 0deg 7deg, transparent 7deg 24deg); -webkit-mask: radial-gradient(#000 35%, transparent 70%); mask: radial-gradient(#000 35%, transparent 70%); animation: spin 14s linear infinite; }
        @keyframes float { to { translate: 0 -9px; } }
        .block { position: relative; overflow: hidden; width: 100%; height: 125px; display: flex; flex-direction: column; align-items: center; justify-content: center; border-top: 4px solid var(--m); border-radius: 12px 12px 0 0; background: linear-gradient(#2a1518, #0b0909); box-shadow: 0 -6px 26px -8px var(--m); }
        .s1 .block { height: 175px; }
        .s3 .block { height: 100px; }
        .block::after { content: ""; position: absolute; top: 0; bottom: 0; width: 40%; left: -60%; background: linear-gradient(100deg, transparent, #ffffff33, transparent); animation: sweep 3s ease-in-out infinite; }
        @keyframes sweep { 60%, 100% { left: 130%; } }
        .block strong { font-size: 38px; line-height: 1; color: var(--m); text-shadow: 0 0 14px var(--m); }
        .block small { color: #aaa; font-size: 10px; }
        .mod-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 20px; }
        .mod-card { position: relative; overflow: hidden; isolation: isolate; display: block; padding: 2px; border-radius: 20px; color: white; text-decoration: none; animation: rise-in 0.7s ease both; transition: transform 0.25s, box-shadow 0.25s; }
        .mod-card::before { content: ""; position: absolute; inset: -60%; z-index: -1; background: conic-gradient(#e63946, transparent 25%, #ffd24a 50%, transparent 75%, #e63946); animation: spin 4s linear infinite; }
        .mod-card:hover { transform: translateY(-8px) scale(1.03); box-shadow: 0 14px 40px #e6394666; }
        .mod-inner { display: flex; flex-direction: column; align-items: center; gap: 14px; height: 100%; padding: 30px 16px; border-radius: 18px; background: radial-gradient(ellipse at 50% 0, #3a1219, #0d0b0b 65%); text-align: center; }
        .mod-avatar { width: 86px; height: 86px; display: flex; align-items: center; justify-content: center; font-size: 36px; font-weight: 900; clip-path: polygon(50% 0, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%); background: linear-gradient(135deg, #ff3b4a, #5c0710); animation: float 2.5s ease-in-out infinite alternate; }
        .mod-name { display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 20px; font-weight: 900; letter-spacing: 2px; overflow-wrap: anywhere; }
        .mod-icon { flex-shrink: 0; filter: drop-shadow(0 0 6px #ffd24a); }
        .mod-icon .ring { transform-origin: center; animation: spin 6s linear infinite; }
        .mod-icon .star { transform-origin: 24px 24px; animation: pulse-star 1.3s ease-in-out infinite alternate; }
        @keyframes pulse-star { to { scale: 1.2; } }
        .mod-tag { display: flex; align-items: center; gap: 7px; font-size: 10px; letter-spacing: 3px; color: #ffd24a; }
        .mod-tag i { width: 7px; height: 7px; border-radius: 50%; background: #65d68a; box-shadow: 0 0 9px #65d68a; animation: sway 1s ease-in-out infinite alternate; }
        .mod-link { border: 1px solid #e63946; border-radius: 99px; padding: 8px 14px; font-size: 13px; overflow-wrap: anywhere; }
        @media (prefers-reduced-motion: reduce) { .fame, .step, .beam, .medal, .orb, .orb::before, .orb::after, .block::after, .mod-card, .mod-card::before, .mod-avatar, .mod-icon * { animation: none !important; } }
        .mod-emblem { display: flex; align-items: center; justify-content: center; min-height: 130px; animation: float 2.5s ease-in-out infinite alternate; }
        .mod-icon .ring.back { animation-direction: reverse; animation-duration: 4s; }
        .admin-icon { filter: drop-shadow(0 0 10px #ffd700) drop-shadow(0 0 22px #ff8c00); }
        .admin-icon .star { transform-origin: 48px 45px; }
        .mod-card.boss { padding: 3px; box-shadow: 0 0 28px #ffd70055; }
        .mod-card.boss::before { background: conic-gradient(#ffd700, #fff6b0, #ff8c00, #5a3b00, #ffd700, #fff6b0, #ff8c00, #5a3b00, #ffd700); animation-duration: 2.5s; }
        .mod-card.boss .mod-inner { background: radial-gradient(ellipse at 50% 0, #4a3508, #0d0b08 68%); }
        .mod-card.boss .mod-name { font-size: 24px; color: #fff3b0; text-shadow: 0 0 12px #ffb300; }
        @media (prefers-reduced-motion: reduce) { .mod-emblem { animation: none !important; } }
        @media (prefers-reduced-motion: reduce) { .embers { display: none; } }
        .mpmr, .mpmr button, .mpmr input, .mpmr select, .mpmr textarea { font-family: Inter, Arial, sans-serif; }
        .mpmr h1, .mpmr h2, .mpmr h3, .mpmr .brand, .mpmr .foot-brand { font-family: Oswald, Inter, sans-serif; text-transform: uppercase; }
        .navlinks { display: none; gap: 4px; }
        .navlinks button { background: none; border: none; border-bottom: 2px solid transparent; color: #aaa; padding: 10px 9px; font-size: 12px; font-weight: 800; cursor: pointer; }
        .navlinks button:hover, .navlinks button.on { color: white; border-bottom-color: #ff2b3d; }
        @media (min-width: 1200px) { .navlinks { display: flex; } }
        .hero-grid { display: grid; grid-template-columns: 1.4fr 1fr; align-items: center; gap: 30px; padding-top: 90px; padding-bottom: 60px; }
        .ghost-button { margin: 20px 0 0 12px; padding: 14px 22px; background: transparent; color: white; border: 1px solid #ffffff55; border-radius: 6px; font-weight: 800; cursor: pointer; }
        .emblem { position: relative; width: min(300px, 70vw); aspect-ratio: 1; margin: auto; display: flex; flex-direction: column; align-items: center; justify-content: center; }
        .emblem i { position: absolute; inset: 0; border-radius: 50%; border: 2px solid transparent; border-top-color: #ff2b3d; border-bottom-color: #ff2b3d55; animation: spin 9s linear infinite; }
        .emblem i:nth-child(2) { inset: 24px; border-left-color: #ffd24a; animation-direction: reverse; animation-duration: 6s; }
        .emblem i:nth-child(3) { inset: 48px; border: none; background: radial-gradient(#e6394666, transparent 70%); animation: sway 2s ease-in-out infinite alternate; }
        .emblem b { position: relative; font: 700 58px Oswald, sans-serif; letter-spacing: 4px; }
        .emblem b span, .foot-brand span { color: #ff2b3d; }
        .emblem small { position: relative; letter-spacing: 8px; color: #aaa; }
        .statbar { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; max-width: 1120px; margin: 0 auto 30px; background: #ff2b3d33; border: 1px solid #ff2b3d33; }
        .statbar div { background: #0d0809ee; padding: 20px 10px; text-align: center; min-width: 0; overflow-wrap: anywhere; }
        .statbar strong { display: block; font: 700 clamp(20px, 3.5vw, 34px) Oswald, sans-serif; }
        .statbar span { color: #999; font-size: 10px; letter-spacing: 2px; }
        .ticker { overflow: hidden; background: linear-gradient(90deg, #8c0f1c, #e63946, #8c0f1c); white-space: nowrap; padding: 10px 0; }
        .ticker div { display: inline-block; animation: ticker 35s linear infinite; }
        .ticker span { margin: 0 22px; font-weight: 800; font-size: 13px; }
        @keyframes ticker { to { transform: translateX(-50%); } }
        .quick { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
        .quick button { position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 10px; text-align: left; padding: 26px; color: white; cursor: pointer; border: 1px solid #3a2024; border-radius: 4px 22px 4px 22px; background: linear-gradient(140deg, #1d1012, #0b0a0a); transition: translate 0.25s, border-color 0.25s, box-shadow 0.25s; }
        .quick button:hover { translate: 0 -6px; border-color: #ff2b3d; box-shadow: 0 14px 34px #e6394640; }
        .quick span { font-size: 30px; }
        .quick b { font: 700 22px Oswald, sans-serif; letter-spacing: 1px; }
        .quick small { color: #999; }
        .quick em { position: absolute; right: 10px; top: -8px; font: 700 70px Oswald, sans-serif; color: #ff2b3d18; }
        .page-heading { position: relative; overflow: hidden; margin-bottom: 30px; padding: 34px 28px; border: 1px solid #3a2024; border-left: 5px solid #ff2b3d; border-radius: 4px 20px 4px 20px; background: linear-gradient(115deg, #2b0d12, #0d0a0a 60%); }
        .page-heading .page-title { position: relative; margin: 8px 0; overflow-wrap: anywhere; }
        .page-heading p { position: relative; }
        .ghost { position: absolute; right: -8px; bottom: -18px; font: 700 clamp(60px, 12vw, 130px) Oswald, sans-serif; color: transparent; -webkit-text-stroke: 1px #ff2b3d2e; white-space: nowrap; pointer-events: none; }
        .desktop-table table { border-spacing: 0 8px; border-collapse: separate !important; }
        .desktop-table th { font-size: 11px; letter-spacing: 3px; }
        .ranking-row td { background: linear-gradient(#181011, #100d0d); border-block: 1px solid #2d1b1e; }
        .ranking-row td:first-child { border-left: 3px solid #e63946; border-radius: 8px 0 0 8px; font: 700 20px Oswald, sans-serif; }
        .ranking-row td:last-child { border-radius: 0 8px 8px 0; font: 700 20px Oswald, sans-serif; }
        .ranking-row:hover td { background: #231315; }
        section[data-page] { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 18px; align-items: start; }
        section[data-page] > .page-heading, section[data-page] > p { grid-column: 1 / -1; }
        section[data-page] > article { margin: 0; border-radius: 4px 20px 4px 20px; border-top: 3px solid #e63946; }
        .tournament-card > p:first-child { display: inline-block; margin: 0; padding: 6px 12px; border: 1px solid currentColor; border-radius: 99px; font-size: 11px; font-weight: 800; letter-spacing: 2px; }
        .tournament-card h2 { font-size: 30px; }
        .news-card h3 { font-size: 22px; }
        .admin-input:focus, .mpmr input:focus { outline: none; border-color: #ff2b3d !important; box-shadow: 0 0 0 3px #e6394633; }
        .foot { text-align: center; padding: 50px 6% 30px; border-top: 1px solid #e6394666; background: radial-gradient(ellipse at 50% 0, #2b0d12, #080808 70%); }
        .foot-brand { font-size: 36px; letter-spacing: 6px; }
        .foot p { color: #999; font-size: 11px; letter-spacing: 3px; }
        .foot div { display: flex; flex-wrap: wrap; justify-content: center; gap: 18px; margin: 24px 0; }
        .foot button, .foot a { background: none; border: none; color: #ccc; font-size: 12px; font-weight: 800; text-decoration: none; cursor: pointer; }
        .foot small { color: #666; }
        @media (max-width: 800px) { .hero-grid { grid-template-columns: 1fr; padding-top: 50px; } .statbar { grid-template-columns: repeat(2, 1fr); } }
        @media (prefers-reduced-motion: reduce) { .emblem i, .ticker div { animation: none !important; } }
        .count { text-align: center; padding: 34px 14px; border: 1px solid #e6394666; border-radius: 22px; background: radial-gradient(ellipse at 50% 0, #4a0d16, #0b0809 70%); }
        .count div { display: flex; justify-content: center; gap: 10px; }
        .count span { flex: 1; max-width: 110px; padding: 14px 4px; border: 1px solid #ff2b3d44; border-radius: 12px; font-size: 10px; letter-spacing: 2px; color: #aaa; }
        .count b { display: block; font: 700 clamp(28px, 7vw, 52px) Oswald, sans-serif; color: white; }
        .arena { padding: 24px 16px; border: 1px solid #3a2024; border-radius: 22px; background: linear-gradient(110deg, #32090f, #0c0a0a 45% 55%, #0a1c32); }
        .fighters { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 20px; }
        .fighters strong { font: 700 clamp(30px, 8vw, 70px) Oswald, sans-serif; color: #ffd24a; text-shadow: 0 0 20px #ff8c00; animation: float 1.6s ease-in-out infinite alternate; }
        .fighter { flex: 1; min-width: 0; max-width: 220px; display: flex; flex-direction: column; align-items: center; gap: 12px; }
        .vs-row { display: grid; grid-template-columns: 60px 1fr 60px; align-items: center; text-align: center; gap: 10px; margin-top: 14px; }
        .vs-row b { font: 700 22px Oswald, sans-serif; color: #888; }
        .vs-row b.win { color: #ffd24a; }
        .vs-row small { letter-spacing: 3px; color: #999; font-size: 10px; }
        .vs-row i { display: block; height: 8px; margin-top: 5px; border-radius: 9px; overflow: hidden; background: #2476d8; }
        .vs-row u { display: block; height: 100%; background: #e63946; transition: width 0.6s; }
        .steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; margin-top: 20px; }
        .steps div { padding: 24px; border-top: 3px solid #e63946; border-radius: 0 0 16px 16px; background: #120d0e; }
        .steps em { font: 700 48px Oswald, sans-serif; color: #e63946; }
        .steps b { display: block; font-size: 20px; }
        .steps p { color: #999; }
        @media (prefers-reduced-motion: reduce) { .fighters strong { animation: none; } }
        .badge-btn { display: inline-flex; flex-shrink: 0; padding: 4px; background: none; border: none; color: white; cursor: pointer; }
        .table-player-name, .player-name { cursor: default; }
        .shade { position: fixed; inset: 0; z-index: 40; background: #000a; animation: fade 0.25s ease; }
        .drawer { position: absolute; top: 0; bottom: 0; right: 0; width: min(330px, 84vw); overflow-y: auto; padding: 20px 20px 40px; background: linear-gradient(160deg, #220b0f, #0a0809 60%); border-left: 2px solid #ff2b3d; box-shadow: -20px 0 50px #000c; animation: slide-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1); }
        @keyframes slide-in { from { transform: translateX(100%); } }
        @keyframes fade { from { opacity: 0; } }
        .drawer-close { display: block; margin-left: auto; background: none; border: 1px solid #3a2024; border-radius: 8px; color: white; font-size: 18px; padding: 8px 13px; cursor: pointer; }
        .drawer-list { display: flex; flex-direction: column; }
        .mpmr .drawer-item { background: none; border: none; border-bottom: 1px solid #2a1a1d; color: white; text-align: left; padding: 16px 6px; font-weight: 800; font-size: 15px; letter-spacing: 1px; cursor: pointer; }
        .mpmr .drawer-item.on, .mpmr .drawer-item:hover { color: #ff3b4a; }
        @media (max-width: 700px) {
          .mod-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; }
          .mod-card, .mod-card.boss { border-radius: 12px; padding: 1.5px; }
          .mod-inner { gap: 5px; padding: 9px 4px; border-radius: 11px; }
          .mod-emblem { min-height: 48px; }
          .mod-emblem svg { width: 44px; height: 44px; }
          .mod-name, .mod-card.boss .mod-name { font-size: 11px; letter-spacing: 0; }
          .mod-tag { font-size: 7px; letter-spacing: 0; gap: 3px; }
          .mod-tag i { display: none; }
          .mod-link { font-size: 8px; padding: 3px 5px; max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
          .mods-page .page-heading { padding: 12px 14px; margin-bottom: 10px; }
          .mods-page .page-title { font-size: 19px; }
          .mods-page .page-description, .mods-page .ghost { display: none; }
          .mods-page.container { padding-top: 12px; padding-bottom: 12px; }
        }
        @media (prefers-reduced-motion: reduce) { .drawer, .shade { animation: none; } }
        .mpmr { overflow-x: clip; }
        .ranking-row, .player-card { cursor: pointer; }
        .request-info { flex: 1 1 240px; min-width: 0; line-height: 1.7; overflow-wrap: break-word; }
        .admin-player-actions { display: flex; flex-wrap: wrap; gap: 8px; }
        @media (max-width: 700px) {
          .container { padding: 30px 16px; }
          .mpmr h2 { overflow-wrap: anywhere; }
          .mpmr nav.navbar { padding: 10px 14px; }
          .sync-pill { display: none; }
          .hero-grid { padding: 36px 18px 28px; gap: 10px; }
          .hero-grid h1 { letter-spacing: 0 !important; }
          .hero-grid .red-button, .hero-grid .ghost-button { width: 100%; margin: 10px 0 0; }
          .emblem { width: 190px; margin-top: 16px; }
          .emblem b { font-size: 38px; }
          .podium { gap: 5px; padding-top: 16px; }
          .medal, .s1 .medal { font-size: 28px; }
          .s1 .orb::after { inset: -14px; }
          .block strong { font-size: 28px; }
          .block small { font-size: 8px; text-align: center; }
          .fighter select { width: 100%; padding: 9px 4px; }
          .fighter .avatar.big { width: 74px; height: 74px; font-size: 30px; }
          .arena { padding: 16px 10px; }
          .vs-row { grid-template-columns: 46px 1fr 46px; gap: 6px; }
          .vs-row b { font-size: 17px; }
          .player-card { gap: 8px; }
          .profile-hero { padding: 18px 14px; }
          .profile-name { font-size: 34px; }
          .stat-card { padding: 14px; }
          .news-card, .tournament-card, .admin-box { padding: 16px; }
          .page-heading { padding: 22px 16px; }
          .page-title { font-size: 28px; }
          .ghost { font-size: 52px; }
          .admin-area .tabs:first-of-type { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .admin-form > * { min-width: 0; }
          .admin-player { flex-direction: column; align-items: stretch; }
          .admin-player > .avatar { align-self: center; }
          .request-info { flex: none; width: 100%; }
          .admin-player-actions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); width: 100%; }
          .memorial { padding: 28px 10px; }
          .wing { width: 27vw; }
          .wings h2 { font-size: 30px; letter-spacing: 2px; }
        }
      `}</style>

      <nav className="navbar">
        <button onClick={() => navigate("home")} className="brand"><span>M</span>PMR</button>
        <div className="navlinks">
          {[["rank", t("RANK", "RANK")], ["news", t("МЭДЭЭ", "NEWS")], ["tournament", t("ТЭМЦЭЭН", "TOURNAMENT")], ["about", t("БИДНИЙ ТУХАЙ", "ABOUT")], ["contact", t("ХОЛБОО БАРИХ", "CONTACT")], ["register", t("БҮРТГҮҮЛЭХ", "REGISTER")], ["mods", "ADMINS & MODS"]].map(([key, label]) => (
            <button key={key} className={page === key ? "on" : ""} onClick={() => navigate(key)}>{label}</button>
          ))}
        </div>
        <div className="nav-right">
          <span className="sync-pill">{syncStatus}</span>
          <button onClick={toggleLang} className="menu-toggle" style={{ fontSize: 13, fontWeight: 900 }} aria-label="Language">{lang === "mn" ? "EN" : "MN"}</button>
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
        <div className="shade" onClick={() => setMenuOpen(false)}>
        <aside className="drawer" onClick={(e) => e.stopPropagation()}>
          <button className="drawer-close" aria-label="Close" onClick={() => setMenuOpen(false)}>✕</button>
          <p className="section-label">{t("ЦЭС", "NAVIGATION")}</p>
          <div className="drawer-list">
            {[[t("НҮҮР", "HOME"), "home"], [t("RANK", "RANK"), "rank"], [t("МЭДЭЭ", "NEWS"), "news"], [t("ТЭМЦЭЭН", "TOURNAMENT"), "tournament"], [t("БИДНИЙ ТУХАЙ", "ABOUT"), "about"], [t("ХОЛБОО БАРИХ", "CONTACT"), "contact"], [t("БҮРТГҮҮЛЭХ", "REGISTER"), "register"], [t("ADMINS AND MODERATORS INFO", "ADMINS AND MODERATORS INFO"), "mods"], [t("АДМИН", "ADMIN PANEL"), "adminLogin"]].map(([name, target]) => (
              <button key={target} className={page === target ? "drawer-item on" : "drawer-item"} onClick={() => navigate(target)}>{name}</button>
            ))}
          </div>
        </aside>
        </div>
      )}

      {page === "home" && (
        <>
          <section className="hero">
            <div className="container hero-grid">
              <div>
              <p className="section-label">MONGOLIAN PUBG MOBILE</p>
              <h1 style={{ fontSize: "clamp(30px,6vw,66px)", lineHeight: 1.08, letterSpacing: -2 }}>
                {t("NEXT STAGE, ONE NATION", "NEXT STAGE, ONE NATION")}<br /><span style={{ color: red }}>NEXT STEP, ONE RANKING</span>
              </h1>
              <p className="page-description">{t("Монголын PUBG Mobile тоглогчдын ур чадвар, амжилт, rank-ийг нэг дор.", "Skills, achievements and rankings of Mongolian PUBG Mobile players in one place.")}</p>
              <button className="red-button" style={{ marginTop: 20 }} onClick={() => navigate("rank")}>{t("RANK ҮЗЭХ →", "EXPLORE RANKINGS →")}</button>
              <button className="ghost-button" onClick={() => navigate("register")}>{t("БҮРТГҮҮЛЭХ", "JOIN NOW")}</button>
              </div>
              <div className="emblem" aria-hidden="true"><i /><i /><i /><b><span>M</span>PMR</b><small>MONGOLIA</small></div>
            </div>
            <div className="ticker" aria-hidden="true">
              <div>
                {[0, 1].map((copy) => rankedPlayers.slice(0, 10).map((p) => (
                  <span key={copy + p.name}><b>#{p.rank}</b> {p.name} · {p.points}</span>
                )))}
              </div>
            </div>
          </section>
          <Countdown label={t("ДАРААГИЙН ТЭМЦЭЭН", "NEXT TOURNAMENT")} tour={tours.filter((x) => x.status !== "FINISHED" && new Date(x.date + "T23:59:59") > new Date()).sort((a, b) => a.date.localeCompare(b.date))[0]} />
          <section className="container">
            <p className="section-label">{t("ШИЛДЭГ ГУРАВ", "TOP THREE")}</p>
            <h2 className="fame">HALL OF FAME</h2>
            <div className="podium">
              {rankedPlayers.filter((p) => !p.banned).slice(0, 3).map((p, i) => (
                <button key={p.name} className={"step s" + (i + 1)} onClick={() => openPlayer(p)}>
                  <span className="beam" />
                  <span className="medal">{["👑", "🥈", "🥉"][i]}</span>
                  <span className="orb">
                    {p.photo ? <img src={p.photo} alt="" className="avatar" /> : <span className="avatar">{p.name[0].toUpperCase()}</span>}
                  </span>
                  <b className={nameClass(p)}>{p.name}</b>
                  <span className="block">
                    <strong>{i + 1}</strong>
                    <b>{Number(p.points).toLocaleString()}</b>
                    <small>{t("ОНОО", "PTS")} · {winRate(p)}% WR</small>
                  </span>
                </button>
              ))}
            </div>
          </section>
          <VsArena list={rankedPlayers.filter((p) => !p.banned)} title={t("ХЭН ИЛҮҮ ХҮЧТЭЙ ВЭ?", "WHO IS STRONGER?")} />
          <section className="container">
            <p className="section-label">{t("LEADERBOARD", "LEADERBOARD")}</p>
            <h2 style={{ fontSize: 32 }}>{t("TOP 10", "TOP 10 PLAYERS")}</h2>
            {RankingTable({ data: rankedPlayers.slice(0, 10) })}
            <button onClick={() => navigate("rank")} style={{ ...buttonStyle, marginTop: 20 }}>{t("БҮХ ТОГЛОГЧ →", "VIEW ALL PLAYERS →")}</button>
          </section>
          <section className="container" style={{ background: "#101010" }}>
            <p className="section-label">{t("СҮҮЛИЙН МЭДЭЭЛЭЛ", "LATEST UPDATES")}</p>
            <h2 style={{ fontSize: 32 }}>{t("МЭДЭЭ", "NEWS")}</h2>
            {newsList(news.slice(0, 2))}
            <button onClick={() => navigate("news")} style={buttonStyle}>{t("БҮХ МЭДЭЭ →", "ALL NEWS →")}</button>
          </section>
        </>
      )}

      {page === "rank" && (
        <section className="container">
          <PageTitle label={t("MPMR RANK", "MPMR RANKING")} title={t("ТОГЛОГЧДЫН RANK", "PLAYER RANKINGS")} text={t("Монголын PUBG Mobile тоглогчдын нэгдсэн rank.", "Unified ranking of Mongolian PUBG Mobile players.")} />
          <input style={inputStyle} placeholder={t("ТОГЛОГЧ ХАЙХ...", "SEARCH PLAYER...")} value={search} onChange={(e) => setSearch(e.target.value)} />
          <div style={{ marginTop: 25 }}>{RankingTable({ data: filteredPlayers })}</div>
          <p style={{ color: "#555", fontSize: 11, marginTop: 25 }}>{t("RANK ОНООГООР АВТОМАТААР БОДОГДОНО", "RANK AUTOMATICALLY CALCULATED BY POINTS")}</p>
        </section>
      )}

      {page === "profile" && selectedPlayer && (
        <section className="container">
          <button onClick={() => navigate("rank")} style={buttonStyle}>{t("← RANK РУУ", "← BACK TO RANKING")}</button>
          <div className="profile-hero" style={{ marginTop: 25 }}>
            <p className="section-label">{t("ТОГЛОГЧИЙН ПРОФАЙЛ", "MPMR PLAYER PROFILE")}</p>
            <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
              {selectedPlayer.photo ? <img src={selectedPlayer.photo} alt={selectedPlayer.name} className="avatar big" /> : <div className="avatar big">{selectedPlayer.name[0].toUpperCase()}</div>}
              <h1 className={"profile-name " + nameClass(selectedPlayer)}>{selectedPlayer.name}</h1>
              <span title={selectedPlayer.gender === "female" ? "ЭМЭГТЭЙ" : "ЭРЭГТЭЙ"} style={{ fontSize: 38, fontWeight: 900, color: selectedPlayer.gender === "female" ? "#ff4fc3" : "#ff2b3d" }}>
                {selectedPlayer.gender === "female" ? "♀" : "♂"}
              </span>
              <LevelBadge points={selectedPlayer.points} rank={selectedPlayer.rank} banned={selectedPlayer.banned} size={52} />
            </div>
            <p style={{ color: muted }}>{selectedPlayer.country} · {selectedPlayer.team}</p>
            {selectedPlayer.banned && <p style={{ color: "#ff3b3b", fontWeight: 900 }}>⛔ {t("ЭНЭ ТОГЛОГЧ БАНДУУЛСАН", "THIS PLAYER IS BANNED")}</p>}
            {selectedPlayer.rank <= 3 && !selectedPlayer.banned && <p style={{ color: "#ffc93c", fontWeight: 900 }}>★ TOP {selectedPlayer.rank} PLAYER</p>}
            <h2 style={{ color: red, fontSize: 38 }}>{Number(selectedPlayer.points).toLocaleString()} PTS</h2>
            <p style={{ color: muted }}>{t("ОДООГИЙН БАЙР #", "CURRENT RANK #")}{selectedPlayer.rank}<Trend player={selectedPlayer} /></p>
            <p style={{ color: muted, fontSize: 12 }}>{t("ЯЛАЛТЫН ХУВЬ ", "WIN RATE ")}{winRate(selectedPlayer)}%</p>
            <div className="bar"><i style={{ width: winRate(selectedPlayer) + "%" }} /></div>
            {selectedPlayer.bio && <p style={{ color: "#ddd", lineHeight: 1.7 }}>{selectedPlayer.bio}</p>}
            {selectedPlayer.gameId && <p style={{ color: muted }}>PUBG ID: {selectedPlayer.gameId} <button className="secondary-button" onClick={() => navigator.clipboard.writeText(selectedPlayer.gameId).then(() => alert("ID ХУУЛАГДЛАА"))}>COPY</button></p>}
            <button className="red-button" style={{ marginTop: 15, marginRight: 10 }} onClick={() => sharePlayer(selectedPlayer.name)}>{t("ХУВААЛЦАХ ↗", "SHARE ↗")}</button>
            {admin && <button className="red-button" style={{ marginTop: 15 }} onClick={() => editPlayer(selectedPlayer)}>EDIT PLAYER PROFILE</button>}
          </div>
          <div className="news-card" style={{ marginTop: 20 }}>
            <p className="section-label">{t("СҮҮЛИЙН ТОГЛОЛТУУД", "RECENT MATCHES")}</p>
            {selectedPlayer.history?.length ? (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {selectedPlayer.history.map((r, i) => (
                  <b key={i} style={{ width: 32, height: 32, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", background: r === "W" ? "#1d7a43" : "#8f1f29" }}>{r}</b>
                ))}
              </div>
            ) : <p style={{ color: muted }}>{t("Тоглолт бүртгэгдээгүй байна.", "No matches recorded.")}</p>}
            <p className="section-label" style={{ marginTop: 24 }}>{t("АМЖИЛТУУД", "ACHIEVEMENTS")}</p>
            <div className="tabs" style={{ marginTop: 0 }}>
              {[
                [selectedPlayer.rank === 1, "👑 МОНГОЛИЙН #1"],
                [selectedPlayer.rank <= 10, "🔥 TOP 10"],
                [Number(selectedPlayer.wins) >= 50, "⚔️ 50+ ЯЛАЛТ"],
                [Number(winRate(selectedPlayer)) >= 60, "🎯 60%+ WIN RATE"],
                [Number(selectedPlayer.tournaments) >= 10, "🏆 10+ ТЭМЦЭЭН"],
              ].filter(([ok]) => ok && !selectedPlayer.banned).map(([, label]) => <span key={label} className="chip">{label}</span>)}
            </div>
            {selectedPlayer.tiktok && <p><a style={{ color: red }} href={"https://www.tiktok.com/@" + encodeURIComponent(selectedPlayer.tiktok.replace("@", ""))} target="_blank" rel="noopener noreferrer">TIKTOK ↗</a></p>}
            {selectedPlayer.rank > 1 && <p style={{ color: muted }}>#{selectedPlayer.rank - 1} {rankedPlayers[selectedPlayer.rank - 2].name}-ийг гүйцэхэд {Number(rankedPlayers[selectedPlayer.rank - 2].points) - Number(selectedPlayer.points)} оноо дутуу</p>}
          </div>
          <div className="profile-stats">
            <StatCard title={t("НИЙТ ЯЛАЛТ", "TOTAL WINS")} value={selectedPlayer.wins} />
            <StatCard title={t("НИЙТ ЯЛАГДАЛ", "TOTAL LOSSES")} value={selectedPlayer.losses} />
            <StatCard title={t("ТОГЛОЛТ", "MATCHES")} value={Number(selectedPlayer.wins) + Number(selectedPlayer.losses)} />
            <StatCard title={t("ЯЛАЛТЫН ХУВЬ", "WIN RATE")} value={winRate(selectedPlayer) + "%"} />
            <StatCard title={t("ТЭМЦЭЭНҮҮД", "TOURNAMENTS")} value={selectedPlayer.tournaments || 0} />
            <StatCard title="W / L RATIO" value={(Number(selectedPlayer.wins) / Math.max(1, Number(selectedPlayer.losses))).toFixed(2)} />
          </div>
        </section>
      )}

      {page === "adminLogin" && (
        <section className="container" style={{ maxWidth: 600 }}>
          <PageTitle label="MPMR MANAGEMENT" title="LOGIN" text="Admin / Moderator" />
          <div className="tabs" style={{ margin: "0 0 14px" }}>
            {[["admin", "👑 ADMIN"], ["mod", "🛡 MODERATOR"]].map(([key, label]) => (
              <button key={key} className={loginAs === key ? "red-button" : "secondary-button"} onClick={() => { setLoginAs(key); setPin(""); setMessage(""); }}>{label}</button>
            ))}
          </div>
          <input style={inputStyle} type="password" placeholder="PASSWORD" value={pin} onChange={(e) => setPin(e.target.value)} />
          {message && <p style={{ color: red, marginTop: 15 }}>{message}</p>}
          <button className="red-button" style={{ width: "100%", marginTop: 15 }} onClick={loginAdmin}>LOGIN →</button>
        </section>
      )}

      {page === "admin" && admin && (
        <section className="container admin-area" data-active={adminTab}>
          <PageTitle label="MPMR MANAGEMENT" title={boss ? "ADMIN PANEL" : "MODERATOR PANEL"} text="Manage players, profiles, rankings and match statistics." />
          <button onClick={() => { setAdmin(false); navigate("home"); }} style={buttonStyle}>LOG OUT</button>
          {message && <p style={{ color: "#65d68a", marginTop: 20 }}>{message}</p>}
          <div className="tabs">
            {[["players", "👤 ТОГЛОГЧ"], ["match", "⚔️ MATCH"], ["news", "📰 МЭДЭЭ"], ["tour", "🏆 ТЭМЦЭЭН"], ["mod", "🛡 ADMIN / MOD"], ["apply", "📥 ХҮСЭЛТ (" + requests.length + ")"]].filter(([key]) => boss || key !== "mod").map(([key, label]) => (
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
                  <input className="admin-input" type={type} disabled={!boss && key === "name" && Boolean(editing)} value={form[key]} inputMode={key === "gameId" ? "numeric" : undefined} onChange={(e) => setForm({ ...form, [key]: key === "gameId" ? e.target.value.replace(/\D/g, "") : e.target.value })} />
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
              {duplicate && (
                <p className="full" style={{ color: "#ff5563", fontWeight: "bold", margin: 0 }}>
                  ⚠️ {duplicate.name} нэртэй тоглогч аль хэдийн бүртгэгдсэн байна!{" "}
                  <button className="secondary-button" onClick={() => editPlayer(duplicate)}>ТҮҮНИЙГ ЗАСАХ</button>
                </p>
              )}
              <button className="red-button full" onClick={savePlayer} disabled={posting || Boolean(duplicate)} style={{ opacity: duplicate ? 0.4 : 1 }}>{editing ? "SAVE PROFILE CHANGES" : "ADD PLAYER +"}</button>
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
            <p style={{ color: muted, fontSize: 12 }}>Win: +35 points | Loss: -33 points</p>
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
                  <h3 style={{ margin: 0 }}><span style={{ color: red }}>#{p.rank}</span> {p.name}{p.banned && " ⛔"}</h3>
                  <p style={{ color: muted, fontSize: 12 }}>{p.points} PTS · W {p.wins} · L {p.losses}</p>
                </div>
                <div className="admin-player-actions">
                  <button className="secondary-button" onClick={() => editPlayer(p)}>EDIT</button>
                  {boss && <button className="secondary-button" style={{ color: red }} onClick={() => deletePlayer(p.name)}>DELETE</button>}
                  {boss && <button className="secondary-button" style={{ color: p.banned ? "#65d68a" : "#ff9d1f" }} onClick={() => toggleBan(p)}>{p.banned ? "UNBAN" : "BAN"}</button>}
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
{boss && <div className="admin-box" data-tab="mod">
            <h2>МОДЕРАТОРЫН НУУЦ ҮГ СОЛИХ</h2>
            <input className="admin-input" type="password" autoComplete="new-password" placeholder="ШИНЭ НУУЦ ҮГ" value={modPass} onChange={(e) => setModPass(e.target.value)} />
            <button className="red-button" style={{ marginTop: 12 }} onClick={changeModPassword}>НУУЦ ҮГ СОЛИХ</button>
          </div>}
          {boss && <div className="admin-box" data-tab="mod">
            <h2>{modId ? "ЗАСАХ" : "АДМИН / МОДЕРАТОР НЭМЭХ"}</h2>
            <div className="admin-form">
              <input className="admin-input" placeholder="НЭР" value={modForm.name} onChange={(e) => setModForm({ ...modForm, name: e.target.value })} />
              <input className="admin-input" placeholder="TIKTOK USERNAME" value={modForm.tiktok} onChange={(e) => setModForm({ ...modForm, tiktok: e.target.value })} />
              <select className="admin-input full" value={modForm.role} onChange={(e) => setModForm({ ...modForm, role: e.target.value })}>
                <option value="moderator">MODERATOR</option>
                <option value="admin">ADMIN</option>
              </select>
              <button className="red-button full" onClick={saveMod}>{modId ? "ХАДГАЛАХ" : "НЭМЭХ +"}</button>
              {modId && <button className="secondary-button full" onClick={() => { setModId(null); setModForm({ name: "", tiktok: "", role: "moderator" }); }}>БОЛИХ</button>}
            </div>
            {mods.map((m) => (
              <div className="admin-player" key={m.id}>
                <span>{m.role === "admin" ? "👑 " : "🛡 "}{m.name}{m.tiktok && " · @" + m.tiktok}</span>
                <div className="admin-player-actions">
                  <button className="secondary-button" onClick={() => { setModId(m.id); setModForm({ name: m.name, tiktok: m.tiktok || "", role: m.role || "moderator" }); }}>EDIT</button>
                  <button className="secondary-button" style={{ color: red }} onClick={() => removeItem(m)}>DELETE</button>
                </div>
              </div>
            ))}
          </div>}
          <div className="admin-box" data-tab="apply">
            <h2>ШИНЭ ТОГЛОГЧИЙН ХҮСЭЛТ</h2>
            {requests.length === 0 && <p style={{ color: muted }}>Хүсэлт алга.</p>}
            {requests.map((r) => (
              <div className="admin-player request" key={r.id}>
                {String(r.data.photo).startsWith("data:image/jpeg;base64,") && <img src={r.data.photo} alt="" className="avatar" />}
                <div className="request-info">
                  <b>{r.data.name}</b> ({r.data.gender === "female" ? "ЭМ" : "ЭР"})<br />
                  TEAM: {r.data.team} · {r.data.country}<br />
                  ID: {r.data.gameId} · TIKTOK: {r.data.tiktok}<br />
                  {r.data.bio && <div>INFO: {r.data.bio}</div>}
                  <span style={{ color: muted }}>{r.data.note}</span>
                </div>
                <button className="red-button" disabled={sending} onClick={() => approveRequest(r)}>ПРОФАЙЛ ҮҮСГЭХ</button>
                <button className="secondary-button" style={{ color: red }} onClick={() => confirm("УСТГАХ УУ?") && removeRequest(r.id)}>ТАТГАЛЗАХ</button>
              </div>
            ))}
          </div>
          {boss && <button data-tab="players" className="secondary-button" style={{ color: red, marginTop: 30 }} onClick={resetData}>RESET DEMO DATA</button>}
        </section>
      )}

      {page === "news" && (
        <section className="container" data-page="news">
          <PageTitle label={t("MPMR МЭДЭЭ", "MPMR NEWS")} title={t("МЭДЭЭ МЭДЭЭЛЭЛ", "NEWS & UPDATES")} text={t("PUBG Mobile-ийн мэдээ болон MPMR системийн шинэчлэлт.", "PUBG Mobile news and MPMR updates.")} />
          {newsList(news)}
        </section>
      )}

      {page === "tournament" && (
        <section className="container" data-page="tournament">
          <PageTitle label={t("ӨРСӨЛДӨӨН", "COMPETITIVE SCENE")} title={t("ТЭМЦЭЭНҮҮД", "TOURNAMENTS")} text={t("Монголын PUBG Mobile тэмцээнүүд.", "Mongolian PUBG Mobile tournaments.")} />
          {tours.length === 0 && <p style={{ color: muted }}>{t("Одоогоор тэмцээн алга.", "No tournaments yet.")}</p>}
          {tours.map((item) => (
            <article className="tournament-card" key={item.id}>
              <p style={{ color: red }}>{item.status}</p>
              <h2>{item.name}</h2>
              <p style={{ color: muted }}>MODE: {item.mode}</p>
              <p style={{ color: muted }}>{t("ОГНОО: ", "DATE: ")}{item.date}</p>
              <p style={{ color: muted }}>{t("ОРОЛЦОГЧ: ", "PARTICIPANTS: ")}{item.players}</p>
            </article>
          ))}
        </section>
      )}

      {page === "about" && (
        <section className="container">
          <PageTitle label={t("ТӨСЛИЙН ТУХАЙ", "ABOUT THE PROJECT")} title={t("MPMR гэж юу вэ?", "What is MPMR?")} text={t("Монголын PUBG Mobile тоглогчдын ур чадвар, тэмцээний амжилт, оноо болон rank-ийг нэг дор харуулах ranking платформ.", "A ranking platform showing the skills, tournament results, points and ranks of Mongolian PUBG Mobile players.")} />
          <div className="memorial">
            {[8, 22, 37, 55, 68, 80, 92].map((x, n) => <i key={x} className="spark" style={{ left: x + "%", animationDelay: n * 0.9 + "s" }} />)}
            <p className="memorial-label">{t("REST IN PEACE", "REST IN PEACE")}</p>
            <div className="wings">
              <Wing />
              <h2>TAMIR</h2>
              <Wing flip />
            </div>
            <p className="memorial-date">{t("2005-2026", "2005-2026")}</p>
            <p className="memorial-text">{t("Тэр бидний хамгийн чухал хүмүүсийн нэг байсан. Тэнгэрийн Хүү Тамир нь MPMR бидний зүрхэнд үүрд хамт байх болно.", "He was one of the most important people to us. His honor stays with MPMR forever.")}</p>
            <div className={lit ? "candle on" : "candle"} aria-hidden="true"><b /></div>
            <button className="memorial-button" onClick={lightCandle} disabled={lit}>{lit ? t("Лаа асааж хүндэтгэл үзүүлсэнд баярлалаа", "Thank you for your RESPECT") : t("Дурсгалын лаа асаах", "Light a candle")}</button>
            {candles > 0 && <p className="memorial-date">🕯 {candles} {t("Лаа асааж хүндэтгэл үзүүлсэн байна", "candles lit")}</p>}
          </div>
          <div className="profile-stats">
            <StatCard title={t("MPMR-д Бүртгэгдсэн ТОГЛОГЧИД", "PLAYERS IN MPMR")} value={players.length} />
            <StatCard title={t("MPMR-аас зохиосон ТЭМЦЭЭН", "MPMR TOURNAMENTS")} value={tours.length} />
          </div>
          <div className="news-card" style={{ marginTop: 20 }}>
            <p className="section-label">{t("ОНООНЫ СИСТЕМ", "POINT SYSTEM")}</p>
            <p style={{ color: muted, lineHeight: 2 }}>{t("Match ялбал +35, ялагдвал -33 оноо. RANK оноогоор автоматаар эрэмбэлэгдэнэ.", "Win a match: +35, lose: -33 points. Ranks are sorted by points automatically.")}</p>
            {[["Level 1–4", "100–499 оноо", 100], ["Level 5–8", "500–899 оноо", 500], ["Level 9–10", "900–1099 оноо", 900], ["MPMR PRO", "1100+ оноо", 1100]].map(([label, range, pts]) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 14 }}>
                <LevelBadge points={pts} size={36} />
                <b>{label}</b>
                <span style={{ color: muted }}>{range}</span>
              </div>
            ))}
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 20 }}>
              <BanIcon size={36} />
              <div>
                <b style={{ color: "#ff3b3b" }}>BAN</b>
                <p style={{ color: muted, margin: "4px 0 0", lineHeight: 1.6 }}>{t("Hack, cheat ашигласан эсвэл ёс зүйгүй үйлдэл гаргасан тохиолдолд бандуулна.", "Players are banned for using hacks or cheats, or for unsportsmanlike conduct.")}</p>
              </div>
            </div>
          </div>
          <div className="news-card">
            <p className="section-label">{t("TOP 3 ХҮРЭЭ", "TOP 3 FRAMES")}</p>
            {[
              [1, "TOP 1 — MONGOLIAN #1", "Rank дээрх rank-ийн 1-р байр энэхүү ICON, Цор ганц байх цолыг олгоно."],
              [2, "TOP 2 — MONGOLIAN #2", "Rank дээрх rank-ийн 2-р байр энэхүү ICON, Цор ганц байх цолыг олгоно."],
              [3, "TOP 3 — MONGOLIAN #3", "Rank дээрх rank-ийн 3-р байр энэхүү ICON, Цор ганц байх цолыг олгоно."],
            ].map(([rank, title, text]) => (
              <div key={rank} style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 24 }}>
                <LevelBadge points={GOLD_POINTS} rank={rank} size={44} />
                <div>
                  <b>{title}</b>
                  <p style={{ color: muted, margin: "6px 0 0", lineHeight: 1.6 }}>{text}</p>
                </div>
              </div>
            ))}
            <p style={{ color: muted, fontSize: 12, marginTop: 20 }}>{t("Байр солигдоход хүрээ нь шинэ эзэндээ автоматаар шилжинэ.", "When ranks change, the frame moves to its new owner.")}</p>
          </div>
          <div className="news-card" style={{ textAlign: "center" }}>
            <p className="section-label">FOUNDERS & DEVELOPERS</p>
            <h2 style={{ letterSpacing: 5 }}>TAMIR <span style={{ color: red }}>×</span> OWARI</h2>
            <button className="red-button" onClick={() => navigate("contact")}>{t("ХОЛБОО БАРИХ →", "CONTACT US →")}</button>
          </div>
        </section>
      )}

      {page === "register" && (
        <section className="container" style={{ maxWidth: 760 }}>
          <PageTitle label="MPMR REGISTRATION" title={t("ШИНЭ ТОГЛОГЧООР БҮРТГҮҮЛЭХ", "REGISTER AS A PLAYER")} />
          <div className="news-card">
            <p className="section-label">{t("ШИНЭ ТОГЛОГЧИЙН БҮРТГЭЛ", "NEW PLAYER REGISTRATION")}</p>
            <p style={{ color: muted, lineHeight: 1.7 }}>💬 {t("Мэдээллээ бөглөж, зургаа хавсаргаад илгээнэ үү. Мэдээлэлийг ADMIN шалгаж APPROVE хийх болно.", "Fill in your details, attach a photo and send. This info will be public on the site.")}</p>
            <div className="admin-form">
              {[["name", "PLAYER NAME"], ["team", t("БАГ", "TEAM")], ["country", "COUNTRY"], ["gameId", "PUBG GAME ID"], ["tiktok", "TIKTOK USERNAME"]].map(([key, label]) => (
                <input key={key} className="admin-input" placeholder={label} maxLength={40} value={apply[key]} inputMode={key === "gameId" ? "numeric" : undefined} onChange={(e) => setApply({ ...apply, [key]: key === "gameId" ? e.target.value.replace(/\D/g, "") : e.target.value })} />
              ))}
              <select className="admin-input" value={apply.gender} onChange={(e) => setApply({ ...apply, gender: e.target.value })}>
                <option value="male">{t("ЭРЭГТЭЙ", "MALE")}</option>
                <option value="female">{t("ЭМЭГТЭЙ", "FEMALE")}</option>
              </select>
              <textarea className="admin-input full" rows={4} maxLength={500} placeholder={t("ӨӨРИЙН PROFILE ДЭЭР БАЙРШУУЛАХ BIO TEXT", "PLAYER PROFILE BIO TEXT")} value={apply.bio} onChange={(e) => setApply({ ...apply, bio: e.target.value })} />
              <textarea className="admin-input full" rows={3} maxLength={500} placeholder={t("Нэмж асуух зүйл (заавал биш)", "Questions or notes (optional)")} value={apply.note} onChange={(e) => setApply({ ...apply, note: e.target.value })} />
              <label className="secondary-button full">📎 {t("PROFILE ЗУРАГ ХАВСАРГАХ", "ATTACH PHOTO")}
                <input type="file" accept="image/*" hidden onChange={(e) => pickPhoto(e.target.files[0])} />
              </label>
              {apply.photo && <img src={apply.photo} alt="" className="avatar" />}
              <button className="red-button full" disabled={sending} onClick={sendApply}>{t("ИЛГЭЭХ", "SEND")} ➤</button>
            </div>
          </div>
        </section>
      )}

      {page === "mods" && (
        <section className="container mods-page">
          <PageTitle label="MPMR TEAM" title="ADMINS AND MODERATORS INFO" text={t("MPMR-ийг хамт хөтөлдөг баг. Дарж TikTok профайл руу нь орно уу.", "The team that runs MPMR. Tap to open their TikTok.")} />
          {mods.length === 0 && <p style={{ color: muted }}>{t("Удахгүй.", "Coming soon.")}</p>}
          <div className="mod-grid">
            {[...mods].sort((a, b) => (b.role === "admin") - (a.role === "admin")).map((m, i) => {
              const Card = m.tiktok ? "a" : "div";
              return (
                <Card key={m.id} className={m.role === "admin" ? "mod-card boss" : "mod-card"} style={{ animationDelay: i * 0.12 + "s" }} {...(m.tiktok && { href: "https://www.tiktok.com/@" + encodeURIComponent(m.tiktok), target: "_blank", rel: "noopener noreferrer" })}>
                  <span className="mod-inner">
                    <span className="mod-emblem">{m.role === "admin" ? <AdminIcon /> : <ModIcon size={92} />}</span>
                    <span className="mod-name">{m.name}</span>
                    <span className="mod-tag"><i />{m.role === "admin" ? "👑 MPMR ADMIN" : "MPMR MODERATOR"}</span>
                    {m.tiktok && <span className="mod-link">♪ @{m.tiktok} ↗</span>}
                  </span>
                </Card>
              );
            })}
          </div>
        </section>
      )}

      {page === "contact" && (
        <section className="container">
          <PageTitle label={t("MPMR ХОЛБОО", "MPMR CONTACT")} title={t("ХОЛБОО БАРИХ", "CONTACT")} text={t("Санал хүсэлт, тэмцээн, хамтран ажиллах талаар бидэнд бичээрэй.", "Write to us about feedback, tournaments or cooperation.")} />
          <div className="contact-grid">
            {CONTACTS.filter((c) => c.url).map((c) => (
              <a key={c.label} className="contact-card" href={c.url} target="_blank" rel="noopener noreferrer">
                <span className="contact-icon">{c.label === "INSTAGRAM" ? "📸" : c.label === "TIKTOK" ? "🎵" : "✉️"}</span>
                <span style={{ flex: 1 }}>
                  <b style={{ display: "block", letterSpacing: 2 }}>{c.label}</b>
                  <span style={{ color: muted, fontSize: 13 }}>@{c.url.split("/").filter(Boolean).pop().replace("@", "")}</span>
                </span>
                <span style={{ color: red, fontSize: 22 }}>↗</span>
              </a>
            ))}
          </div>
          <p className="section-label">{t("ЮУНЫ ТАЛААР БИЧИХ ВЭ?", "WHAT CAN YOU WRITE ABOUT?")}</p>
          <div className="contact-grid">
            {[["🏆", t("Тэмцээн", "Tournaments"), t("Тэмцээнд оролцох, бүртгүүлэх бол INSTAGRAM холбоос дээр дарж Chat бичээрэй", "Join and register")], ["👤", t("Профайл", "Profile"), t("Нэрээ нэмүүлэх, мэдээллээ засуулах бол TIKTOK холбоос дээр дарж Chat бичээрэй", "Add or fix your info")], ["🤝", t("Хамтын ажиллагаа", "Partnership"), t("Ивээн тэтгэх, хамтарч тэмцээн зохиох бол TIKTOK, INSTAGRAM холбоос дээр дарж Chat бичээрэй", "Sponsor or co-host events")]].map(([icon, title, text]) => (
              <div key={title} className="news-card" style={{ marginBottom: 0 }}>
                <span style={{ fontSize: 30 }}>{icon}</span>
                <h3>{title}</h3>
                <p style={{ color: muted, lineHeight: 1.7 }}>{text}</p>
              </div>
            ))}
          </div>
          <div className="news-card" style={{ textAlign: "center" }}>
            <p className="section-label">FOUNDERS & DEVELOPERS</p>
            <h2 style={{ letterSpacing: 5 }}>TAMIR <span style={{ color: red }}>×</span> OWARI</h2>
          </div>
        </section>
      )}

      <footer className="foot">
        <b className="foot-brand"><span>M</span>PMR</b>
        <p>NEXT STAGE, ONE NATION · NEXT STEP, ONE RANKING</p>
        <div>
          {[["rank", t("RANK", "RANK")], ["news", t("МЭДЭЭ", "NEWS")], ["tournament", t("ТЭМЦЭЭН", "TOURNAMENT")], ["contact", t("ХОЛБОО БАРИХ", "CONTACT")]].map(([key, label]) => (
            <button key={key} onClick={() => navigate(key)}>{label}</button>
          ))}
          {CONTACTS.filter((c) => c.url).map((c) => <a key={c.label} href={c.url} target="_blank" rel="noopener noreferrer">{c.label} ↗</a>)}
        </div>
        <small>© 2026 MPMR — MONGOLIAN PUBG MOBILE RANKING</small>
      </footer>
    </main>
  );
}
