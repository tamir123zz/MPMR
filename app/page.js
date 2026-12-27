"use client";
import { useState, useEffect, useCallback } from "react";
import { createClient } from "@supabase/supabase-js";

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const db = URL && KEY ? createClient(URL, KEY) : null;
const ADMIN_PIN = "MPMR2027asd";

const DEFAULT_PLAYERS = [
 {name:"OWARI",points:9850,wins:156,losses:32,team:"OWARI",country:"MONGOLIA",tournaments:24,gameId:"",bio:"MPMR TOP PLAYER"},
 {name:"TAMIR",points:8720,wins:134,losses:45,team:"MPMR",country:"MONGOLIA",tournaments:21,gameId:"",bio:"MPMR FOUNDER"},
 {name:"KEZO",points:7940,wins:118,losses:51,team:"MONGOLIA",country:"MONGOLIA",tournaments:19,gameId:"",bio:""},
 {name:"POHUI",points:7250,wins:105,losses:48,team:"MONGOLIA",country:"MONGOLIA",tournaments:17,gameId:"",bio:""},
 {name:"VEXA2K",points:6810,wins:98,losses:55,team:"MONGOLIA",country:"MONGOLIA",tournaments:16,gameId:"",bio:""},
 {name:"isEIIEVEN",points:6240,wins:89,losses:62,team:"MONGOLIA",country:"MONGOLIA",tournaments:15,gameId:"",bio:""},
 {name:"MIKOZZ",points:5790,wins:82,losses:58,team:"MONGOLIA",country:"MONGOLIA",tournaments:14,gameId:"",bio:""},
 {name:"EMI",points:5180,wins:73,losses:65,team:"MONGOLIA",country:"MONGOLIA",tournaments:13,gameId:"",bio:""},
 {name:"OP",points:4620,wins:64,losses:71,team:"MONGOLIA",country:"MONGOLIA",tournaments:12,gameId:"",bio:""},
 {name:"MGLKILLER",points:4150,wins:59,losses:76,team:"MONGOLIA",country:"MONGOLIA",tournaments:11,gameId:"",bio:""}
];

const NEWS=[
 {title:"MPMR RANKING SYSTEM",date:"2026.12.28",text:"Монголын PUBG Mobile тоглогчдын чансааны нэгдсэн систем."},
 {title:"COMPETITIVE SCENE",date:"2026.12.28",text:"Монголын PUBG Mobile тэмцээнүүд болон тоглогчдын амжилтыг нэг дор харуулна."},
 {title:"TOP PLAYERS",date:"2026.12.28",text:"MPMR-ийн тоглогчдын жагсаалт болон профайл."}
];

const TOURNAMENTS=[
 {name:"MPMR TDM OPEN",date:"2027.01.15",players:32,status:"UPCOMING",mode:"TOURNAMENT TDM"},
 {name:"MPMR AMATEUR CUP",date:"2027.01.20",players:16,status:"UPCOMING",mode:"AMATEUR TDM"}
];

const ADMINS=[
 {name:"TAMIR",role:"FOUNDER / DEVELOPER"},
 {name:"OWARI",role:"FOUNDER / DEVELOPER"}
];

const EMPTY={
 name:"",team:"MONGOLIA",country:"MONGOLIA",
 points:1000,wins:0,losses:0,tournaments:0,gameId:"",bio:""
};

export default function Home(){
 const [page,setPage]=useState("home");
 const [menuOpen,setMenuOpen]=useState(false);
 const [selectedName,setSelectedName]=useState(null);
 const [players,setPlayers]=useState(DEFAULT_PLAYERS);
 const [loaded,setLoaded]=useState(false);
 const [sync,setSync]=useState("CONNECTING");
 const [admin,setAdmin]=useState(false);
 const [pin,setPin]=useState("");
 const [search,setSearch]=useState("");
 const [editing,setEditing]=useState(null);
 const [message,setMessage]=useState("");
 const [busy,setBusy]=useState(false);
 const [form,setForm]=useState(EMPTY);
 const [matchPlayer,setMatchPlayer]=useState("");
 const [matchResult,setMatchResult]=useState("win");

 const red="#e63946";
 const muted="#969696";
 const border="1px solid #292929";
 const input={width:"100%",padding:14,background:"#090909",border:"1px solid #333",color:"white",fontSize:14,boxSizing:"border-box",borderRadius:7};
 const button={background:"#151515",border,color:"white",padding:"13px 18px",cursor:"pointer",fontSize:13,borderRadius:7};

 const loadPlayers=useCallback(async()=>{
  if(!db){setSync("SUPABASE NOT CONFIGURED");setLoaded(true);return;}
  try{
   const {data,error}=await db.from("mpmr_players").select("name,data").order("name");
   if(error)throw error;
   if(data?.length){
    setPlayers(data.map(r=>({...r.data,name:r.name})));
   }else{
    const seed=DEFAULT_PLAYERS.map(p=>({name:p.name,data:p,updated_at:new Date().toISOString()}));
    const {error:e}=await db.from("mpmr_players").upsert(seed,{onConflict:"name"});
    if(e)throw e;
    setPlayers(DEFAULT_PLAYERS);
   }
   setSync("LIVE DATABASE");
  }catch(e){
   console.error(e);
   setSync("DATABASE ERROR");
   setMessage("Database холболтын алдаа. Supabase table болон policy шалгана уу.");
  }finally{
   setLoaded(true);
  }
 },[]);

 useEffect(()=>{
  loadPlayers();
  if(!db)return;
  const ch=db.channel("mpmr-live").on("postgres_changes",{event:"*",schema:"public",table:"mpmr_players"},loadPlayers).subscribe();
  const timer=setInterval(loadPlayers,15000);
  return()=>{clearInterval(timer);db.removeChannel(ch);};
 },[loadPlayers]);

 async function saveAll(next){
  if(!db){setMessage("Supabase холболт хийгдээгүй байна.");setSync("NOT CONFIGURED");return false;}
  setBusy(true);setSync("SAVING...");
  try{
   const rows=next.map(p=>({name:p.name,data:p,updated_at:new Date().toISOString()}));
   const {error}=await db.from("mpmr_players").upsert(rows,{onConflict:"name"});
   if(error)throw error;
   setPlayers(next);setSync("LIVE DATABASE");
   setMessage("DATABASE SAVED — ALL VISITORS SYNCED");
   return true;
  }catch(e){
   setSync("SAVE ERROR");setMessage("Database save error: "+e.message);return false;
  }finally{setBusy(false);}
 }

 const ranked=[...players].sort((a,b)=>Number(b.points||0)-Number(a.points||0)).map((p,i)=>({...p,rank:i+1}));
 const filtered=ranked.filter(p=>p.name.toLowerCase().includes(search.toLowerCase()));
 const selected=ranked.find(p=>p.name===selectedName);

 function nav(p){setPage(p);setMenuOpen(false);window.scrollTo({top:0,behavior:"smooth"});}
 function openPlayer(p){setSelectedName(p.name);nav("profile");}
 function login(){if(pin===ADMIN_PIN){setAdmin(true);setPage("admin");setPin("");setMessage("");}else setMessage("WRONG ADMIN PASSWORD");}

 async function savePlayer(){
  if(!form.name.trim())return alert("PLAYER NAME REQUIRED");
  const name=form.name.trim();
  if(players.some(p=>p.name.toLowerCase()===name.toLowerCase()&&p.name!==editing))return alert("PLAYER ALREADY EXISTS");
  const p={
   ...form,name,
   team:form.team.trim()||"MONGOLIA",
   country:form.country.trim()||"MONGOLIA",
   points:Math.max(0,Number(form.points)||0),
   wins:Math.max(0,Number(form.wins)||0),
   losses:Math.max(0,Number(form.losses)||0),
   tournaments:Math.max(0,Number(form.tournaments)||0),
   gameId:form.gameId.trim(),bio:form.bio.trim()
  };
  if(!db)return setMessage("Supabase холболтгүй тул хадгалж чадсангүй.");
  setBusy(true);setSync("SAVING...");
  try{
   const {error}=await db.from("mpmr_players").upsert({name:p.name,data:p,updated_at:new Date().toISOString()},{onConflict:"name"});
   if(error)throw error;
   if(editing&&editing!==name){
    const {error:e}=await db.from("mpmr_players").delete().eq("name",editing);
    if(e)throw e;
   }
   const next=editing?players.map(x=>x.name===editing?p:x):[...players,p];
   setPlayers(next);
   if(selectedName===editing)setSelectedName(name);
   setEditing(null);setForm(EMPTY);setSync("LIVE DATABASE");
   setMessage(editing?"PLAYER PROFILE UPDATED — ALL VISITORS SYNCED":"PLAYER ADDED SUCCESSFULLY");
   loadPlayers();
  }catch(e){setSync("SAVE ERROR");setMessage("Хадгалалт амжилтгүй: "+e.message);}
  finally{setBusy(false);}
 }

 function editPlayer(p){
  setEditing(p.name);setForm({...EMPTY,...p});setPage("admin");
  window.scrollTo({top:0,behavior:"smooth"});
 }

 async function deletePlayer(name){
  if(!confirm("DELETE PLAYER "+name+"?"))return;
  if(!db)return setMessage("Supabase холболтгүй байна.");
  setBusy(true);setSync("SAVING...");
  try{
   const {error}=await db.from("mpmr_players").delete().eq("name",name);
   if(error)throw error;
   setPlayers(prev=>prev.filter(p=>p.name!==name));
   if(selectedName===name){setSelectedName(null);setPage("rank");}
   setSync("LIVE DATABASE");setMessage("PLAYER DELETED — ALL VISITORS SYNCED");
  }catch(e){setSync("SAVE ERROR");setMessage("DELETE ERROR: "+e.message);}
  finally{setBusy(false);}
 }

 async function recordMatch(){
  if(!matchPlayer)return alert("SELECT PLAYER");
  const next=players.map(p=>p.name===matchPlayer?{
   ...p,
   wins:Number(p.wins||0)+(matchResult==="win"?1:0),
   losses:Number(p.losses||0)+(matchResult==="loss"?1:0),
   points:Math.max(0,Number(p.points||0)+(matchResult==="win"?25:-10))
  }:p);
  if(await saveAll(next))setMatchPlayer("");
 }

 async function resetData(){
  if(!confirm("RESET ALL PLAYER DATA?"))return;
  if(!db)return setMessage("Supabase холболтгүй байна.");
  setBusy(true);setSync("SAVING...");
  try{
   const {error}=await db.from("mpmr_players").delete().neq("name","__never__");
   if(error)throw error;
   const rows=DEFAULT_PLAYERS.map(p=>({name:p.name,data:p,updated_at:new Date().toISOString()}));
   const {error:e}=await db.from("mpmr_players").upsert(rows,{onConflict:"name"});
   if(e)throw e;
   setPlayers(DEFAULT_PLAYERS);setSync("LIVE DATABASE");
   setMessage("DEMO DATA RESET — DATABASE SYNCED");
  }catch(e){setSync("SAVE ERROR");setMessage("RESET ERROR: "+e.message);}
  finally{setBusy(false);}
 }

 function PlayerCard({p}){
  const n=Number(p.wins||0)+Number(p.losses||0);
  const wr=n?((Number(p.wins||0)/n)*100).toFixed(1):"0.0";
  return <article className="player-card">
   <b className="player-rank">#{p.rank}</b>
   <div className="player-info">
    <button className="player-name" onClick={()=>openPlayer(p)}>{p.name} <span>↗</span></button>
    <p className="player-team">{p.team}</p>
    <div className="player-mini-stats"><span>W {p.wins}</span><span>L {p.losses}</span><span>{wr}% WR</span></div>
   </div>
   <div className="player-points"><strong>{Number(p.points||0).toLocaleString()}</strong><span>POINTS</span></div>
  </article>;
 }

 function RankingTable({data}){
  return <>
   <div className="desktop-table">
    <div style={{overflowX:"auto"}}>
     <table style={{width:"100%",minWidth:470,borderCollapse:"collapse"}}>
      <thead><tr style={{color:muted,textAlign:"left"}}><th style={{padding:18}}>RANK</th><th>PLAYER</th><th>TEAM</th><th>POINTS</th></tr></thead>
      <tbody>{data.map(p=><tr key={p.name} className="ranking-row">
       <td style={{padding:20,color:red,fontWeight:"bold"}}>#{p.rank}</td>
       <td style={{padding:12}}><button className="table-player-name" onClick={()=>openPlayer(p)}>{p.name} →</button></td>
       <td style={{color:muted}}>{p.team}</td><td style={{fontWeight:"bold"}}>{Number(p.points||0).toLocaleString()}</td>
      </tr>)}</tbody>
     </table>
    </div>
   </div>
   <div className="mobile-ranking">{data.map(p=><PlayerCard key={p.name} p={p}/>)}</div>
  </>;
 }

 function Stat({title,value}){return <div className="stat-card"><p>{title}</p><h2>{value}</h2></div>;}
 function Title({label,title,text}){return <div className="page-heading"><p className="section-label">{label}</p><h1>{title}</h1><p className="page-description">{text}</p></div>;}

 return <main style={{background:"#080808",color:"white",minHeight:"100vh",fontFamily:"Arial,sans-serif"}}>
 <style>{`
 *{box-sizing:border-box}
 body{margin:0;background:#080808}
 button,input,textarea,select{font-family:inherit}
 .container{max-width:1200px;margin:auto;padding:55px 6%}
 .navbar{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;padding:15px 6%;background:#090909;border-bottom:1px solid #292929;z-index:20}
 .brand{background:none;border:0;color:white;font-size:25px;font-weight:bold;letter-spacing:3px;cursor:pointer}
 .brand span{color:#e63946}
 .nav-right{display:flex;align-items:center;gap:12px}
 .sync-pill{font-size:10px;color:#777}
 .menu-toggle{background:#151515;border:1px solid #292929;color:white;font-size:22px;padding:9px 14px;border-radius:7px;cursor:pointer}
 .section-label{font-size:11px;letter-spacing:3px;color:#e63946}
 h1,h2,h3{letter-spacing:1px}
 .page-description{color:#999;line-height:1.8;max-width:650px}
 .red-button{background:#e63946;color:white;border:0;padding:15px 22px;font-weight:bold;cursor:pointer;border-radius:5px}
 .secondary-button{background:#151515;border:1px solid #292929;color:white;padding:10px 14px;cursor:pointer;border-radius:5px}
 .menu-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
 .menu-button{background:#111;border:1px solid #292929;color:white;padding:18px;text-align:left;cursor:pointer}
 .player-card{display:flex;align-items:center;gap:14px;background:#111;border:1px solid #292929;padding:18px;margin-bottom:10px}
 .player-rank{color:#e63946;font-size:18px}
 .player-info{flex:1}
 .player-name,.table-player-name{background:none;border:0;color:white;font-weight:bold;font-size:15px;cursor:pointer}
 .player-name span{color:#e63946}
 .player-team,.player-mini-stats{color:#777;font-size:12px}
 .player-mini-stats{display:flex;gap:12px}
 .player-points{display:flex;flex-direction:column;text-align:right}
 .player-points strong{font-size:20px}
 .player-points span{font-size:10px;color:#777}
 .ranking-row{border-bottom:1px solid #292929}
 .mobile-ranking{display:none}
 .profile-hero,.admin-box,.news-card,.tournament-card,.stat-card{background:#111;border:1px solid #292929;padding:25px;margin-bottom:15px}
 .profile-name{font-size:clamp(35px,7vw,65px)}
 .profile-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:25px}
 .stat-card p{color:#777;font-size:12px}
 .admin-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}
 .admin-form .full{grid-column:1/-1}
 .admin-label{display:block;color:#777;font-size:11px;margin-bottom:8px}
 .admin-input{width:100%;padding:13px;background:#090909;border:1px solid #333;color:white;border-radius:5px}
 .admin-player{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;border-bottom:1px solid #292929;padding:15px 0}
 .admin-player-actions{display:flex;gap:8px}
 @media(min-width:800px){.profile-stats{grid-template-columns:repeat(3,minmax(0,1fr))}}
 @media(max-width:700px){.container{padding:38px 5%}.desktop-table{display:none}.mobile-ranking{display:block}.menu-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.admin-form{grid-template-columns:1fr}.admin-form .full{grid-column:auto}.profile-hero{padding:22px}.admin-player-actions{width:100%}.admin-player-actions button{flex:1}}
 `}</style>

 <nav className="navbar">
  <button onClick={()=>nav("home")} className="brand"><span>M</span>PMR</button>
  <div className="nav-right">
   <span className="sync-pill">{sync}</span>
   <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?"✕":"☰"}</button>
  </div>
 </nav>

 {menuOpen&&<section className="container">
  <p className="section-label">NAVIGATION</p>
  <div className="menu-grid">{[["HOME","home"],["RANK","rank"],["NEWS","news"],["TOURNAMENT","tournament"],["ADMINS","admins"],["ABOUT","about"],["ADMIN PANEL","adminLogin"]].map(([n,t])=><button className="menu-button" key={t} onClick={()=>nav(t)}>{n} →</button>)}</div>
 </section>}

 {page==="home"&&<>
  <section style={{background:"radial-gradient(ellipse at 80% 20%,#40151b,#151515 40%,#080808 80%)"}}>
   <div className="container" style={{paddingTop:80,paddingBottom:80}}>
    <p className="section-label">MONGOLIAN PUBG MOBILE</p>
    <h1 style={{fontSize:"clamp(38px,8vw,78px)",lineHeight:1.08}}>THE OFFICIAL<br/><span style={{color:red}}>RANKING SYSTEM</span></h1>
    <p className="page-description">Монголын PUBG Mobile тоглогчдын ур чадвар, амжилт, чансааг нэг дор.</p>
    <button className="red-button" onClick={()=>nav("rank")}>EXPLORE RANKINGS →</button>
   </div>
  </section>
  <section className="container">
   <p className="section-label">MONGOLIA LEADERBOARD</p><h2>TOP 10 PLAYERS</h2>
   <RankingTable data={ranked.slice(0,10)}/>
   <button style={{...button,marginTop:20}} onClick={()=>nav("rank")}>VIEW ALL PLAYERS →</button>
  </section>
  <section className="container" style={{background:"#101010"}}>
   <p className="section-label">LATEST UPDATES</p><h2>NEWS</h2>
   {NEWS.slice(0,2).map(x=><article className="news-card" key={x.title}><p style={{color:red}}>{x.date}</p><h3>{x.title}</h3><p style={{color:muted}}>{x.text}</p></article>)}
   <button style={button} onClick={()=>nav("news")}>ALL NEWS →</button>
  </section>
 </>}

 {page==="rank"&&<section className="container">
  <Title label="MPMR RANKING" title="PLAYER RANKINGS" text="Монголын PUBG Mobile тоглогчдын нэгдсэн чансаа."/>
  <input style={input} placeholder="SEARCH PLAYER..." value={search} onChange={e=>setSearch(e.target.value)}/>
  <div style={{marginTop:25}}><RankingTable data={filtered}/></div>
  <p style={{color:"#555",fontSize:11}}>RANK AUTOMATICALLY CALCULATED BY POINTS</p>
 </section>}

 {page==="profile"&&selected&&<section className="container">
  <button style={button} onClick={()=>nav("rank")}>← BACK TO RANKING</button>
  <div className="profile-hero" style={{marginTop:25}}>
   <p className="section-label">MPMR PLAYER PROFILE</p><h1 className="profile-name">{selected.name}</h1>
   <p style={{color:muted}}>{selected.country} · {selected.team}</p>
   <h2 style={{color:red,fontSize:38}}>{Number(selected.points).toLocaleString()} PTS</h2>
   <p style={{color:muted}}>CURRENT RANK #{selected.rank}</p>
   {selected.bio&&<p>{selected.bio}</p>}
   {selected.gameId&&<p>PUBG ID: {selected.gameId}</p>}
   {admin&&<button className="red-button" onClick={()=>editPlayer(selected)}>EDIT PLAYER PROFILE</button>}
  </div>
  <div className="profile-stats">
   <Stat title="TOTAL WINS" value={selected.wins}/>
   <Stat title="TOTAL LOSSES" value={selected.losses}/>
   <Stat title="MATCHES" value={Number(selected.wins)+Number(selected.losses)}/>
   <Stat title="WIN RATE" value={(Number(selected.wins)/(Math.max(1,Number(selected.wins)+Number(selected.losses)))*100).toFixed(1)+"%"}/>
   <Stat title="TOURNAMENTS" value={selected.tournaments||0}/>
   <Stat title="CURRENT RANK" value={"#"+selected.rank}/>
  </div>
  <h2>PLAYER INFORMATION</h2>
  <p style={{color:muted,lineHeight:2}}>Player: {selected.name}<br/>Country: {selected.country}<br/>Team: {selected.team}<br/>Game ID: {selected.gameId||"NOT SET"}<br/>Points: {selected.points}<br/>Wins: {selected.wins}<br/>Losses: {selected.losses}<br/>Tournaments: {selected.tournaments||0}</p>
 </section>}

 {page==="adminLogin"&&<section className="container" style={{maxWidth:600}}>
  <Title label="MPMR MANAGEMENT" title="ADMIN LOGIN" text="Administrator access only."/>
  <input style={input} type="password" placeholder="ADMIN PASSWORD" value={pin} onChange={e=>setPin(e.target.value)}/>
  {message&&<p style={{color:red}}>{message}</p>}
  <button className="red-button" style={{width:"100%",marginTop:15}} onClick={login}>LOGIN →</button>
 </section>}

 {page==="admin"&&admin&&<section className="container">
  <Title label="MPMR MANAGEMENT" title="ADMIN PANEL" text="Manage players, profiles, rankings and match statistics."/>
  <button style={button} onClick={()=>{setAdmin(false);nav("home")}}>LOG OUT</button>
  {message&&<p style={{color:"#65d68a"}}>{message}</p>}
  <div className="admin-box">
   <p className="section-label">PLAYER MANAGEMENT</p><h2>{editing?"EDIT PLAYER PROFILE":"ADD NEW PLAYER"}</h2>
   <div className="admin-form">
    {[["PLAYER NAME","name","text"],["TEAM","team","text"],["COUNTRY","country","text"],["PUBG GAME ID","gameId","text"],["RANKING POINTS","points","number"],["WINS","wins","number"],["LOSSES","losses","number"],["TOURNAMENTS","tournaments","number"]].map(([label,key,type])=><div key={key}><label className="admin-label">{label}</label><input className="admin-input" type={type} value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}/></div>)}
    <div className="full"><label className="admin-label">PLAYER PROFILE DESCRIPTION / ACHIEVEMENTS</label><textarea className="admin-input" rows={4} value={form.bio} onChange={e=>setForm({...form,bio:e.target.value})}/></div>
    <button className="red-button full" disabled={busy} onClick={savePlayer}>{busy?"SAVING...":editing?"SAVE PROFILE CHANGES":"ADD PLAYER +"}</button>
    {editing&&<button className="secondary-button full" onClick={()=>{setEditing(null);setForm(EMPTY)}}>CANCEL EDIT</button>}
   </div>
  </div>
  <div className="admin-box">
   <p className="section-label">MATCH MANAGEMENT</p><h2>RECORD MATCH</h2><p style={{color:muted}}>Win: +25 points | Loss: -10 points</p>
   <div style={{display:"grid",gap:15,marginTop:20}}>
    <select className="admin-input" value={matchPlayer} onChange={e=>setMatchPlayer(e.target.value)}><option value="">SELECT PLAYER</option>{ranked.map(p=><option key={p.name}>{p.name}</option>)}</select>
    <select className="admin-input" value={matchResult} onChange={e=>setMatchResult(e.target.value)}><option value="win">WIN</option><option value="loss">LOSS</option></select>
    <button className="red-button" disabled={busy} onClick={recordMatch}>SAVE MATCH RESULT</button>
   </div>
  </div>
  <h2>MANAGE PLAYERS ({players.length})</h2>
  {ranked.map(p=><div className="admin-player" key={p.name}>
   <div><h3><span style={{color:red}}>#{p.rank}</span> {p.name}</h3><p style={{color:muted,fontSize:12}}>{p.points} PTS · W {p.wins} · L {p.losses}</p></div>
   <div className="admin-player-actions">
    <button className="secondary-button" onClick={()=>editPlayer(p)}>EDIT</button>
    <button className="secondary-button" style={{color:red}} onClick={()=>deletePlayer(p.name)}>DELETE</button>
    <button className="secondary-button" onClick={()=>openPlayer(p)}>PROFILE</button>
   </div>
  </div>)}
  <button className="secondary-button" style={{color:red,marginTop:30}} disabled={busy} onClick={resetData}>RESET DEMO DATA</button>
 </section>}

 {page==="news"&&<section className="container">
  <Title label="MPMR NEWS" title="NEWS & UPDATES" text="PUBG Mobile-ийн мэдээ болон MPMR системийн шинэчлэлт."/>
  {NEWS.map(x=><article className="news-card" key={x.title}><p style={{color:red}}>{x.date}</p><h2>{x.title}</h2><p style={{color:muted,lineHeight:1.8}}>{x.text}</p></article>)}
 </section>}

 {page==="tournament"&&<section className="container">
  <Title label="COMPETITIVE SCENE" title="TOURNAMENTS" text="Монголын PUBG Mobile тэмцээнүүд."/>
  {TOURNAMENTS.map(x=><article className="tournament-card" key={x.name}><p style={{color:red}}>{x.status}</p><h2>{x.name}</h2><p style={{color:muted}}>MODE: {x.mode}</p><p style={{color:muted}}>DATE: {x.date}</p><p style={{color:muted}}>PARTICIPANTS: {x.players}</p></article>)}
 </section>}

 {page==="admins"&&<section className="container">
  <Title label="MPMR TEAM" title="ADMINISTRATORS" text="MPMR ranking системийг хөгжүүлж буй баг."/>
  <div className="menu-grid">{ADMINS.map(x=><article className="news-card" key={x.name}><p className="section-label">MPMR ADMIN</p><h2>{x.name}</h2><p style={{color:muted}}>{x.role}</p></article>)}</div>
 </section>}

 {page==="about"&&<section className="container" style={{textAlign:"center"}}>
  <p className="section-label">ABOUT THE PROJECT</p><h1 style={{fontSize:60}}>MPMR</h1><h2>Mongolian PUBG Mobile Ranking</h2>
  <p style={{color:muted,maxWidth:650,margin:"30px auto",lineHeight:2}}>MPMR нь Монголын PUBG Mobile тоглогчдын ур чадвар, тэмцээний амжилт, оноо болон чансааг нэгдсэн байдлаар харуулах зорилготой ranking платформ юм.</p>
  <h2 style={{letterSpacing:5}}>TAMIR <span style={{color:red}}>×</span> OWARI</h2><p style={{color:muted}}>FOUNDERS & DEVELOPERS</p>
 </section>}

 {!loaded&&<div style={{textAlign:"center",color:"#777",padding:20}}>LOADING PLAYER DATABASE...</div>}
 <footer style={{padding:30,borderTop:border,textAlign:"center",color:"#555",fontSize:11}}>© 2026 MPMR — MONGOLIAN PUBG MOBILE RANKING</footer>
 </main>;
}
