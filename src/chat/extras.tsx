import { useEffect, useState, useRef } from "react";
import { ArrowUpRight, Mic, Square, Volume2, Copy, Check } from "lucide-react";
const repoNames = [
  "NetSuite-Learning",
  "mahesh-portfolio",
  "SQL-Learning",
  "Spring-Framework-Learning",
  "Java-Learning",
  "JavaScript-Mini-Projects",
];
const topics = [
  "35 lessons on ERP, SuiteScript and AI",
  "React, TypeScript and local AI",
  "Payments and reconciliation",
  "Spring MVC and API tests",
  "Java foundations and boundary tests",
  "Interactive browser projects",
];
type Repo = {
  name: string;
  language?: string;
  stargazers_count: number;
  updated_at: string;
  private: boolean;
};
let cache: Repo[] | undefined;
export function Repos() {
  const [data, set] = useState(cache),
    [failed, fail] = useState(false);
  useEffect(() => {
    if (cache) return;
    const c = new AbortController(),
      timer = setTimeout(() => c.abort(), 6000);
    let live = true;
    fetch(
      "https://api.github.com/users/ManojMohite2002/repos?per_page=100&type=owner",
      { signal: c.signal, credentials: "omit", referrerPolicy: "no-referrer" },
    )
      .then(async (r) => {
        if (!r.ok) throw Error();
        const arr = await r.json();
        if (!Array.isArray(arr)) throw Error();
        cache = arr.filter((x) => !x.private && repoNames.includes(x.name));
        if (live) set(cache);
      })
      .catch(() => {
        if (live) fail(true);
      })
      .finally(() => clearTimeout(timer));
    return () => {
      live = false;
      clearTimeout(timer);
      c.abort();
    };
  }, []);
  return (
    <div className="repoGrid">
      <small>
        {failed
          ? "Saved links · GitHub data unavailable"
          : data
            ? "GitHub · Public repositories"
            : "Checking GitHub…"}
      </small>
      {repoNames.map((n, i) => {
        const r = data?.find((x) => x.name === n);
        return (
          <a
            key={n}
            href={"https://github.com/ManojMohite2002/" + n}
            target="_blank"
            rel="noreferrer"
          >
            <b>
              {n} <ArrowUpRight size={14} />
            </b>
            <small>{topics[i]}</small>
            {r && (
              <small>
                {r.language} · ★ {r.stargazers_count} · Updated{" "}
                {r.updated_at.slice(0, 10)}
              </small>
            )}
          </a>
        );
      })}
    </div>
  );
}
type Recognition = {
  lang: string;
  start(): void;
  abort(): void;
  onresult: (e: { results: { transcript: string }[][] }) => void;
  onerror: () => void;
  onend: () => void;
};
type SpeechWindow = Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};
export function Voice({
  lang,
  set,
}: {
  lang: string;
  set: (s: string) => void;
}) {
  const w = window as SpeechWindow,
    Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  const rec = useRef<Recognition | null>(null),
    [active, listen] = useState(false),
    [note, notify] = useState("");
  function stop() {
    const r = rec.current;
    rec.current = null;
    r?.abort();
    listen(false);
  }
  useEffect(
    () => () => {
      const r = rec.current;
      rec.current = null;
      r?.abort();
    },
    [],
  );
  if (!Ctor) return null;
  function start() {
    if (!Ctor) return;
    if (active) {
      stop();
      return;
    }
    if (
      !window.confirm(
        "Your browser may send audio to its speech service. Start dictation? Review the text before sending.",
      )
    )
      return;
    try {
      notify("");
      const r = new Ctor();
      rec.current = r;
      r.lang = lang + "-IN";
      r.onresult = (e) => {
        if (rec.current === r) set(e.results[0][0].transcript.slice(0, 320));
      };
      r.onerror = () => {
        if (rec.current === r) notify("Voice unavailable. Type your question.");
      };
      r.onend = () => {
        if (rec.current === r) {
          rec.current = null;
          listen(false);
        }
      };
      listen(true);
      r.start();
    } catch {
      stop();
      notify("Please type your question.");
    }
  }
  return (
    <button
      type="button"
      className="askMic"
      aria-label={active ? "Stop dictation" : "Dictate question"}
      title={note || "Dictate question"}
      onClick={start}
    >
      {active ? <Square size={16} /> : <Mic size={18} />}
      {note && (
        <span role="status" className="askVoiceNote">
          {note}
        </span>
      )}
    </button>
  );
}
export function Actions({ lang, text }: { lang: string; text: string }) {
  const [copied, set] = useState(""),
    [speaking, say] = useState(false);
  useEffect(
    () => () => {
      if (speaking) window.speechSynthesis?.cancel();
    },
    [speaking],
  );
  return (
    <div className="replyTools">
      <button
        aria-label="Copy reply"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            set("Copied");
          } catch {
            set("Select text to copy");
          }
          setTimeout(() => set(""), 2000);
        }}
      >
        {copied ? <Check /> : <Copy />}
        {copied || "Copy"}
      </button>
      {window.speechSynthesis && (
        <button
          onClick={() => {
            speechSynthesis.cancel();
            if (speaking) {
              say(false);
              return;
            }
            const speech = new SpeechSynthesisUtterance(text),
              voice = speechSynthesis
                .getVoices()
                .find((v) => v.localService && v.lang.startsWith(lang));
            speech.lang = lang + "-IN";
            if (voice) speech.voice = voice;
            speech.onend = speech.onerror = () => say(false);
            say(true);
            speechSynthesis.speak(speech);
          }}
        >
          <Volume2 />
          {speaking ? "Stop" : "Listen"}
        </button>
      )}
    </div>
  );
}
