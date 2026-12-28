import catalog from "../data/lessons.json";
import { resources } from "./netsuite.mjs";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowUp,
  ArrowUpRight,
  ArrowRight,
  Download,
  Minimize2,
  Maximize2,
  Minus,
  RotateCcw,
  X,
  MessageCircle,
} from "lucide-react";
import site from "../data/site.json";
import { makeGuide, restricted, type Fact } from "./knowledge.mjs";
import { action, plan, modes, groundedSentence } from "./agent.mjs";
import { Repos, Voice, Actions } from "./extras";
import {
  questions,
  normalize,
  lesson,
  labels,
  translate,
  forbidden,
  type Language,
} from "./languages";
import { streamText } from "./stream.mjs";
import "./ask.css";
const worker = import.meta.env.VITE_ASK_WORKER as string | undefined;
const facts = makeGuide(site);
const endpoint = import.meta.env.VITE_ASK_URL;
const localAI =
  import.meta.env.VITE_ASK_LOCAL === "true" && endpoint === "/api/ask";
type Turn = {
  lang: Language;
  cloud?: boolean;
  q: string;
  facts: Fact[];
  status: string;
  answer?: string;
  mode: string;
};
export default function Ask({
  dark,
  changeTheme,
}: {
  dark: boolean;
  changeTheme: (v: boolean) => void;
}) {
  const [lang, setLang] = useState<Language>("en"),
    [partial, stream] = useState(""),
    [cloud, consent] = useState(false);
  const ui = labels[lang],
    remote = !!worker && cloud;
  const navigate = useNavigate(),
    [mode, select] = useState("Explore");
  const [open, show] = useState(false),
    [big, expand] = useState(false),
    [draft, type] = useState(""),
    [history, setHistory] = useState<Turn[]>([]),
    [pending, wait] = useState(""),
    [online, enable] = useState(localAI);
  const dialog = useRef<HTMLDialogElement>(null),
    input = useRef<HTMLInputElement>(null),
    log = useRef<HTMLDivElement>(null),
    request = useRef<AbortController | null>(null);
  const route = useLocation();
  useEffect(() => {
    show(false);
  }, [route.pathname, route.search]);
  useEffect(() => {
    if (!open) window.speechSynthesis?.cancel();
  }, [open]);
  useEffect(() => {
    const el = dialog.current!;
    if (!open) {
      el.close();
      return;
    }
    el.showModal();
    if (!window.matchMedia("(pointer: coarse)").matches)
      input.current?.focus({ preventScroll: true });
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
    };
  }, [open]);
  useEffect(() => {
    if (log.current) {
      const el = log.current;
      const turn =
        el.querySelector<HTMLElement>(".askTurn:last-of-type") ||
        el.querySelectorAll<HTMLElement>(".askTurn")[history.length - 1];
      el.scrollTop = pending
        ? el.scrollHeight
        : turn
          ? Math.min(el.scrollHeight, turn.offsetTop - el.offsetTop - 12)
          : 0;
    }
  }, [history, pending, open, big, partial, lang]);
  useEffect(() => () => request.current?.abort(), []);
  function reset() {
    stream("");
    request.current?.abort();
    request.current = null;
    window.speechSynthesis?.cancel();
    setHistory([]);
    type("");
    wait("");
    input.current?.focus();
  }
  async function send(value: string, retry = false) {
    const q = value.trim();
    if (!q || q.length > 320 || request.current) return;
    const query = normalize(q, lang);
    const command = action(query);
    if (command?.path) {
      show(false);
      type("");
      navigate(command.path);
      return;
    }
    if (command?.theme) {
      changeTheme(command.theme === "dark");
      type("");
      setHistory((h) => [
        ...h.slice(-19),
        {
          q,
          status: "",
          mode,
          lang,
          answer:
            lang === "en"
              ? "Switched to " + command.theme + " mode."
              : lang === "hi"
                ? "थीम बदल दी गई है।"
                : "थीम बदलली आहे.",
          facts: [],
        },
      ]);
      return;
    }
    const prior = retry ? history.slice(0, -1) : history;
    const context = prior.at(-1)?.facts.map((f) => f.id) || [],
      previous = context[0];
    const related = resources(q, lang, catalog);
    const topic = lesson(q, lang);
    const technical = related.length > 0;
    const local =
      restricted(q) || forbidden(q)
        ? []
        : technical
          ? related
          : topic
            ? [topic]
            : plan(facts, query, mode, context).map((f) => translate(f, lang));
    if (retry) setHistory(prior);
    const ctrl = new AbortController();
    request.current = ctrl;
    type("");
    wait(q);
    input.current?.focus();
    let result = local,
      status = "",
      answer = "";
    const focus = local[0];
    const generate =
      localAI &&
      !technical &&
      !topic &&
      local.length === 1 &&
      !focus?.detail &&
      /^(who|what|when|where|how|which)\b/i.test(q) &&
      !["github", "contact", "resume"].includes(focus.id);
    const ai =
      endpoint &&
      online &&
      !forbidden(q) &&
      lang === "en" &&
      (!local.length || generate) &&
      !restricted(q);
    const timeout = setTimeout(() => ctrl.abort(), remote ? 30000 : 12000);
    let sent = false;
    try {
      if (
        remote &&
        worker &&
        !restricted(q) &&
        !forbidden(q) &&
        !["github", "resume", "contact"].includes(focus?.id || "")
      ) {
        const exchanges = prior
          .filter(
            (t) =>
              t.cloud &&
              t.answer &&
              !restricted(t.answer) &&
              !forbidden(t.answer),
          )
          .slice(-2)
          .map((t) => ({ q: t.q, a: t.answer!.slice(0, 600) }));
        const response = await fetch(worker, {
          method: "POST",
          credentials: "omit",
          referrerPolicy: "no-referrer",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: q, lang, mode, context: exchanges }),
          signal: ctrl.signal,
        });
        answer = await streamText(response, (text) => {
          if (request.current === ctrl) stream(text);
        });
        sent = true;
        status = ui[12];
      } else if (ai) {
        const response = await fetch(endpoint, {
          method: "POST",
          credentials: "omit",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question: q,
            previous,
            focus: generate ? focus.id : undefined,
          }),
          signal: ctrl.signal,
        });
        if (!response.ok) throw Error();
        const { ids, excerpt } = await response.json();
        if (focus) answer = groundedSentence(focus.text, excerpt);
        if (!focus) {
          result = ids
            .slice(0, 2)
            .map((id: string) => facts.find((f) => f.id === id))
            .filter(Boolean);
          if (result.length) status = "AI matched · Portfolio sources";
        } else if (answer) status = "Local AI · Source excerpt";
      } else await new Promise((resolve) => setTimeout(resolve, 250));
    } catch {
      status = ui[5];
    } finally {
      clearTimeout(timeout);
    }
    if (request.current !== ctrl) return;
    request.current = null;
    setHistory((h) => [
      ...h.slice(-19),
      { q, facts: result, status, answer, mode, lang, cloud: sent },
    ]);
    stream("");
    wait("");
  }
  const avatar = (
    <img
      src={dark ? "night-640.webp" : "day-640.webp"}
      alt=""
      width="42"
      height="42"
    />
  );
  const last = history.at(-1)?.facts[0];
  const prompts =
    mode === "Learner"
      ? {
          en: [
            "Saved Search vs SuiteQL",
            "How does Prompt Studio work?",
            "Explain procure to pay",
            "What is a user event script?",
          ],
          hi: [
            "Saved Search क्या है?",
            "SuiteQL क्या है?",
            "Prompt Studio क्या है?",
            "गवर्नेंस क्या है?",
          ],
          mr: [
            "Saved Search म्हणजे काय?",
            "SuiteQL म्हणजे काय?",
            "Prompt Studio म्हणजे काय?",
            "गव्हर्नन्स म्हणजे काय?",
          ],
        }[lang]
      : questions(lang, mode);
  return (
    <>
      <button
        className="askLaunch"
        aria-label="Ask Mahesh"
        aria-haspopup="dialog"
        onClick={() => show(true)}
      >
        {avatar}
        <span>Ask Mahesh</span>
        <MessageCircle size={17} />
      </button>
      <dialog
        lang={lang}
        ref={dialog}
        className={"askBox" + (big ? " askWide" : "")}
        aria-labelledby="askName"
        onCancel={(e) => {
          e.preventDefault();
          show(false);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) show(false);
        }}
      >
        <div className="askInner">
          <div className="askTop">
            {avatar}
            <div>
              <b id="askName">Ask Mahesh</b>
              <small>
                {remote
                  ? "Cloudflare AI"
                  : online && lang === "en"
                    ? "Local AI"
                    : ui[14]}
              </small>
            </div>
            <button
              title="Reset conversation"
              aria-label="Reset conversation"
              onClick={reset}
            >
              <RotateCcw />
            </button>
            <button
              className="askResize"
              aria-label={big ? "Restore chat" : "Expand chat"}
              onClick={() => expand(!big)}
            >
              {big ? <Minimize2 /> : <Maximize2 />}
            </button>
            <button aria-label="Minimize chat" onClick={() => show(false)}>
              <Minus />
            </button>
            <button aria-label="Close chat" onClick={() => show(false)}>
              <X />
            </button>
          </div>
          <div
            className="askLanguage"
            role="group"
            aria-label="Answer language"
          >
            {(["en", "hi", "mr"] as const).map((code, i) => (
              <button
                key={code}
                lang={code}
                disabled={!!pending}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
              >
                {["English", "हिन्दी", "मराठी"][i]}
              </button>
            ))}
          </div>
          <div className="askModes" role="group" aria-label="Conversation mode">
            {Object.keys(modes).map((m, index) => (
              <button
                key={m}
                aria-pressed={mode === m}
                onClick={() => {
                  select(m);
                  input.current?.focus();
                }}
              >
                {m === "Learner" ? "NetSuite" : ui[index]}
              </button>
            ))}
          </div>
          <div
            className="askLog"
            ref={log}
            role="log"
            aria-label="Conversation"
            aria-relevant="additions"
          >
            {!history.length && !pending && (
              <div className="askIntro">
                <span>ASK MAHESH</span>
                {lang !== "en" ? (
                  <>
                    <h2>
                      {lang === "hi" ? "क्या जानना चाहेंगे?" : "काय जाणून घ्यायचं आहे?"}
                    </h2>
                    <p>{ui[7]}</p>
                  </>
                ) : (
                  <>
                    <h2>
                      {mode === "Recruiter"
                        ? "Is Mahesh a "
                        : mode === "Developer"
                          ? "How was it "
                          : mode === "Learner"
                            ? "Explore "
                            : "What would you like to "}
                      <em>
                        {mode === "Recruiter"
                          ? "good fit?"
                          : mode === "Developer"
                            ? "built?"
                            : mode === "Learner"
                              ? "NetSuite"
                              : "know?"}
                      </em>
                    </h2>
                    <p>
                      {mode === "Recruiter"
                        ? "Explore roles, skills and project evidence."
                        : mode === "Developer"
                          ? "Trace the data flow and see implementation choices."
                          : mode === "Learner"
                            ? "Ask about ERP workflows, SuiteScript, reporting or integrations. Browse 35 learning notes."
                            : "Ask about a project or tell me to open a page."}
                    </p>
                  </>
                )}
                {mode === "Learner" && <a className="read" href="https://suitemind-ai.maheshmohite6520.workers.dev/" target="_blank" rel="noreferrer">Get detailed answers in SuiteMind AI <ArrowUpRight size={16} /></a>}
                <div className="askPicks">
                  {prompts.map((q) => (
                    <button key={q} onClick={() => send(q)}>
                      {q}
                      <ArrowUpRight size={16} />
                    </button>
                  ))}
                </div>
                <small className="askHint">
                  {lang === "en"
                    ? "Try “Switch to dark mode” or “Open skills”"
                    : lang === "hi"
                      ? "“डार्क मोड” आज़माएँ"
                      : "“डार्क मोड” वापरून पाहा"}
                </small>
              </div>
            )}
            {history.map(
              (
                {
                  q,
                  facts: answers,
                  status,
                  answer,
                  mode: sentMode,
                  lang: sentLang,
                  cloud: generated,
                },
                i,
              ) => (
                <div key={i + q} className="askTurn" lang={sentLang}>
                  <div className="askQ">{q}</div>
                  {status && <small>{status}</small>}
                  {answer && <p className="askAnswer">{answer}</p>}{" "}
                  {!answer && !answers.length && <p>{labels[sentLang][8]}</p>}
                  {answers.map((f) => (
                    <div key={f.id} className="askFact">
                      {answers.length > 1 && <small>{f.title}</small>}
                      {answer ? (
                        <details>
                          <summary>{labels[sentLang][10]}</summary>
                          <p>{f.text}</p>
                        </details>
                      ) : (
                        <p>{f.text}</p>
                      )}
                      {f.id === "github" && <Repos />}
                      {f.id === "experience" && sentMode === "Recruiter" && (
                        <div className="askTimeline">
                          {site.data.Experience.slice(2).map((row) => (
                            <div key={row[0]}>
                              <small>{row[0]}</small>
                              {row[1]}
                            </div>
                          ))}
                        </div>
                      )}
                      {f.id.match(/^p[0-5]$/) && (
                        <small className="askTag">
                          {site.data.Projects[Number(f.id[1]) + 2][0]}
                        </small>
                      )}
                      {f.path.startsWith("/") ? (
                        <Link to={f.path} onClick={() => show(false)}>
                          {f.title}
                          <ArrowRight size={15} />
                        </Link>
                      ) : (
                        <a href={f.path} target="_blank" rel="noreferrer">
                          {f.title}
                          <ArrowUpRight size={15} />
                        </a>
                      )}
                      {f.id === "resume" && (
                        <a href="./Mahesh-Mohite.pdf" download>
                          Download PDF
                          <Download size={15} />
                        </a>
                      )}
                    </div>
                  ))}
                  {open && (answers.length > 0 || answer) && (
                    <Actions
                      lang={sentLang}
                      text={
                        generated
                          ? answer!
                          : [answer, ...answers.map((a) => a.text)]
                              .filter(Boolean)
                              .join("\n")
                      }
                    />
                  )}
                </div>
              ),
            )}
            {pending && (
              <>
                <div className="askQ">{pending}</div>
                {partial ? (
                  <p className="askAnswer">{partial}</p>
                ) : (
                  <span
                    className="askDots"
                    role="status"
                    aria-label="Looking up portfolio facts"
                  >
                    •••
                  </span>
                )}
              </>
            )}
            {history.length > 0 && !pending && (
              <div className="askNext">
                {[
                  last?.more && !last.detail ? ui[9] : prompts[0],
                  prompts[1],
                  prompts[2],
                ]
                  .filter((q) => q !== history.at(-1)?.q)
                  .map((q) => (
                    <button key={q} onClick={() => send(q)}>
                      {q}
                    </button>
                  ))}
                {history.at(-1)?.status === ui[5] && (
                  <button onClick={() => send(history.at(-1)!.q, true)}>
                    Retry
                  </button>
                )}
              </div>
            )}
          </div>
          <div className="askBottom">
            {worker && (
              <label>
                <input
                  type="checkbox"
                  disabled={!!pending}
                  checked={cloud}
                  onChange={(e) => {
                    consent(e.target.checked);
                    reset();
                  }}
                />{" "}
                {ui[6]}
              </label>
            )}
            {!worker && endpoint && lang === "en" && (
              <label>
                <input
                  type="checkbox"
                  checked={online}
                  disabled={!!pending}
                  onChange={(e) => enable(e.target.checked)}
                />{" "}
                {localAI
                  ? "Local AI · Search and answer extraction"
                  : "Use AI for unmatched questions. Sends the question and topic to the AI service."}
              </label>
            )}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(draft);
              }}
            >
              <input
                aria-label="Ask a question"
                ref={input}
                autoComplete="off"
                maxLength={320}
                placeholder={ui[4]}
                value={draft}
                onChange={(e) => type(e.target.value)}
              />
              {open && <Voice lang={lang} set={type} />}
              <button
                aria-label="Send question"
                disabled={!draft.trim() || !!pending}
              >
                <ArrowUp size={20} />
              </button>
            </form>
            <small>{ui[11]}</small>
          </div>
        </div>
      </dialog>
    </>
  );
}
