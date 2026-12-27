/**
 * Single source of truth for Daniel Lopez Luis's lifesheet.
 * Edit paragraphs, margin notes, or index entries here.
 */

export const META = {
  name: 'Daniel Lopez Luis',
  email: 'daniellopezluis@gmail.com',
  linkedin: 'https://www.linkedin.com/in/daniellopezl/',
  cvPdf: {
    en: './daniel_lopez_cv.pdf',
    es: './daniel_lopez_cv_es.pdf',
  },
  location: {
    en: 'Madrid, Spain',
    es: 'Madrid, España',
  },
};

export const UI = {
  en: {
    role: 'Senior Frontend Engineer · Madrid',
    indexHeading: 'Timeline',
    copyEmail: 'copy email',
    copied: 'copied',
    cvPdf: 'cv (pdf)',
    closeNote: 'close',
    notFoundTitle: '404 — nothing here.',
    notFoundBody:
      'I spent over a year making 404s disappear at The Knot Worldwide. Let’s pretend you never saw this one.',
    notFoundBack: 'back to start',
  },
  es: {
    role: 'Senior Frontend Engineer · Madrid',
    indexHeading: 'Trayectoria',
    copyEmail: 'copiar email',
    copied: 'copiado',
    cvPdf: 'cv (pdf)',
    closeNote: 'cerrar',
    notFoundTitle: '404 — aquí no hay nada.',
    notFoundBody:
      'Pasé más de un año haciendo desaparecer los 404 en The Knot Worldwide. Hagamos como que este tampoco existió.',
    notFoundBack: 'volver al inicio',
  },
};

/**
 * Essay paragraphs.
 * Inline tokens use the syntax {noteId:visible text} to bind directly to NOTES[noteId].
 */
export const ESSAY = {
  en: {
    greeting: 'Hi, I’m Daniel.',
    lead: 'Trying to convince computers to make our life easier.',
    paragraphs: [
      'I’m a Senior Frontend Engineer based in Madrid, currently part of the {deel:Engage Performance team at Deel}. Most of my impact isn’t just the code I ship—it’s acting as a bridge between product, leadership, and engineering, and quietly smoothing out workflows so the team can deliver solid software without fighting their own tools.',
      'Before Deel, I spent a year on the Growth team at {tkww:The Knot Worldwide}—shipping features like the style quiz and quietly making 404s disappear. Before that, nearly three years at {thoughtworks:Thoughtworks} turned me into an unrepentant XP evangelist: TDD, CI/CD, Infrastructure as Code, and the conviction that short feedback loops beat heroics every time.',
      '{earlier:Earlier chapters} took me through eCommerce search, enterprise analytics, digital transformation, and even Developer Relations talking shop with CTOs. All of it started back in Caracas studying {usb:Electronic Engineering & CS}, spending long hours in physics and electronics labs—and teaching Computer Science on the side.',
      'Away from the keyboard, I’m usually somewhere between {offline:fitness, music, tech, and AI}—training, tinkering with sound and gear, and poking at whatever new model or tool claims to reinvent the wheel.',
      'I love meeting new people, so if any of this sparks a question, say hi.',
    ],
  },
  es: {
    greeting: 'Hola, soy Daniel.',
    lead: 'Intentando convencer a los ordenadores de hacernos la vida más fácil.',
    paragraphs: [
      'Soy Senior Frontend Engineer en Madrid, actualmente en el equipo de {deel:Engage Performance en Deel}. Gran parte de mi impacto va más allá del código: sirvo de puente entre producto, liderazgo e ingeniería, y busco pulir los flujos de trabajo para que el equipo entregue buen software sin pelearse con sus propias herramientas.',
      'Antes de Deel pasé un año en el equipo de Growth en {tkww:The Knot Worldwide}, impulsando experiencias como el style quiz y haciendo desaparecer los 404. Antes de eso, casi tres años en {thoughtworks:Thoughtworks} me convirtieron en evangelista de XP: TDD, CI/CD, Infraestructura como Código y la certeza de que los ciclos cortos siempre ganan a las heroicidades.',
      '{earlier:Etapas anteriores} me llevaron por búsqueda en eCommerce, analítica empresarial, transformación digital e incluso Developer Relations charlando con CTOs. Todo empezó en Caracas estudiando {usb:Ingeniería Electrónica y Computación}, entre largas horas de laboratorios de física y electrónica, y dando clases de Computación.',
      'Lejos del teclado suelo andar entre {offline:fitness, música, tecnología e IA}: entrenando, cacharreando con sonido y equipo, y probando el último modelo o herramienta que promete reinventar la rueda.',
      'Me encanta conocer gente nueva, así que si algo de esto te genera curiosidad, escríbeme.',
    ],
  },
};

/**
 * Margin notes linked to inline essay tokens & timeline rows.
 */
export const NOTES = {
  deel: {
    label: '01',
    period: { en: 'Oct 2024 — Present', es: 'Oct 2024 — Actualidad' },
    title: 'Deel · Engage Performance',
    role: 'Senior Frontend Engineer',
    body: {
      en: 'Leading frontend reference on Deel’s performance & talent suite. Focused on bridging product, leadership, and engineering while raising workflow standards so teammates ship cleanly and unburdened.',
      es: 'Referente técnico frontend en la suite de rendimiento y talento de Deel. Enfocado en alinear producto, liderazgo e ingeniería y mejorar los flujos de trabajo para entregar código con criterio.',
    },
    meta: 'React · TypeScript · Frontend Architecture · Team Workflows',
  },
  tkww: {
    label: '02',
    period: { en: 'Aug 2023 — Oct 2024', es: 'Ago 2023 — Oct 2024' },
    title: 'The Knot Worldwide · Growth',
    role: 'Senior Frontend Engineer',
    body: {
      en: 'Key member of the Growth team across The Knot brand—owning high-engagement flows like the style quiz, hardening routing & reliability, and mentoring engineers on frontend standards.',
      es: 'Parte del equipo de Growth en The Knot: desarrollo de flujos de alto impacto como el style quiz, mejora de enrutado y fiabilidad, y mentoría en estándares frontend.',
    },
    meta: 'React · Next.js · TypeScript · Sass · AWS · Jenkins · Honeybadger',
  },
  thoughtworks: {
    label: '03',
    period: { en: 'Sep 2020 — Jun 2023', es: 'Sep 2020 — Jun 2023' },
    title: 'Thoughtworks',
    role: 'Software Engineer',
    body: {
      en: 'Led cross-functional product teams and mentored engineers under Extreme Programming: TDD, pairing, CI/CD, and Infrastructure as Code across frontend, backend, and cloud.',
      es: 'Liderazgo técnico en equipos multidisciplinares y mentoría bajo Extreme Programming: TDD, pair programming, CI/CD e Infraestructura como Código entre frontend, backend y cloud.',
    },
    meta: 'TypeScript · React · Next.js · Node.js · NestJS · Python · Scala · AWS · Terraform · Docker · Datadog',
  },
  earlier: {
    label: '04',
    period: { en: '2016 — 2020', es: '2016 — 2020' },
    title: 'Buyviu · PredictX · EpicLabs · source{d}',
    role: { en: 'Software, Frontend & DevRel', es: 'Software, Frontend y DevRel' },
    body: {
      en: 'Buyviu (2019–20, flat XP team with TBD, TDD, React, Python/Django, Kotlin, AWS) · PredictX (2018–19, analytics UI) · EpicLabs (2017–18, Agile frontend) · source{d} (2016–17, DevRel with CTOs & 16M+ GitHub repos).',
      es: 'Buyviu (2019–20, equipo plano XP con TBD, TDD, React, Python/Django, Kotlin, AWS) · PredictX (2018–19, analítica) · EpicLabs (2017–18, frontend ágil) · source{d} (2016–17, DevRel con CTOs y análisis de +16M repos).',
    },
    meta: 'React · Angular · Python · Django · Kotlin · Node.js · Terraform · Docker',
  },
  usb: {
    label: '05',
    period: { en: '2008 — 2015', es: '2008 — 2015' },
    title: 'Universidad Simón Bolívar',
    role: {
      en: 'B.Sc. Electronic Engineering & CS · Teaching Assistant',
      es: 'Ing. Electrónica y Computación · Auxiliar Docente',
    },
    body: {
      en: 'Trained in Sartenejas (Caracas) with a rigorous experimental foundation across physics, circuits, electromagnetism, digital systems, and signal labs—while spending 2.5+ years teaching undergraduate CS labs.',
      es: 'Formación en Sartenejas (Caracas) con una base experimental exigente en laboratorios de física, circuitos, electromagnetismo, sistemas digitales y señales, además de 2.5+ años enseñando laboratorios de Computación.',
    },
    meta: 'Physics & Electronics Labs · Circuits · Digital Systems · CS Teaching',
  },
  offline: {
    label: '06',
    period: { en: 'Ongoing', es: 'Siempre' },
    title: { en: 'Beyond the IDE', es: 'Fuera del editor' },
    body: {
      en: 'Staying consistent with training, dialing in guitar tones and audio gear, and experimenting with practical AI and sharp developer tools—always up for a chat on any of them.',
      es: 'Constancia entrenando, cacharreando con guitarras y equipo de audio, y experimentando con IA práctica y herramientas bien diseñadas — siempre dispuesto a charlar sobre cualquiera de ellas.',
    },
    meta: 'Fitness · Music · Tech · AI · Spanish (Native) · English (Pro)',
  },
};

/**
 * Compact scannable timeline below the essay (spotlight + summary).
 */
export const TIMELINE = [
  {
    noteId: 'deel',
    years: { en: '2024 — now', es: '2024 — hoy' },
    org: 'Deel',
    role: { en: 'Senior Frontend Engineer · Engage Performance', es: 'Senior Frontend Engineer · Engage Performance' },
  },
  {
    noteId: 'tkww',
    years: { en: '2023 — 2024', es: '2023 — 2024' },
    org: 'The Knot Worldwide',
    role: { en: 'Senior Frontend Engineer · Growth', es: 'Senior Frontend Engineer · Growth' },
  },
  {
    noteId: 'thoughtworks',
    years: { en: '2020 — 2023', es: '2020 — 2023' },
    org: 'Thoughtworks',
    role: { en: 'Software Engineer · XP & Cloud', es: 'Software Engineer · XP y Cloud' },
  },
  {
    noteId: 'earlier',
    years: { en: '2016 — 2020', es: '2016 — 2020' },
    org: 'Buyviu · PredictX · EpicLabs · source{d}',
    role: { en: 'Full-Stack, Frontend & DevRel', es: 'Full-Stack, Frontend y DevRel' },
  },
  {
    noteId: 'usb',
    years: { en: '2008 — 2015', es: '2008 — 2015' },
    org: 'Universidad Simón Bolívar',
    role: { en: 'Electronics Engineering · Physics & Electronics Labs · CS TA', es: 'Ing. Electrónica · Labs de Física y Electrónica · Docencia' },
  },
];
