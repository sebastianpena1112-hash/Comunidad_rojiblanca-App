import React, { useState, useMemo } from "react";
import {
  Newspaper,
  CalendarDays,
  HelpCircle,
  Image as ImageIcon,
  Mail,
  Instagram,
  Circle,
  ChevronRight,
  Globe,
  Radio,
  Download,
  Check,
  X as XIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Tokens                                                              */
/* Rojo Chivas #A6192E · Rojo profundo #6E0F21 · Blanco #FFFFFF        */
/* Carbón #17151A · Gris raya #EDEBEA                                  */
/* Display: condensada/deportiva (Oswald-like via system stack)        */
/* ------------------------------------------------------------------ */

const STRIPES =
  "repeating-linear-gradient(135deg, #A6192E 0px, #A6192E 26px, #FFFFFF 26px, #FFFFFF 40px)";

const i18n = {
  es: {
    appName: "Comunidad Rojiblanca",
    tagline: "𝗘𝗹 𝗵𝗼𝗴𝗮𝗿 𝗱𝗲 𝗖𝗵𝗶𝘃𝗮𝘀. ❤️🤍\n𝗢𝗯𝘁𝗲𝗻 𝗹𝗮 𝗶𝗻𝗳𝗼𝗿𝗺𝗮𝗰𝗶𝗼𝗻 𝗾𝘂𝗲 𝗯𝘂𝘀𝗰𝗮𝘀.",
    loginTitle: "Entra a la Comunidad",
    loginSub: "Inicia sesión para seguir a las Chivas en vivo",
    withGoogle: "Continuar con Google",
    withGmail: "Continuar con Gmail",
    withInstagram: "Continuar con Instagram",
    terms: "Al continuar aceptas seguir apoyando siempre al Rebaño",
    assigning: "Asignando tu lugar en la Comunidad…",
    welcomeMember: "Bienvenido,",
    memberNumber: "Eres el miembro",
    tabs: { noticias: "Noticias", partidos: "Partidos", trivia: "Trivia", wallpaper: "Wallpaper" },
    filters: { todos: "Todos", varonil: "Varonil", femenil: "Femenil", fuerzas: "Fuerzas Básicas" },
    live: "EN VIVO",
    upcoming: "Próximo",
    finished: "Finalizado",
    readMore: "Leer más",
    startTrivia: "Comenzar trivia",
    next: "Siguiente",
    finish: "Ver resultado",
    yourScore: "Tu puntaje",
    playAgain: "Jugar de nuevo",
    download: "Descargar",
    competitions: "Competencias",
    logout: "Cerrar sesión",
    correct: "¡Correcto!",
    incorrect: "Incorrecto",
  },
  en: {
    appName: "Comunidad Rojiblanca",
    tagline: "𝗘𝗹 𝗵𝗼𝗴𝗮𝗿 𝗱𝗲 𝗖𝗵𝗶𝘃𝗮𝘀. ❤️🤍\n𝗢𝗯𝘁𝗲𝗻 𝗹𝗮 𝗶𝗻𝗳𝗼𝗿𝗺𝗮𝗰𝗶𝗼𝗻 𝗾𝘂𝗲 𝗯𝘂𝘀𝗰𝗮𝘀.",
    loginTitle: "Join the Community",
    loginSub: "Sign in to follow Chivas live",
    withGoogle: "Continue with Google",
    withGmail: "Continue with Gmail",
    withInstagram: "Continue with Instagram",
    terms: "By continuing you agree to always support the Herd",
    assigning: "Assigning your place in the Community…",
    welcomeMember: "Welcome,",
    memberNumber: "You are member",
    tabs: { noticias: "News", partidos: "Matches", trivia: "Trivia", wallpaper: "Wallpaper" },
    filters: { todos: "All", varonil: "Men's", femenil: "Women's", fuerzas: "Youth Academy" },
    live: "LIVE",
    upcoming: "Upcoming",
    finished: "Finished",
    readMore: "Read more",
    startTrivia: "Start trivia",
    next: "Next",
    finish: "See results",
    yourScore: "Your score",
    playAgain: "Play again",
    download: "Download",
    competitions: "Competitions",
    logout: "Log out",
    correct: "Correct!",
    incorrect: "Incorrect",
  },
};

const NEWS = [
  {
    id: 1,
    squad: "varonil",
    date: "28 jul 2026",
    es: { title: "Chivas suma tres puntos en el Clausura", body: "El primer equipo varonil se impuso en casa con gol en el segundo tiempo, sumando puntos clave en la tabla del Apertura." },
    en: { title: "Chivas grabs three points in the tournament", body: "The men's first team won at home with a second-half goal, adding key points to the standings." },
  },
  {
    id: 2,
    squad: "femenil",
    date: "27 jul 2026",
    es: { title: "Chivas Femenil golea en la jornada", body: "El equipo femenil mostró contundencia ofensiva ante un rival directo en la lucha por posiciones de liguilla." },
    en: { title: "Chivas Femenil cruise to a big win", body: "The women's team showed offensive strength against a direct rival in the fight for playoff spots." },
  },
  {
    id: 3,
    squad: "fuerzas",
    date: "26 jul 2026",
    es: { title: "Sub-17 avanza a semifinales", body: "Fuerzas Básicas del Rebaño clasificó tras un partido cerrado que se definió en tiempos extra." },
    en: { title: "U-17 advances to the semifinals", body: "The Youth Academy squad qualified after a tight match decided in extra time." },
  },
  {
    id: 4,
    squad: "varonil",
    date: "24 jul 2026",
    es: { title: "Convocatoria para Concachampions", body: "El técnico dio a conocer la lista de jugadores para el próximo compromiso de Concacaf Champions Cup." },
    en: { title: "Squad list for Concacaf Champions Cup", body: "The coach announced the player list for the upcoming Concacaf Champions Cup match." },
  },
];

const MATCHES = [
  { id: 1, comp: "Liga MX", status: "live", minute: "63'", home: "Chivas", away: "Toluca", scoreH: 1, scoreA: 1 },
  { id: 2, comp: "Liga MX Femenil", status: "upcoming", date: "Vie 31 jul · 19:00", home: "Chivas Femenil", away: "Tigres" },
  { id: 3, comp: "Liga Expansión MX", status: "upcoming", date: "Sáb 1 ago · 17:00", home: "Tapatío", away: "Mineros" },
  { id: 4, comp: "Concacaf Champions Cup", status: "finished", home: "Chivas", away: "Motagua", scoreH: 2, scoreA: 0 },
  { id: 5, comp: "Leagues Cup", status: "upcoming", date: "Mié 5 ago · 20:00", home: "Chivas", away: "LA Galaxy" },
  { id: 6, comp: "Concacaf Champions Cup Femenil", status: "upcoming", date: "Jue 6 ago · 18:30", home: "Chivas Femenil", away: "Alajuelense" },
];

const QUIZ = [
  {
    es: { q: "¿En qué año fue fundado el Club Deportivo Guadalajara?", options: ["1906", "1908", "1920"] },
    en: { q: "In what year was Club Deportivo Guadalajara founded?", options: ["1906", "1908", "1920"] },
    correct: 0,
  },
  {
    es: { q: "¿Cómo se le conoce popularmente al equipo?", options: ["El Rebaño Sagrado", "Los Millonarios", "La Máquina"] },
    en: { q: "What is the team's popular nickname?", options: ["El Rebaño Sagrado", "Los Millonarios", "La Máquina"] },
    correct: 0,
  },
  {
    es: { q: "¿Qué característica histórica distingue a la cantera de Chivas?", options: ["Solo jugadores mexicanos", "Solo jugadores extranjeros", "Ninguna restricción"] },
    en: { q: "What historic policy defines Chivas' roster?", options: ["Mexican-only players", "Foreign players only", "No restriction"] },
    correct: 0,
  },
];

const WALLPAPERS = [
  { id: 1, name: { es: "Rayas Clásicas", en: "Classic Stripes" }, bg: STRIPES },
  { id: 2, name: { es: "Rojo Sólido", en: "Solid Red" }, bg: "linear-gradient(160deg,#A6192E,#6E0F21)" },
  { id: 3, name: { es: "Franjas Verticales", en: "Vertical Bands" }, bg: "repeating-linear-gradient(90deg,#A6192E 0 34px,#fff 34px 68px)" },
  { id: 4, name: { es: "Carbón & Rojo", en: "Charcoal & Red" }, bg: "linear-gradient(160deg,#17151A,#A6192E)" },
];

/* ------------------------------------------------------------------ */
/* Asigna "chivahermano N" de forma incremental e infinita, compartido  */
/* entre todos los que inician sesión (contador global persistente).    */
/* ------------------------------------------------------------------ */

async function assignMemberNumber() {
  const key = "member-counter";
  try {
    let current = 0;
    try {
      const existing = await window.storage.get(key, true);
      current = existing?.value ? parseInt(existing.value, 10) || 0 : 0;
    } catch {
      current = 0;
    }
    const next = current + 1;
    await window.storage.set(key, String(next), true);
    return next;
  } catch {
    // Respaldo si el almacenamiento no está disponible
    return Math.floor(Date.now() / 1000) % 100000;
  }
}

/* ------------------------------------------------------------------ */

function StripeBG({ opacity = 0.14 }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ backgroundImage: STRIPES, opacity }}
    />
  );
}

function GoatMark({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <path
        d="M20 46c-2-6-4-10-2-16 1-4 4-7 3-11-1-3-4-4-3-7 1-2 4-1 5 1 2-3 6-4 9-2 2-4 7-4 9-1 2-2 5-1 5 2 0 3-3 4-2 7 1 4 4 7 3 11-2 6-4 10-2 16"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="27" cy="30" r="1.6" fill="currentColor" />
      <circle cx="37" cy="30" r="1.6" fill="currentColor" />
    </svg>
  );
}

function Chip({ children, tone = "default" }) {
  const tones = {
    default: "bg-white/15 text-white",
    live: "bg-white text-[#A6192E]",
    dark: "bg-[#17151A] text-white",
  };
  return (
    <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-1 rounded-full ${tones[tone]}`}>
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */

function LoginScreen({ t, lang, setLang, onLogin, assigning }) {
  return (
    <div className="relative h-full w-full flex flex-col justify-between overflow-hidden bg-[#17151A]">
      <StripeBG opacity={0.5} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/60 to-black" />

      <div className="relative flex justify-end p-4">
        <button
          onClick={() => setLang(lang === "es" ? "en" : "es")}
          className="flex items-center gap-1 text-white/80 text-xs font-semibold bg-white/10 px-3 py-1.5 rounded-full"
        >
          <Globe size={13} /> {lang === "es" ? "EN" : "ES"}
        </button>
      </div>

      <div className="relative flex flex-col items-center px-8 text-center">
        <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center text-[#A6192E] shadow-lg mb-5">
          <GoatMark className="w-11 h-11" />
        </div>
        <h1
          className="text-white text-4xl font-black tracking-tight uppercase"
          style={{ fontFamily: "Oswald, 'Arial Narrow', sans-serif" }}
        >
          {t.appName}
        </h1>
        <p className="text-white/70 text-sm mt-1 whitespace-pre-line leading-relaxed">{t.tagline}</p>
      </div>

      <div className="relative px-6 pb-10 pt-8">
        <h2 className="text-white text-lg font-bold mb-1">{t.loginTitle}</h2>
        <p className="text-white/60 text-xs mb-5">{t.loginSub}</p>

        <div className="flex flex-col gap-3">
          <button
            onClick={onLogin}
            disabled={assigning}
            className="flex items-center justify-center gap-2 bg-white text-[#17151A] font-semibold text-sm py-3 rounded-xl active:scale-[0.98] transition disabled:opacity-60"
          >
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.2 2.7-2.5 3.6v3h4C22.2 19 23.5 16 23.5 12.3z" />
              <path fill="#34A853" d="M12 24c3.2 0 5.9-1 7.9-2.9l-4-3c-1.1.7-2.4 1.1-3.9 1.1-3 0-5.5-2-6.4-4.8h-4v3.1C3.7 21.5 7.5 24 12 24z" />
              <path fill="#FBBC05" d="M5.6 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.6.4-2.4V6.5h-4C.6 8.2 0 10 0 12s.6 3.8 1.6 5.5l4-3.1z" />
              <path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.5 1.7l3.4-3.4C17.9 1.2 15.2 0 12 0 7.5 0 3.7 2.5 1.6 6.5l4 3.1C6.5 6.8 9 4.8 12 4.8z" />
            </svg>
            {t.withGoogle}
          </button>

          <button
            onClick={onLogin}
            disabled={assigning}
            className="flex items-center justify-center gap-2 bg-white/10 border border-white/30 text-white font-semibold text-sm py-3 rounded-xl active:scale-[0.98] transition disabled:opacity-60"
          >
            <Mail size={16} /> {t.withGmail}
          </button>

          <button
            onClick={onLogin}
            disabled={assigning}
            className="flex items-center justify-center gap-2 text-white font-semibold text-sm py-3 rounded-xl active:scale-[0.98] transition disabled:opacity-60"
            style={{ background: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)" }}
          >
            <Instagram size={16} /> {t.withInstagram}
          </button>
        </div>

        {assigning ? (
          <p className="text-white/70 text-[11px] text-center mt-4 animate-pulse">{t.assigning}</p>
        ) : (
          <p className="text-white/40 text-[10px] text-center mt-4">{t.terms}</p>
        )}
      </div>
    </div>
  );
}

function NoticiasScreen({ t, lang }) {
  const [filter, setFilter] = useState("todos");
  const filtered = NEWS.filter((n) => filter === "todos" || n.squad === filter);

  return (
    <div className="h-full overflow-y-auto pb-24">
      <div className="px-4 pt-5 pb-2 flex gap-2 overflow-x-auto no-scrollbar">
        {Object.entries(t.filters).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`shrink-0 text-xs font-semibold px-3.5 py-1.5 rounded-full border transition ${
              filter === key
                ? "bg-[#A6192E] text-white border-[#A6192E]"
                : "bg-transparent text-[#17151A]/60 border-[#17151A]/15"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="px-4 mt-2 flex flex-col gap-3">
        {filtered.map((n) => (
          <div key={n.id} className="rounded-2xl bg-white border border-black/5 shadow-sm overflow-hidden">
            <div className="h-24 relative" style={{ backgroundImage: STRIPES }}>
              <div className="absolute inset-0 bg-black/35" />
              <div className="absolute bottom-2 left-3">
                <Chip tone="dark">{t.filters[n.squad]}</Chip>
              </div>
            </div>
            <div className="p-3.5">
              <p className="text-[10px] text-black/40 font-medium mb-1">{n.date}</p>
              <h3 className="font-bold text-[#17151A] text-sm leading-snug">{n[lang].title}</h3>
              <p className="text-xs text-black/55 mt-1 leading-relaxed">{n[lang].body}</p>
              <button className="flex items-center gap-1 text-[#A6192E] text-xs font-bold mt-2">
                {t.readMore} <ChevronRight size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MatchCard({ m, t }) {
  const isLive = m.status === "live";
  const isFinished = m.status === "finished";
  return (
    <div className="rounded-2xl bg-white border border-black/5 shadow-sm p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-bold text-black/45 uppercase tracking-wide">{m.comp}</span>
        {isLive ? (
          <Chip tone="live">
            <span className="flex items-center gap-1">
              <Radio size={10} className="animate-pulse" /> {t.live} {m.minute}
            </span>
          </Chip>
        ) : (
          <span className="text-[10px] font-semibold text-black/40">
            {isFinished ? t.finished : t.upcoming}
          </span>
        )}
      </div>
      <div className="flex items-center justify-between">
        <div className="flex flex-col items-center w-16">
          <div className="w-9 h-9 rounded-full bg-[#A6192E]/10 flex items-center justify-center text-[#A6192E]">
            <GoatMark className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold mt-1 text-center leading-tight">{m.home}</span>
        </div>

        {isLive || isFinished ? (
          <div className="text-2xl font-black text-[#17151A] tracking-wide">
            {m.scoreH} <span className="text-black/30">–</span> {m.scoreA}
          </div>
        ) : (
          <div className="text-xs font-bold text-black/50 text-center px-2">{m.date}</div>
        )}

        <div className="flex flex-col items-center w-16">
          <div className="w-9 h-9 rounded-full bg-black/5 flex items-center justify-center text-black/40">
            <Circle size={16} />
          </div>
          <span className="text-[11px] font-semibold mt-1 text-center leading-tight">{m.away}</span>
        </div>
      </div>
    </div>
  );
}

function PartidosScreen({ t }) {
  return (
    <div className="h-full overflow-y-auto pb-24 px-4 pt-5">
      <h2 className="text-xs font-bold text-black/40 uppercase tracking-wider mb-3">{t.competitions}</h2>
      <div className="flex flex-col gap-3">
        {MATCHES.map((m) => (
          <MatchCard key={m.id} m={m} t={t} />
        ))}
      </div>
    </div>
  );
}

function TriviaScreen({ t, lang }) {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState(null);
  const done = step >= QUIZ.length;

  const reset = () => {
    setStarted(false);
    setStep(0);
    setScore(0);
    setPicked(null);
  };

  const pick = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === QUIZ[step].correct) setScore((s) => s + 1);
    setTimeout(() => {
      setPicked(null);
      setStep((s) => s + 1);
    }, 700);
  };

  if (!started) {
    return (
      <div className="h-full flex flex-col items-center justify-center px-8 text-center pb-24">
        <div className="w-16 h-16 rounded-2xl bg-[#A6192E]/10 flex items-center justify-center text-[#A6192E] mb-4">
          <HelpCircle size={28} />
        </div>
        <h2 className="font-bold text-lg text-[#17151A]">Trivia Chivas</h2>
        <p className="text-xs text-black/50 mt-1 mb-5">
          {lang === "es" ? "Pon a prueba tu afición" : "Test your fandom"}
        </p>
        <button
          onClick={() => setStarted(true)}
          className="bg-[#A6192E] text-white text-sm font-bold px-6 py-3 rounded-xl active:scale-[0.98] transition"
        >
          {t.startTrivia}
        </button>
      </div>
    );
  }

  if (done) {
    return (
      <div className="h-full flex flex-col items-center justify-center px-8 text-center pb-24">
        <p className="text-xs font-bold text-black/40 uppercase tracking-wide">{t.yourScore}</p>
        <p className="text-5xl font-black text-[#A6192E] my-3">
          {score}/{QUIZ.length}
        </p>
        <button
          onClick={reset}
          className="bg-[#17151A] text-white text-sm font-bold px-6 py-3 rounded-xl mt-3 active:scale-[0.98] transition"
        >
          {t.playAgain}
        </button>
      </div>
    );
  }

  const q = QUIZ[step];
  return (
    <div className="h-full flex flex-col px-5 pt-8 pb-24">
      <div className="flex gap-1.5 mb-6">
        {QUIZ.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-[#A6192E]" : "bg-black/10"}`}
          />
        ))}
      </div>
      <h3 className="font-bold text-lg text-[#17151A] leading-snug mb-6">{q[lang].q}</h3>
      <div className="flex flex-col gap-2.5">
        {q[lang].options.map((opt, idx) => {
          const isCorrect = picked !== null && idx === q.correct;
          const isWrongPick = picked === idx && idx !== q.correct;
          return (
            <button
              key={idx}
              onClick={() => pick(idx)}
              className={`flex items-center justify-between text-left text-sm font-semibold px-4 py-3 rounded-xl border transition ${
                isCorrect
                  ? "bg-green-50 border-green-400 text-green-700"
                  : isWrongPick
                  ? "bg-red-50 border-red-300 text-red-600"
                  : "bg-white border-black/10 text-[#17151A]"
              }`}
            >
              {opt}
              {isCorrect && <Check size={16} />}
              {isWrongPick && <XIcon size={16} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function WallpaperScreen({ t, lang }) {
  return (
    <div className="h-full overflow-y-auto pb-24 px-4 pt-5">
      <div className="grid grid-cols-2 gap-3">
        {WALLPAPERS.map((w) => (
          <div key={w.id} className="rounded-2xl overflow-hidden border border-black/5 shadow-sm bg-white">
            <div className="h-32" style={{ backgroundImage: w.bg }} />
            <div className="p-2.5 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#17151A]">{w.name[lang]}</span>
              <button className="text-[#A6192E]">
                <Download size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function ChivasApp() {
  const [lang, setLang] = useState("es");
  const [loggedIn, setLoggedIn] = useState(false);
  const [assigning, setAssigning] = useState(false);
  const [memberNumber, setMemberNumber] = useState(null);
  const [tab, setTab] = useState("noticias");
  const t = i18n[lang];

  const handleLogin = async () => {
    setAssigning(true);
    const n = await assignMemberNumber();
    setMemberNumber(n);
    setAssigning(false);
    setLoggedIn(true);
  };

  const screens = useMemo(
    () => ({
      noticias: <NoticiasScreen t={t} lang={lang} />,
      partidos: <PartidosScreen t={t} />,
      trivia: <TriviaScreen t={t} lang={lang} />,
      wallpaper: <WallpaperScreen t={t} lang={lang} />,
    }),
    [t, lang]
  );

  const navItems = [
    { key: "noticias", icon: Newspaper },
    { key: "partidos", icon: CalendarDays },
    { key: "trivia", icon: HelpCircle },
    { key: "wallpaper", icon: ImageIcon },
  ];

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0d0c0f] p-6">
      <div className="relative w-[380px] h-[780px] rounded-[2.5rem] border-[10px] border-black bg-black shadow-2xl overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-30" />

        <div className="relative w-full h-full bg-[#F5F2F1] overflow-hidden">
          {!loggedIn ? (
            <LoginScreen t={t} lang={lang} setLang={setLang} onLogin={handleLogin} assigning={assigning} />
          ) : (
            <div className="relative h-full flex flex-col">
              {/* Top bar */}
              <div className="relative shrink-0 pt-8 pb-3 px-5 bg-[#17151A] overflow-hidden">
                <StripeBG opacity={0.12} />
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#A6192E]">
                      <GoatMark className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col leading-tight">
                      <span className="text-white font-black text-base tracking-tight">{t.appName}</span>
                      {memberNumber != null && (
                        <span className="text-[10px] font-semibold text-white/60">
                          chivahermano {memberNumber}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setLang(lang === "es" ? "en" : "es")}
                      className="flex items-center gap-1 text-white/80 text-[11px] font-semibold bg-white/10 px-2.5 py-1 rounded-full"
                    >
                      <Globe size={11} /> {lang === "es" ? "EN" : "ES"}
                    </button>
                  </div>
                </div>
                <h1 className="relative text-white/90 text-sm font-semibold mt-2">
                  {t.tabs[tab]}
                </h1>
              </div>

              {/* Screen */}
              <div className="relative flex-1 overflow-hidden">{screens[tab]}</div>

              {/* Bottom nav */}
              <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-black/5 px-2 py-2 flex justify-around">
                {navItems.map(({ key, icon: Icon }) => (
                  <button
                    key={key}
                    onClick={() => setTab(key)}
                    className="flex flex-col items-center gap-1 px-3 py-1"
                  >
                    <Icon
                      size={20}
                      className={tab === key ? "text-[#A6192E]" : "text-black/35"}
                      strokeWidth={tab === key ? 2.4 : 2}
                    />
                    <span
                      className={`text-[9px] font-bold ${
                        tab === key ? "text-[#A6192E]" : "text-black/35"
                      }`}
                    >
                      {t.tabs[key]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
