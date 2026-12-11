import { Suspense, lazy, useEffect, useRef, useState } from "react"
import type { CSSProperties, ReactNode } from "react"
import { startBuilder } from "./builder"

// El capítulo completo pesa bastante: solo se descarga cuando alguien lo abre.
const Chapter = lazy(() => import("./Chapter"))
import { BADGES, BOOK, CREDENTIALS, CV_FILE, EDUCATION, FAILURES, HERO, ME, PATH, PROJECTS, SERVICES, SKILLS, STEPS, TICKER } from "./content"
import retrato from "./assets/fotos/retrato.webp"
import nasaEquipo from "./assets/fotos/nasa-equipo.webp"
import nasaTrofeo from "./assets/fotos/nasa-trofeo.webp"
import dev3pack from "./assets/fotos/dev3pack.webp"
import oppia from "./assets/fotos/oppia-climb.webp"
import vyxaInicio from "./assets/fotos/vyxa-inicio.webp"
import vyxaPanel from "./assets/fotos/vyxa-panel.webp"
import vyxaNumeros from "./assets/fotos/vyxa-numeros.webp"
import arcaBanner from "./assets/fotos/arca-banner.webp"
import makoLogo from "./assets/logos/mako.webp"
import vyxaLogo from "./assets/logos/vyxa.webp"
import recallyahLogo from "./assets/logos/recallyah.webp"
import gcmLogo from "./assets/logos/gcm.svg"
import arcaLogo from "./assets/logos/arca.webp"
import stellarInk from "./assets/logos/stellar-ink.webp"
import stellarCream from "./assets/logos/stellar-cream.webp"
import afterglowLogo from "./assets/logos/afterglow.svg"

/** Ícono de cada proyecto o logro (por nombre, como en content.ts). */
const LOGOS: Record<string, string> = {
  Afterglow: afterglowLogo, Arca: arcaLogo, Mako: makoLogo, Vyxa: vyxaLogo, Recallyah: recallyahLogo, "GCM Consultoría": gcmLogo,
}

/** Videos de cada proyecto (por nombre). Están en public/media. */
const VIDEOS: Record<string, { src: string; poster: string; vertical?: boolean }> = {
  Arca: { src: "/media/arca-demo.mp4", poster: "/media/arca-demo-poster.webp" },
}

/** Fotos de cada proyecto (por nombre). */
const PHOTOS: Record<string, { src: string; pos: string; wide?: boolean; auto?: boolean }[]> = {
  Vyxa: [{ src: vyxaInicio, pos: "50% 50%", auto: true }, { src: vyxaPanel, pos: "50% 50%", auto: true }, { src: vyxaNumeros, pos: "50% 50%", auto: true }],
  Afterglow: [{ src: nasaEquipo, pos: "50% 38%" }, { src: nasaTrofeo, pos: "50% 45%" }],
  Arca: [{ src: arcaBanner, pos: "50% 50%", wide: true }],
  Mako: [{ src: dev3pack, pos: "50% 20%" }],
}

const PADDED = new Set(["Recallyah", "GCM Consultoría", "Vyxa"])

const Icon = ({ name, className = "", href }: { name: string; className?: string; href?: string | null }) => {
  const inner = name === "Stellar" ? (
    <img src={stellarCream} alt="Stellar" />
  ) : LOGOS[name] ? <img src={LOGOS[name]} alt={`Ícono de ${name}`} /> : <b>{name.slice(0, 1)}</b>
  // Logos que no llenan un cuadrado (altos o con fondo transparente) llevan margen para no verse cortados.
  const cls = `picon ${name === "Stellar" ? "star" : ""} ${PADDED.has(name) ? "pad" : ""} ${className}`
  // Enlace escondido: el ícono lleva al proyecto, sin avisar con un botón.
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={`${cls} secret`} aria-label={`Abrir ${name}`}>{inner}</a>
  ) : (
    <span className={cls}>{inner}</span>
  )
}

/** Sello de embajador: texto en círculo alrededor del logo de Stellar. */
const Seal = () => (
  <div className="seal" aria-label="Embajador de Stellar">
    <svg viewBox="0 0 200 200" className="seal-ring" aria-hidden="true">
      <defs><path id="sealpath" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" /></defs>
      <text fontSize="17" fill="#3a5aa5" style={{ fontFamily: "var(--hand)" }}>
        <textPath href="#sealpath" textLength="484" lengthAdjust="spacing">EMBAJADOR ✦ STELLAR ✦ EMBAJADOR ✦ STELLAR ✦</textPath>
      </text>
    </svg>
    <img src={stellarInk} alt="Stellar" className="seal-star" />
  </div>
)

const Arrow = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/** Cursor tipo Figma que arma el inicio. */
function Cursor() {
  return (
    <div id="b-cursor" aria-hidden="true">
      <span className="ring" />
      <svg width="22" height="24" viewBox="0 0 22 24" fill="none" className="drop-shadow-md">
        <path d="M2 2l7.5 19 2.6-7.6L20 11 2 2z" fill="#3a5aa5" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <span className="absolute left-4 top-5 whitespace-nowrap rounded-md rounded-tl-none bg-[#fbe9a0] px-2 py-0.5 text-[12px] font-bold text-[#3a5aa5] shadow">
        {ME.cursor}
      </span>
    </div>
  )
}

const ICONS = {
  web: "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01",
  app: "M8 2h8a2 2 0 012 2v16a2 2 0 01-2 2H8a2 2 0 01-2-2V4a2 2 0 012-2zM11 18h2",
  system: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  design: "M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.586 7.586M11 11a2 2 0 100-4 2 2 0 000 4z",
} as const

const reveal = (d = 0) => ({ "data-reveal": "", style: { "--d": d } as CSSProperties })

/** Letra por letra: cada letra salta cuando su sección aparece. */
function Letters({ text }: { text: string }) {
  return (
    <span className="nl" aria-label={text}>
      {[...text].map((ch, i) => (
        <span key={i} aria-hidden="true" style={{ "--i": i } as CSSProperties}>{ch === " " ? " " : ch}</span>
      ))}
    </span>
  )
}

/** Cifra que cuenta hacia arriba cuando entra en pantalla. Cuenta el último número del texto. */
function Stat({ n, label, d }: { n: string; label: string; d: number }) {
  const ref = useRef<HTMLLIElement>(null)
  const [text, setText] = useState(n)
  useEffect(() => {
    const m = [...n.matchAll(/\d[\d,]*\.?\d*/g)].pop()
    const el = ref.current
    if (!m || !el || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const raw = m[0]
    const target = parseFloat(raw.replace(/,/g, ""))
    const dec = raw.includes(".") ? raw.split(".")[1].length : 0
    const fmt = (v: number) => (raw.includes(",") ? v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) : v.toFixed(dec))
    const set = (v: number) => setText(n.slice(0, m.index) + fmt(v) + n.slice((m.index ?? 0) + raw.length))
    set(0)
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / 1400)
        set(target * (1 - Math.pow(1 - k, 3)))
        if (k < 1) requestAnimationFrame(tick)
        else set(target)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => io.disconnect()
  }, [n])
  return (
    <li ref={ref} {...reveal(d)} className="stat">
      <b>{text}</b>
      <span>{label}</span>
    </li>
  )
}

/** Video corto: se reproduce solo (sin sonido) cuando se ve y se pausa al salir. */
function Clip({ src, poster, label, vertical }: { src: string; poster: string; label: string; vertical?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) void v.play().catch(() => {}); else v.pause() }, { threshold: 0.4 })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return <video ref={ref} className={`clip ${vertical ? "vertical" : ""}`} src={src} poster={poster} muted loop playsInline controls preload="none" aria-label={label} />
}

/** Cinta que se desplaza sin parar. */
function Ticker({ flip = false }: { flip?: boolean }) {
  const row = [...TICKER, ...TICKER]
  return (
    <div className={`ticker ${flip ? "flip" : ""}`} aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((k) => (
          <ul key={k}>{row.map((t, i) => <li key={i}>{t}<i>✦</i></li>)}</ul>
        ))}
      </div>
    </div>
  )
}

const Doodles = () => (
  <div className="doodles" aria-hidden="true">
    <svg className="d1" viewBox="0 0 40 40"><path d="M20 2l4 14 14 4-14 4-4 14-4-14L2 20l14-4z" fill="#fbe9a0" /></svg>
    <svg className="d2" viewBox="0 0 60 20"><path d="M2 10q7-12 14 0t14 0 14 0 14 0" fill="none" stroke="#fbe9a0" strokeWidth="3" strokeLinecap="round" /></svg>
    <svg className="d3" viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="none" stroke="#f6f1e7" strokeWidth="3" strokeDasharray="5 6" /></svg>
    <svg className="d4" viewBox="0 0 40 40"><path d="M20 2l4 14 14 4-14 4-4 14-4-14L2 20l14-4z" fill="none" stroke="#f6f1e7" strokeWidth="2.5" /></svg>
  </div>
)

const YEAR = new Date().getFullYear()

function Quote() {
  const [x, y] = HERO.quote.split(HERO.quoteMark)
  return <>«{x}<span className="marker">{HERO.quoteMark}</span>{y}»</>
}

function BookQuote() {
  const [a, b] = BOOK.quote.split(BOOK.marked)
  return <>{a}<span className="marker">{BOOK.marked}</span>{b}</>
}

export default function App() {
  const [reading, setReading] = useState(false)
  useEffect(() => {
    // Espera a que carguen las letras: si no, el cursor mide tamaños que luego cambian.
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 250))]).then(startBuilder)
    // Scroll: barra de avance y parallax. Se escribe directo en los elementos (sin variables globales)
    // y el parallax solo se mueve mientras su sección está en pantalla.
    const bar = document.querySelector<HTMLElement>(".progress")
    const bgs = [...document.querySelectorAll<HTMLElement>(".proj-bg")]
    const visible = new Set<HTMLElement>()
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? visible.add(e.target as HTMLElement) : visible.delete(e.target as HTMLElement))), { rootMargin: "200px" })
    bgs.forEach((b) => io.observe(b.parentElement ?? b))
    const owner = new Map(bgs.map((b) => [b.parentElement as HTMLElement, b]))
    let raf = 0
    const frame = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - innerHeight
      if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`
      visible.forEach((sec) => {
        const bg = owner.get(sec)
        if (bg) bg.style.transform = `translateX(${scrollY * Number(bg.dataset.dir ?? -1) * 0.22}px)`
      })
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame) }
    frame()
    addEventListener("scroll", onScroll, { passive: true })
    return () => { removeEventListener("scroll", onScroll); io.disconnect(); cancelAnimationFrame(raf) }
  }, [])

  return (
    <>
      <Cursor />
      <div id="b-sel" aria-hidden="true" />
      <div className="progress" aria-hidden="true" />

      {/* Inicio: lo arma el cursor. Todo sobre mí. */}
      <section data-build className="hero-blue">
        <Doodles />
        <div className="wrap hero-grid">
          <div>
            <p data-b="fade" className="hero-where">● {HERO.where}</p>
            <h1 className="hero-name">
              <span data-b="type" className="block min-h-[0.9em]">{HERO.first}</span>
              <span data-b="type" className="hero-last block min-h-[0.9em]">{HERO.last}</span>
            </h1>
            <p data-b="fade" className="hero-quote"><Quote /></p>
            <p data-b="fade" className="hero-role">{HERO.role}</p>
            <ul className="hero-stickers">
              {BADGES.map((b, i) => (
                <li key={b.title} data-b="drop" className="sticker" style={{ rotate: `${[-2.5, 1.8, -1.2, 2.2][i % 4]}deg`, "--bd": `${i * 0.5}s` } as CSSProperties}>
                  <Icon name={b.logo} className="sm" />
                  <span>
                    <span className="num block">{b.label}</span>
                    {b.href ? <a href={b.href} target="_blank" rel="noreferrer">{b.title}</a> : b.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <figure data-b="pop" className="polaroid">
            <img src={retrato} alt="Óscar" />
            <figcaption>{HERO.caption}</figcaption>
          </figure>
        </div>
        <a href="#vida" className="hero-down" aria-label="Seguir bajando">↓</a>
      </section>

      <Ticker />

      {/* Un poco de mi vida (el libro) */}
      <section id="vida" className="sect">
        <div className="wrap">
          <div {...reveal()}>
            <Kicker>{BOOK.kicker}</Kicker>
            <h2 className="h2">{BOOK.title.replace("mi vida", "")}<span className="marker">mi vida</span></h2>
          </div>
          <div className="book">
            <article {...reveal(1)} className="card locked tape">
              <svg viewBox="0 0 24 24" width="44" height="44" className="mx-auto lock" aria-hidden="true">
                <rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
              <p className="num mt-3">{BOOK.locked.num}</p>
              <h3>{BOOK.locked.title}</h3>
              <p className="mt-1 text-sm">{BOOK.locked.note}</p>
            </article>
            <article {...reveal(2)} className="card tape quote-card">
              <p className="num">{BOOK.chapter.num} · {BOOK.chapter.title}</p>
              <p className="quote"><BookQuote /></p>
              <p className="quote-after">{BOOK.after}</p>
              <button type="button" onClick={() => setReading(true)} className="btn btn-solid mt-6">Leer el capítulo<Arrow /></button>
              <p className="quote-after mt-3">Cuando tenga tiempo, seguiré.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Lo que hago */}
      <section id="hago" className="sect hago">
        <div className="wrap">
          <div {...reveal()}>
            <Kicker>Lo que hago</Kicker>
            <h2 className="h2">Construyo <span className="marker">de todo</span></h2>
          </div>
          <ul className="svc mt-12">
            {SERVICES.map((s, i) => (
              <li key={s.title} {...reveal(i)} className="svc-item">
                <span className="svc-icon">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d={ICONS[s.icon]} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3>{s.title}</h3>
                <ul>{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
              </li>
            ))}
          </ul>
          <ol className="flow mt-16">
            {STEPS.map((s, i) => (
              <li key={s.title} {...reveal(i)}>
                <b>{String(i + 1).padStart(2, "0")}</b>
                <h3>{s.title}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Currículum: lo que sé hacer y credenciales */}
      <section id="cv" className="sect">
        <div className="wrap">
          <div {...reveal()}>
            <Kicker>Currículum</Kicker>
            <h2 className="h2">Lo que <span className="marker">sé hacer</span></h2>
            <a href={CV_FILE} download className="btn btn-solid mt-6">Descargar CV<svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true"><path d="M12 4v12m0 0l-5-5m5 5l5-5M5 20h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
          </div>
          <ul className="skills mt-12">
            {SKILLS.map((g, i) => (
              <li key={g.title} {...reveal(i % 3)} className="skill">
                <h3><i>{g.icon}</i>{g.title}</h3>
                <ul>
                  {g.items.map((t, k) => <li key={t} style={{ "--i": k } as CSSProperties}>{t}</li>)}
                </ul>
              </li>
            ))}
          </ul>

          <h3 {...reveal()} className="cred-title">Estudios</h3>
          {EDUCATION.map((e) => (
            <div key={e.school} {...reveal()} className="study">
              <p><b>Ingeniería en Informática</b> · {e.school}</p>
              <p>Cursando la carrera mientras construyo proyectos reales por mi cuenta: apps publicadas en las tiendas, sistemas para negocios y hackathons. Lo que aprendo en clase lo pruebo en el código, y lo que me falla en el código lo llevo a clase.</p>
            </div>
          ))}

          <h3 {...reveal()} className="cred-title">Logros y credenciales</h3>
          <ul className="creds">
            {CREDENTIALS.map((c, i) => (
              <li key={c.title} {...reveal(i)} className="cred">
                <Icon name={c.logo} className="lg" />
                <div>
                  <span className="num">{c.label}</span>
                  <b>{c.title}</b>
                  <small>{c.where}</small>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Ticker flip />

      {/* Proyectos: cada uno es una sección grande */}
      {PROJECTS.map((p, idx) => (
        <section key={p.name} id={idx === 0 ? "proyectos" : undefined} className={`proj ${idx % 2 === 0 ? "band-blue" : "proj-paper"}`}>
          <div className="proj-bg" aria-hidden="true" data-dir={idx % 2 ? 1 : -1}>
            {Array.from({ length: 6 }, () => p.name.toUpperCase()).join(" ")}
          </div>
          <div className="wrap relative">
            <div {...reveal()} className="proj-head">
              <span className="proj-num">{String(idx + 1).padStart(2, "0")}</span>
              <div>
                <p className="kicker">{p.kind}</p>
                <h2 className="proj-name">
                  <Letters text={p.name} />
                  {p.award && <span className="award">{p.award}</span>}
                  {p.note && <span className="award lost">{p.note}</span>}
                </h2>
                <p className="proj-tag">{p.tagline}</p>
              </div>
              <Icon name={p.name} className="xl" href={p.secret} />
            </div>

            <div className={`proj-body ${PHOTOS[p.name] ? "has-photos" : ""} ${idx % 2 ? "rev" : ""}`}>
              <div {...reveal(1)} className="proj-text">
                <p>{p.text}</p>
                {p.role && <p className="proj-role"><b>Mi rol</b> {p.role}</p>}
                <ul className="proj-chips">{p.chips.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                {p.link && <a href={p.link.href} target="_blank" rel="noreferrer" className="btn mt-7">{p.link.label}<Arrow /></a>}
              </div>
              {PHOTOS[p.name] && (
                <div {...reveal(2)} className="proj-photos">
                  {PHOTOS[p.name].map((ph, k) => (
                    <img key={ph.src} src={ph.src} alt={p.name} loading="lazy" decoding="async" className={ph.wide ? "wide" : ph.auto ? "auto" : ""} style={{ objectPosition: ph.pos, rotate: `${[-2, 2.2][k % 2]}deg`, "--fd": `${k * 0.9}s` } as CSSProperties} />
                  ))}
                </div>
              )}
            </div>

            {VIDEOS[p.name] && (
              <div {...reveal()} className="clip-wrap"><Clip src={VIDEOS[p.name].src} poster={VIDEOS[p.name].poster} vertical={VIDEOS[p.name].vertical} label={`Demo de ${p.name}`} /></div>
            )}

            {p.stats.length > 0 && (
              <ul className="proj-stats">
                {p.stats.map((s, k) => <Stat key={s.n} n={s.n} label={s.label} d={k} />)}
              </ul>
            )}

            {p.steps.length > 0 && (
              <ol className="proj-steps">
                {p.steps.map((s, k) => (
                  <li key={s.title} {...reveal(k)}><i>{k + 1}</i><h3>{s.title}</h3><p>{s.text}</p></li>
                ))}
              </ol>
            )}

            {p.rejects.length > 0 && (
              <ul className="rejects">
                {p.rejects.map((t, k) => <li key={t} {...reveal(k)}><span>✕</span>{t}</li>)}
              </ul>
            )}
          </div>
        </section>
      ))}

      {/* Embajador de Stellar */}
      <section className="ambassador">
        <div className="wrap amb-grid">
          <div className="amb-left">
            <Seal />
            <p {...reveal()}>Embajador de <span className="marker">Stellar</span></p>
          </div>
          <a {...reveal(1)} href="https://climb.oppialabs.com" target="_blank" rel="noreferrer" className="postcard" aria-label="Oppia Climb · Pura Vida Bootcamp">
            <img src={oppia} alt="Postal de Oppia Climb, Pura Vida Bootcamp, semana 1 de 6" loading="lazy" decoding="async" />
          </a>
        </div>
      </section>

      {/* Mi camino */}
      <section id="camino" className="sect">
        <div className="wrap">
          <div {...reveal()}>
            <Kicker>{PATH.kicker}</Kicker>
            <h2 className="h2">{PATH.title} <span className="marker">{PATH.titleMark}</span></h2>
            <p className="lead">{PATH.lead}</p>
          </div>
          <ol className="path">
            {PATH.steps.map((s, i) => (
              <li key={s.text} {...reveal(i % 3)} className={`path-step ${s.tone}`}>
                <span className="path-dot" />
                <span className="num">{s.when}</span>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Fracasos */}
      <section id="fracasos" className="sect">
        <div className="wrap">
          <div {...reveal()}>
            <Kicker>Sin maquillaje</Kicker>
            <h2 className="h2">Lo que me salió <span className="marker">mal</span></h2>
          </div>
          <ul className="mt-12 grid gap-6">
            {FAILURES.map((f, i) => (
              <li key={f.name} {...reveal(i)} className="card tape">
                <div className="flex items-center gap-5">
                  <Icon name={f.name} className="lg" />
                  <div><span className="text-sm font-bold opacity-75">{f.kind}</span><h3 className="text-4xl">{f.name}</h3></div>
                </div>
                <dl className="mt-6 grid gap-5 md:grid-cols-3">
                  <div><dt className="num">Qué hice</dt><dd className="mt-1">{f.what}</dd></div>
                  <div><dt className="num">Qué falló</dt><dd className="mt-1">{f.failed}</dd></div>
                  <div><dt className="num">Qué aprendí</dt><dd className="mt-1">{f.learned}</dd></div>
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Cierre */}
      <section className="wrap pb-6">
        <div {...reveal()} className="closing">
          <Doodles />
          <h2>¿Hacemos algo <span className="marker">juntos</span>?</h2>
          <div className="closing-btns">
            <a href="https://wa.me/50686644108" target="_blank" rel="noreferrer" className="btn">Escríbame por WhatsApp<Arrow /></a>
            <a href={CV_FILE} download className="btn">Descargar CV</a>
          </div>
        </div>
      </section>

      {reading && <Suspense fallback={<div className="reader reader-wait">Abriendo…</div>}><Chapter onClose={() => setReading(false)} /></Suspense>}
      <footer className="wrap foot">
        <p>© {YEAR} {ME.name}</p>
        <button type="button" className="font-bold hover:underline" onClick={() => { window.scrollTo(0, 0); location.reload() }}>
          Ver cómo se arma otra vez ↺
        </button>
      </footer>
    </>
  )
}

function Kicker({ children }: { children: ReactNode }) {
  return <p className="kicker">{children}</p>
}
