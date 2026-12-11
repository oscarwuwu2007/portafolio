/**
 * "La página se arma sola": un cursor tipo Figma recorre cada sección y va colocando sus piezas.
 *
 * Cómo marcar una pieza en el HTML:
 *   data-b="frame"  dibuja un recuadro de selección que crece hasta su tamaño y la muestra
 *   data-b="pop"    el cursor hace clic y la pieza aparece
 *   data-b="type"   el cursor escribe el texto letra por letra
 *   data-b="drop"   el cursor trae la pieza arrastrada hasta su lugar
 *   data-b="fade"   aparece sola, sin cursor (detalles chicos)
 * Cada <section data-build> se arma cuando entra en pantalla, en el orden del HTML.
 */

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

let cursor: HTMLElement
let sel: HTMLElement
let pos = { x: 0, y: 0 }
let queue = Promise.resolve()
let pending = 0

/** Si hay secciones esperando (la persona bajó rápido), todo va más rápido. */
const speed = () => (pending > 1 ? 0.3 : 0.5)

function page(el: Element) {
  const r = el.getBoundingClientRect()
  return { x: r.left + window.scrollX, y: r.top + window.scrollY, w: r.width, h: r.height }
}

async function moveTo(x: number, y: number, ms = 380) {
  const d = Math.round(ms * speed())
  cursor.style.transition = `transform ${d}ms cubic-bezier(.22,1,.36,1), opacity .25s`
  cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`
  pos = { x, y }
  await wait(d)
}

async function click() {
  cursor.classList.remove("clicking")
  void cursor.offsetWidth
  cursor.classList.add("clicking")
  await wait(110 * speed())
}

function select(el: Element, show = true) {
  const r = page(el)
  sel.style.transition = "none"
  Object.assign(sel.style, { left: `${r.x}px`, top: `${r.y}px`, width: `${r.w}px`, height: `${r.h}px` })
  sel.classList.toggle("on", show)
}

/** Punto donde "agarra" el cursor: un poco a la izquierda del centro, nunca fuera de la pieza. */
function grip(el: Element) {
  const r = page(el)
  return { x: r.x + Math.min(r.w * 0.45, 140), y: r.y + Math.min(r.h * 0.55, 60) }
}

async function frame(el: HTMLElement) {
  const r = page(el)
  await moveTo(r.x, r.y, 320)
  await click()
  Object.assign(sel.style, { transition: "none", left: `${r.x}px`, top: `${r.y}px`, width: "0px", height: "0px" })
  sel.classList.add("on")
  void sel.offsetWidth
  const d = Math.round(420 * speed())
  sel.style.transition = `width ${d}ms cubic-bezier(.22,1,.36,1), height ${d}ms cubic-bezier(.22,1,.36,1)`
  Object.assign(sel.style, { width: `${r.w}px`, height: `${r.h}px` })
  moveTo(r.x + r.w, r.y + r.h, 420)
  await wait(d)
  el.classList.add("built")
  await wait(120 * speed())
}

async function pop(el: HTMLElement) {
  const g = grip(el)
  await moveTo(g.x, g.y, 300)
  select(el)
  await click()
  el.classList.add("built")
  await wait(140 * speed())
}

async function type(el: HTMLElement) {
  const text = el.dataset.text ?? el.textContent ?? ""
  el.dataset.text = text
  const r = page(el)
  await moveTo(r.x + 6, r.y + 18, 320)
  select(el)
  await click()
  el.textContent = ""
  el.classList.add("built", "typing")
  const step = Math.max(8, Math.round(900 / text.length)) * speed()
  for (let i = 1; i <= text.length; i++) {
    el.textContent = text.slice(0, i)
    if (i % 3 === 0 || i === text.length) {
      select(el)
      // El cursor sigue la última letra escrita.
      const node = el.firstChild
      if (node) {
        const range = document.createRange()
        range.setStart(node, i - 1)
        range.setEnd(node, i)
        const c = range.getBoundingClientRect()
        pos = { x: c.right + window.scrollX + 4, y: c.top + window.scrollY + c.height * 0.6 }
        cursor.style.transition = "transform 90ms linear"
        cursor.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      }
    }
    await wait(step)
  }
  el.classList.remove("typing")
}

async function drop(el: HTMLElement) {
  const g = grip(el)
  // La pieza sale de donde está el cursor y viaja pegada a él.
  const dx = pos.x - g.x
  const dy = pos.y - g.y
  el.style.transition = "none"
  el.style.transform = `translate(${dx}px, ${dy}px) rotate(-3deg) scale(.96)`
  el.classList.add("built", "dragging")
  void el.offsetWidth
  const d = Math.round(420 * speed())
  el.style.transition = `transform ${d}ms cubic-bezier(.22,1,.36,1), box-shadow ${d}ms`
  el.style.transform = ""
  await click()
  await moveTo(g.x, g.y, 420)
  el.classList.remove("dragging")
  select(el)
  await wait(100 * speed())
  el.style.transition = ""
}

function inView(el: Element) {
  const r = el.getBoundingClientRect()
  return r.bottom > 0 && r.top < window.innerHeight
}

async function buildSection(section: HTMLElement) {
  const parts = [...section.querySelectorAll<HTMLElement>("[data-b]")]
  cursor.classList.add("on")
  for (const el of parts) {
    // Si la persona ya pasó esta sección (o hay otra esperando que ya se ve), se completa al instante.
    if (!inView(section) || (pending > 1 && !inView(el))) {
      parts.forEach((p) => p.classList.add("built"))
      break
    }
    const kind = el.dataset.b
    if (kind === "frame") await frame(el)
    else if (kind === "pop") await pop(el)
    else if (kind === "type") await type(el)
    else if (kind === "drop") await drop(el)
    else {
      el.classList.add("built")
      await wait(60 * speed())
    }
  }
  sel.classList.remove("on")
}

function finishAll() {
  document.querySelectorAll<HTMLElement>("[data-b]").forEach((el) => el.classList.add("built"))
}

let started = false

/** Secciones tranquilas: aparecen suave al bajar, sin cursor. */
function startReveal() {
  const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]")]
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        io.unobserve(e.target)
        e.target.classList.add("shown")
      }
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
  )
  els.forEach((el) => io.observe(el))
}

export function startBuilder() {
  if (started) return
  started = true
  startReveal()
  if ("scrollRestoration" in history) history.scrollRestoration = "manual"
  if (!document.documentElement.classList.contains("js-build")) return finishAll()
  cursor = document.getElementById("b-cursor")!
  sel = document.getElementById("b-sel")!

  // Arranca desde abajo a la derecha, como si alguien entrara a trabajar.
  pos = { x: window.innerWidth * 0.8, y: window.scrollY + window.innerHeight * 0.85 }
  cursor.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`

  const sections = [...document.querySelectorAll<HTMLElement>("[data-build]")]
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        io.unobserve(e.target)
        pending++
        queue = queue.then(async () => {
          await buildSection(e.target as HTMLElement)
          pending--
          if (pending === 0) {
            await wait(500)
            if (pending === 0) cursor.classList.remove("on")
          }
        })
      }
    },
    { threshold: 0.2 },
  )
  sections.forEach((s) => io.observe(s))
}
