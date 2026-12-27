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
const ADMIN_EMAIL = "tanii@email.com";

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
    title: "TOP PLAYERS",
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
  const [syncStatus, setSyncStatus] = useState("CONNECTING");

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

  async function persistPlayers(nextPlayers) {
    if (!supabase) {
      setMessage("Supabase холболт хийгдээгүй байна.");
      return false;
    }

    setSyncStatus("SAVING...");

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
