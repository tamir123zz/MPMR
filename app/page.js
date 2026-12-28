"use client";

import { useEffect, useState } from "react";

// [Англи, Монгол] хосууд. Шинэ бичвэр нэмбэл энд орчуулгыг нь нэмнэ.
const WORDS = [
  ["HOME", "НҮҮР"], ["RANK", "ЧАНСАА"], ["NEWS", "МЭДЭЭ"], ["TOURNAMENT", "ТЭМЦЭЭН"],
  ["ABOUT", "ТУХАЙ"], ["CONTACT", "ХОЛБОО БАРИХ"], ["ADMIN PANEL", "АДМИН ХЭСЭГ"], ["NAVIGATION", "ЦЭС"],
  ["MONGOLIAN PUBG MOBILE", "МОНГОЛЫН PUBG MOBILE"],
  ["Mongolian PUBG Mobile players' skills, achievements and rankings in one place.", "Монголын PUBG Mobile тоглогчдын ур чадвар, амжилт, чансааг нэг дор."],
  ["EXPLORE RANKINGS →", "ЧАНСАА ҮЗЭХ →"], ["LEADERBOARD", "ТЭРГҮҮЛЭГЧИД"], ["TOP 10 PLAYERS", "ШИЛДЭГ 10 ТОГЛОГЧ"],
  ["VIEW ALL PLAYERS →", "БҮХ ТОГЛОГЧИЙГ ҮЗЭХ →"], ["LATEST UPDATES", "СҮҮЛИЙН ҮЕИЙН"], ["ALL NEWS →", "БҮХ МЭДЭЭ →"],
  ["No news yet.", "Одоогоор мэдээ алга."],
  ["MPMR RANKING", "MPMR ЧАНСАА"], ["PLAYER RANKINGS", "ТОГЛОГЧДЫН ЧАНСАА"],
  ["Combined ranking of Mongolian PUBG Mobile players.", "Монголын PUBG Mobile тоглогчдын нэгдсэн чансаа."],
  ["SEARCH PLAYER...", "ТОГЛОГЧ ХАЙХ..."], ["RANK AUTOMATICALLY CALCULATED BY POINTS", "ЧАНСААГ ОНООГООР АВТОМАТААР ТООЦНО"],
  ["PLAYER", "ТОГЛОГЧ"], ["LEVEL", "ТҮВШИН"], ["TEAM", "БАГ"], ["POINTS", "ОНОО"],
  ["← BACK TO RANKING", "← ЧАНСАА РУУ БУЦАХ"], ["MPMR PLAYER PROFILE", "MPMR ТОГЛОГЧИЙН ПРОФАЙЛ"],
  ["CURRENT RANK #", "ОДООГИЙН БАЙР #"], ["WIN RATE", "ЯЛАЛТЫН ХУВЬ"], ["SHARE ↗", "ХУВААЛЦАХ ↗"], ["COPY", "ХУУЛАХ"],
  ["RECENT MATCHES", "СҮҮЛИЙН ТОГЛОЛТУУД"], ["No matches recorded.", "Тоглолт бүртгэгдээгүй байна."], ["ACHIEVEMENTS", "АМЖИЛТУУД"],
  ["👑 MONGOLIA'S #1", "👑 МОНГОЛИЙН #1"], ["⚔️ 50+ WINS", "⚔️ 50+ ЯЛАЛТ"], ["🏆 10+ TOURNAMENTS", "🏆 10+ ТЭМЦЭЭН"],
  ["to catch up:", "-ийг гүйцэхэд"], ["points needed", "оноо дутуу"],
  ["TOTAL WINS", "НИЙТ ЯЛАЛТ"], ["TOTAL LOSSES", "НИЙТ ЯЛАГДАЛ"], ["MATCHES", "ТОГЛОЛТ"], ["TOURNAMENTS", "ТЭМЦЭЭНҮҮД"], ["W / L RATIO", "ЯЛАЛТ / ЯЛАГДАЛ"],
  ["MPMR NEWS", "MPMR МЭДЭЭ"], ["NEWS & UPDATES", "МЭДЭЭ, ШИНЭЧЛЭЛ"],
  ["PUBG Mobile news and MPMR system updates.", "PUBG Mobile-ийн мэдээ болон MPMR системийн шинэчлэлт."],
  ["COMPETITIVE SCENE", "ӨРСӨЛДӨӨН"], ["Mongolian PUBG Mobile tournaments.", "Монголын PUBG Mobile тэмцээнүүд."],
  ["No tournaments yet.", "Одоогоор тэмцээн алга."], ["DATE:", "ОГНОО:"], ["PARTICIPANTS:", "ОРОЛЦОГЧИД:"],
  ["ABOUT THE PROJECT", "ТӨСЛИЙН ТУХАЙ"], ["What is MPMR?", "MPMR гэж юу вэ?"],
  ["A ranking platform showing Mongolian PUBG Mobile players' skills, tournament results, points and ranks in one place.", "Монголын PUBG Mobile тоглогчдын ур чадвар, тэмцээний амжилт, оноо болон чансааг нэг дор харуулах ranking платформ."],
  ["PLAYERS REGISTERED ON MPMR", "MPMR-д Бүртгэгдсэн ТОГЛОГЧИД"], ["TOURNAMENTS HOSTED BY MPMR", "MPMR-аас зохиосон ТЭМЦЭЭН"],
  ["POINT SYSTEM", "ОНООНЫ СИСТЕМ"],
  ["Win a match: +35, lose: -33 points. Ranks are sorted by points automatically.", "Match ялбал +35, ялагдвал -33 оноо. Чансаа оноогоор автоматаар эрэмбэлэгдэнэ."],
  ["100–499 points", "100–499 оноо"], ["500–899 points", "500–899 оноо"], ["900–1099 points", "900–1099 оноо"], ["1100+ points", "1100+ оноо"],
  ["TOP 3 FRAMES", "TOP 3 ХҮРЭЭ"],
  ["The #1 rank earns this icon, a one-of-a-kind title.", "Rank дээрх чансааны 1-р байр энэхүү ICON, Цор ганц байх цолыг олгоно."],
  ["The #2 rank earns this icon, a one-of-a-kind title.", "Rank дээрх чансааны 2-р байр энэхүү ICON, Цор ганц байх цолыг олгоно."],
  ["The #3 rank earns this icon, a one-of-a-kind title.", "Rank дээрх чансааны 3-р байр энэхүү ICON, Цор ганц байх цолыг олгоно."],
  ["When ranks change, the frame moves to the new holder automatically.", "Байр солигдоход хүрээ нь шинэ эзэндээ автоматаар шилжинэ."],
  ["FOUNDERS & DEVELOPERS", "ҮҮСГЭН БАЙГУУЛАГЧ, ХӨГЖҮҮЛЭГЧ"], ["CONTACT US →", "ХОЛБОО БАРИХ →"], ["MPMR CONTACT", "MPMR ХОЛБОО"],
  ["Write to us with feedback, tournament or partnership questions.", "Санал хүсэлт, тэмцээн, хамтран ажиллах талаар бидэнд бичээрэй."],
  ["WHAT CAN YOU WRITE ABOUT?", "ЮУНЫ ТАЛААР БИЧИХ ВЭ?"], ["Tournament", "Тэмцээн"], ["Joining and registering", "Тэмцээнд оролцох, бүртгүүлэх"],
  ["Profile", "Профайл"], ["Add your name or fix your info", "Нэрээ нэмүүлэх, мэдээллээ засуулах"],
  ["Partnership", "Хамтын ажиллагаа"], ["Sponsoring or co-hosting tournaments", "Ивээн тэтгэх, хамтарч тэмцээн зохиох"],
  ["ADMIN LOGIN", "АДМИН НЭВТРЭХ"], ["LOGIN →", "НЭВТРЭХ →"], ["LOG OUT", "ГАРАХ"],
  ["MORE QUESTIONS", "НЭМЭЛТ АСУУХ ЗҮЙЛС"],
  ["How do I add my name to the ranking?", "Чансаанд нэрээ яаж нэмүүлэх вэ?"],
  ["Send us your in-game name and PUBG ID on Instagram or TikTok.", "Instagram эсвэл TikTok-оор тоглоомын нэр, PUBG ID-гаа илгээгээрэй."],
  ["How are points calculated?", "Оноо яаж бодогддог вэ?"],
  ["A win gives +35 points, a loss takes 33.", "Ялбал +35 оноо, ялагдвал -33 оноо."],
  ["My info is wrong. What should I do?", "Мэдээлэл маань буруу байвал яах вэ?"],
  ["Message us and we will correct it.", "Бидэнд бичвэл засаж өгнө."],
];

const MAPS = { en: new Map(), mn: new Map() };
WORDS.forEach(([en, mn]) => {
  MAPS.en.set(mn, en);
  MAPS.mn.set(en, mn);
});

function translate(root, lang) {
  const swap = (value) => {
    const key = value.trim();
    const next = MAPS[lang].get(key);
    return next ? value.replace(key, next) : value;
  };
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const next = swap(node.nodeValue);
    if (next !== node.nodeValue) node.nodeValue = next;
  }
  root.querySelectorAll("[placeholder]").forEach((el) => {
    const next = swap(el.placeholder);
    if (next !== el.placeholder) el.placeholder = next;
  });
}

export function LangSwitch() {
  const [lang, setLang] = useState("mn");

  useEffect(() => {
    try {
      if (localStorage.getItem("mpmr-lang") === "en") setLang("en");
    } catch {}
  }, []);

  useEffect(() => {
    const root = document.querySelector(".mpmr");
    if (!root) return;
    document.documentElement.lang = lang;
    const run = () => translate(root, lang);
    run();
    const observer = new MutationObserver(run);
    observer.observe(root, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [lang]);

  function toggle() {
    const next = lang === "mn" ? "en" : "mn";
    setLang(next);
    try {
      localStorage.setItem("mpmr-lang", next);
    } catch {}
  }

  return (
    <button onClick={toggle} aria-label="Хэл солих / Switch language" style={{ background: "#151515", border: "1px solid #292929", color: "white", fontWeight: "bold", fontSize: 13, padding: "13px 12px", borderRadius: 7, cursor: "pointer" }}>
      {lang === "mn" ? "EN" : "MN"}
    </button>
  );
}

export function Faq() {
  const list = [
    ["Чансаанд нэрээ яаж нэмүүлэх вэ?", "Instagram эсвэл TikTok-оор тоглоомын нэр, PUBG ID-гаа илгээгээрэй."],
    ["Оноо яаж бодогддог вэ?", "Ялбал +35 оноо, ялагдвал -33 оноо."],
    ["Мэдээлэл маань буруу байвал яах вэ?", "Бидэнд бичвэл засаж өгнө."],
  ];
  return (
    <div className="news-card">
      <h3>НЭМЭЛТ АСУУХ ЗҮЙЛС</h3>
      {list.map(([q, a]) => (
        <details key={q} style={{ borderTop: "1px solid #292929", padding: "14px 0" }}>
          <summary style={{ cursor: "pointer" }}>{q}</summary>
          <p style={{ color: "#969696", lineHeight: 1.7 }}>{a}</p>
        </details>
      ))}
    </div>
  );
}
