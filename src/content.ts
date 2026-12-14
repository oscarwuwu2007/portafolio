/**
 * Todo el texto del portafolio vive aquí. Edite este archivo y la página
 * (y la animación del cursor) se ajustan solas.
 */
export const ME = {
  name: "Óscar Wu",
  /** Etiqueta que lleva el cursor mientras arma la página. */
  cursor: "oscar",
  email: "hola@oscarwu.com", // relleno: cambiar por el correo real
}

export const HERO = {
  where: "Costa Rica",
  first: "JUNHAO",
  last: "WU",
  /** La frase grande del inicio. quoteMark es la parte resaltada. */
  quote: "Empecé sin saber nada y hoy hago apps que la gente usa de verdad. Esto apenas empieza, mae.",
  quoteMark: "Esto apenas empieza",
  role: "Full stack · Diseño de UI · 19 años",
  caption: "Junhao, 19",
}

/** Mi camino: de cero a la NASA. Solo hitos reales; sin fecha cuando no la sé. */
export const PATH = {
  kicker: "Mi camino",
  title: "De cero a la",
  titleMark: "NASA",
  lead: "Fallé antes de acertar.",
  steps: [
    { when: "Al inicio", text: "Mis primeros tres proyectos fracasan. Sigo.", tone: "fail" },
    { when: "Después", text: "Recallyah, rehecha desde cero, llega a App Store y Google Play.", tone: "win" },
    { when: "NASA", text: "2.º lugar en el Space Apps Challenge con Afterglow.", tone: "win" },
    { when: "Pura Vida", text: "Top 3 en el Hackathon con Arca.", tone: "win" },
    { when: "Hoy", text: "Embajador de Stellar. Y sigo construyendo.", tone: "now" },
  ],
}

/** Momentos: enlaces a mis publicaciones de Instagram. */
export const MOMENTS = {
  kicker: "Fuera del código",
  title: "Momentos",
  items: [
    { label: "NASA Space Apps", text: "El día que quedamos de 2.º lugar.", href: "https://www.instagram.com/p/DgHZOPjEXDF/", photo: "nasa" },
    { label: "ULACIT", text: "Charla de Dojo Coding: visita a la universidad.", href: "https://www.instagram.com/reel/De76KcxOJsy/", photo: "" },
  ],
}

/** Sellos de logros del inicio. logo = nombre del ícono (ver LOGOS en App.tsx). */
export const BADGES = [
  { label: "2.º lugar", title: "NASA Space Apps", logo: "Afterglow", href: "https://afterglow.work/" },
  { label: "Top 3", title: "Arca · Pura Vida Hackathon", logo: "Arca", href: "https://github.com/Project-A-R-C-A/arca_public" },
  { label: "Embajador", title: "Stellar", logo: "Stellar", href: "" },
  { label: "Publicada", title: "Recallyah · App Store", logo: "Recallyah", href: "" },
]

/** Cinta que se desplaza entre secciones. */
export const TICKER = ["NASA Space Apps · 2.º lugar", "Arca · Top 3", "Embajador de Stellar", "DEV3PACK Hackathon", "Recallyah en las tiendas", "19 años", "Costa Rica"]

/** El libro «Un poco de mi vida»: capítulo 1 cerrado, capítulo 2 abierto. */
export const BOOK = {
  kicker: "Un libro corto",
  title: "Un poco de mi vida",
  lead: "Empieza en el capítulo 2. El 1 sigue cerrado hasta que esté listo.",
  locked: { num: "Capítulo 1", title: "Vida personal", note: "Bloqueado" },
  chapter: { num: "Capítulo 2", title: "Cómo empezó Recallyah" },
  quote: "Los primeros tres proyectos que hice fueron un rotundo fracaso.",
  marked: "rotundo fracaso",
  after: "Así empecé.",
  /** Enlace al libro completo. Dejar vacío si todavía no está publicado. */
  href: "",
  cta: "Leer el capítulo 2",
}

/** Lo que hago: cada servicio con lo que incluye. icon: ver ICONS en App.tsx. */
export const SERVICES = [
  {
    icon: "web",
    title: "Sitios y landings",
    text: "Páginas rápidas y claras que explican su negocio y convierten visitas en clientes.",
    items: ["Diseño a la medida", "Listas para celular", "Formularios y WhatsApp"],
  },
  {
    icon: "app",
    title: "Apps móviles",
    text: "Apps para iOS y Android con una sola base de código, publicadas en las tiendas.",
    items: ["App Store y Google Play", "Notificaciones", "Pagos y suscripciones"],
  },
  {
    icon: "system",
    title: "Sistemas a la medida",
    text: "Herramientas internas que ordenan su operación: ventas, inventario, clientes.",
    items: ["Puntos de venta", "Paneles y reportes", "Roles y permisos"],
  },
  {
    icon: "design",
    title: "Diseño de producto",
    text: "Pantallas que la gente entiende a la primera, probadas antes de programar.",
    items: ["Prototipos navegables", "Identidad visual", "Pruebas con usuarios"],
  },
] as const

/**
 * Proyectos: cada uno es una sección grande (en este orden).
 * Poco texto a propósito: una frase, cifras, etiquetas.
 */
export const PROJECTS = [
  {
    name: "Afterglow",
    secret: "https://afterglow.work/" as string | null,
    kind: "NASA Space Apps Challenge",
    tagline: "A la caza del Planeta Nueve.",
    award: "2.º lugar",
    note: "",
    text: "Buscamos un planeta escondido en imágenes infrarrojas reales de la NASA y lo comprobamos contra Gaia.",
    stats: [
      { n: "10.24″", label: "movimiento medido de la estrella de Barnard. Gaia: 10.27″" },
      { n: "1 de 2,310", label: "estrellas cambió" },
      { n: "0", label: "falsas alarmas en 47 campos" },
      { n: "5,040", label: "planetas falsos para probar el detector" },
    ],
    steps: [] as { title: string; text: string }[],
    rejects: [] as string[],
    chips: ["Datos de la NASA", "SPHEREx", "Gaia", "Web"],
    role: "Con José",
    link: { label: "afterglow.work", href: "https://afterglow.work/" },
  },
  {
    name: "Arca",
    secret: "https://github.com/Project-A-R-C-A/arca_public" as string | null,
    kind: "Pura Vida Hackathon 2026 · Stellar",
    tagline: "Dinero con reglas, en Stellar.",
    award: "Top 3",
    note: "",
    text: "Un contrato que revisa cada pago antes de hacerlo y solo paga si cumple todas las reglas.",
    stats: [
      { n: "34", label: "pruebas del contrato" },
      { n: "4", label: "motivos de rechazo automático" },
      { n: "ES · EN", label: "dos idiomas" },
    ],
    steps: [
      { title: "Solicitud", text: "proveedor, línea, monto" },
      { title: "Contrato", text: "revisa las reglas" },
      { title: "Aprobación", text: "firma del revisor" },
      { title: "Pago", text: "directo al proveedor" },
    ],
    rejects: ["Proveedor no autorizado", "Sin saldo en la línea", "Fuera de plazo", "Factura repetida"],
    chips: ["Stellar", "Soroban · Rust", "Next.js", "TypeScript"],
    role: "Diseño, full stack e IA",
    link: { label: "Ver la app", href: "https://arca-three-psi.vercel.app/" },
  },
  {
    name: "Vyxa",
    secret: null as string | null,
    kind: "Supermercados de Costa Rica",
    tagline: "El súper entero en una pantalla.",
    award: "",
    note: "",
    text: "Caja, inventario y factura electrónica, con turnos y PIN para cuidar el efectivo.",
    stats: [] as { n: string; label: string }[],
    steps: [] as { title: string; text: string }[],
    rejects: [] as string[],
    chips: ["Turnos y PIN", "Inventario", "Factura electrónica", "Tienda en línea", "Varios negocios", "PWA", "NestJS", "React"],
    role: "",
    link: { label: "Ver el sitio", href: "https://vyxa.org/" },
  },
  {
    name: "Mako",
    secret: "https://github.com/oscarwuwu2007/MAKO" as string | null,
    kind: "DEV3PACK Global Hackathon",
    tagline: "Usted pide. Los agentes consiguen.",
    award: "",
    note: "No ganamos.",
    text: "Un equipo de agentes de IA que busca proveedores, compara, negocia y ejecuta por usted.",
    stats: [] as { n: string; label: string }[],
    steps: [] as { title: string; text: string }[],
    rejects: [] as string[],
    chips: ["Agentes de IA", "Next.js", "FastAPI", "PostgreSQL", "Firecrawl", "ElevenLabs", "USDC"],
    role: "",
    link: { label: "Ver el repo", href: "https://github.com/oscarwuwu2007/MAKO" },
  },
  {
    name: "GCM Consultoría",
    secret: "https://gcm-consultoria.vercel.app/" as string | null,
    kind: "Sitio corporativo",
    tagline: "Talento humano, bien presentado.",
    award: "",
    note: "",
    text: "El sitio de una consultora de talento humano: servicios, eventos y bolsa de empleo.",
    stats: [] as { n: string; label: string }[],
    steps: [] as { title: string; text: string }[],
    rejects: [] as string[],
    chips: ["Sitio web", "Diseño", "Bolsa de empleo"],
    role: "",
    link: { label: "Ver el sitio", href: "https://gcm-consultoria.vercel.app/" },
  },

]

/** Lo que me salió mal: se cuenta con honestidad. */
export const FAILURES = [
  {
    name: "Recallyah",
    kind: "App y panel para gimnasios",
    what: "Construí una app con rachas y ligas, y un panel para que el gimnasio manejara clientes, clases y cobros.",
    failed: "No logré conectar con la gente de los gimnasios: el producto funcionaba, pero no llegó a quienes lo iban a usar.",
    learned: "Hablar con los dueños y clientes antes de construir, no después.",
  },
]

export const STEPS = [
  { title: "Escucho", text: "Entiendo su negocio y qué necesita resolver." },
  { title: "Diseño", text: "Le muestro cómo se verá antes de escribir código." },
  { title: "Construyo", text: "Avances cada semana, para que vea todo funcionando." },
  { title: "Acompaño", text: "Publico, mido y mejoro con usted." },
]

/** Lo que sé hacer (currículum). Solo tecnologías que he usado de verdad en mis proyectos. */
export const SKILLS = [
  { icon: "{ }", title: "Lenguajes", items: ["TypeScript", "JavaScript", "Python", "Rust", "SQL", "HTML y CSS"] },
  { icon: "◧", title: "Front-end", items: ["React", "Next.js", "Vite", "Tailwind CSS", "Motion", "GSAP", "Three.js", "Zustand", "TanStack Query", "Zod"] },
  { icon: "⚙", title: "Back-end", items: ["NestJS", "FastAPI", "Node.js", "Prisma", "SQLAlchemy", "Auth.js", "APIs REST"] },
  { icon: "▤", title: "Datos", items: ["PostgreSQL", "MySQL", "SQLite"] },
  { icon: "⬡", title: "Blockchain", items: ["Stellar", "Soroban (Rust)", "Stellar SDK", "USDC"] },
  { icon: "▯", title: "Móvil", items: ["Expo", "React Native", "EAS", "App Store", "Google Play", "PWA"] },
  { icon: "✦", title: "IA", items: ["Agentes de IA", "Gemini", "ElevenLabs", "Firecrawl", "Voz clonada (XTTS)"] },
  { icon: "✎", title: "Diseño de UI", items: ["Interfaces", "Sistemas de diseño", "Prototipos", "Identidad visual", "Animación y video (Remotion)"] },
  { icon: "⚒", title: "Herramientas", items: ["Git y GitHub", "Docker", "Vercel", "Playwright", "pytest"] },
]

/** Credenciales y logros. logo = nombre del ícono (ver LOGOS en App.tsx). */
export const CREDENTIALS = [
  { label: "2.º lugar", title: "NASA Space Apps Challenge", where: "San José · Afterglow", logo: "Afterglow" },
  { label: "Top 3", title: "Pura Vida Hackathon 2026", where: "Arca · Stellar", logo: "Arca" },
  { label: "Embajador", title: "Stellar", where: "Comunidad", logo: "Stellar" },
  { label: "Hackathon", title: "DEV3PACK Global", where: "San José · Mako", logo: "Mako" },
]

/** Educación (currículum). */
export const EDUCATION = [
  { school: "Universidad Hispanoamericana", degree: "Ingeniería en Informática", status: "Cursando" },
]

/** PDF del currículum (se genera desde public/cv.html). */
export const CV_FILE = "/Oscar-Wu-CV.pdf"
