/* ===== December events: edit here =====
   Every text field has a Spanish (es) and an English (en) version.
   Add the Luma url once an event is published: it shows "Registration open".
   Special tracks: "invite" renders as a wrapped gift, "mystery" as a ??? board.
   Leave start/end out when the time isn't public yet. */
const YEAR = 2026, MONTH = 11; // December (0 = January)

const EVENTS = [
  { day: 3, start: "18:30", end: "20:30", track: "builders",
    format: { es: "Café de IA", en: "AI Coffee" },
    title:  { es: "Café de IA: lo que aprendimos en 2026", en: "AI Coffee: what we learned in 2026" },
    place:  { es: "San Salvador, por confirmar", en: "San Salvador, venue TBC" },
    desc:   { es: "Una charla sin prisa para repasar las herramientas, modelos y proyectos que marcaron el año. Traé tus preguntas y tu taza.",
              en: "An unhurried chat about the tools, models and projects that defined the year. Bring your questions and your mug." } },

  { day: 4, start: "14:00", end: "20:00", track: "community",
    url: "https://luma.com/73aid94z",
    format: { es: "Cowork", en: "Cowork" },
    title:  { es: "??? Cowork", en: "??? Cowork" },
    place:  { es: "La Biblioteca Café, Presidente Plaza, San Salvador", en: "La Biblioteca Café, Presidente Plaza, San Salvador" },
    desc:   { es: "Una tarde de cowork con la comunidad de Ai Labs. Traé tu laptop y lo que estés construyendo. Lo demás es ???",
              en: "An afternoon of coworking with the Ai Labs community. Bring your laptop and whatever you're building. The rest is ???" } },

  { day: 5, start: "09:00", end: "13:00", track: "builders",
    format: { es: "Lab", en: "Lab" },
    title:  { es: "Lab: tu primer agente con Claude", en: "Lab: your first agent with Claude" },
    place:  { es: "San Salvador, por confirmar", en: "San Salvador, venue TBC" },
    desc:   { es: "Cuatro horas con la laptop abierta. Salís con un agente funcionando que resuelve una tarea real de tu trabajo.",
              en: "Four hours, laptop open. You leave with a working agent that handles a real task from your job." } },

  { day: 10, start: "16:00", end: "20:00", track: "builders",
    url: "https://luma.com/supabase-builder-day-san-salvador",
    format: { es: "Builder Day", en: "Builder Day" },
    title:  { es: "Supabase Builder Day: San Salvador × Codex Community", en: "Supabase Builder Day: San Salvador × Codex Community" },
    place:  { es: "Universidad Evangélica de El Salvador, Aula Magna (edificio 4, nivel 1)",
              en: "Universidad Evangélica de El Salvador, Aula Magna (building 4, level 1)" },
    desc:   { es: "Un día, 14 ciudades y 90 minutos para construir, lanzar y ganar. Builders de todo el mundo enfrentan el mismo reto, y los mejores proyectos de San Salvador pasan a la final global. Cupos limitados.",
              en: "One day, 14 cities and 90 minutes to build, ship and win. Builders around the world take on the same challenge, and the best projects from San Salvador go on to the global final. Limited spots." } },

  { day: 12, track: "mystery",
    format: { es: "Sorpresa", en: "Surprise" },
    title:  { es: "???", en: "???" },
    place:  { es: "???", en: "???" },
    desc:   { es: "Algo se está cocinando para el 12. Todavía no podemos contar nada: seguinos en Luma y sé de los primeros en enterarte.",
              en: "Something is cooking for the 12th. We can't say anything yet: follow us on Luma and be among the first to know." } },

  { day: 17, track: "invite",
    format: { es: "Por invitación", en: "Invite only" },
    title:  { es: "Evento por invitación", en: "Invite-only event" },
    place:  { es: "Te lo contamos en la invitación", en: "Shared in your invitation" },
    desc:   { es: "Un regalo que todavía está envuelto. Es un encuentro privado: si te toca, te llega la invitación con todos los detalles.",
              en: "A gift that's still wrapped. It's a private gathering: if it's for you, the invitation arrives with all the details." } },

  { day: 15, start: "17:00", end: "19:00", track: "teams",
    format: { es: "Masterclass", en: "Masterclass" },
    title:  { es: "Masterclass: automatizá el cierre de año", en: "Masterclass: automate your year-end close" },
    place:  { es: "En línea", en: "Online" },
    desc:   { es: "Reportes, conciliaciones y correos de fin de año. Te mostramos paso a paso cómo automatizarlos con herramientas que tu equipo ya usa.",
              en: "Reports, reconciliations and year-end emails. We show you step by step how to automate them with tools your team already uses." } },

  { day: 18, start: "18:00", end: "21:00", track: "builders",
    url: "https://luma.com/h4eno9db",
    format: { es: "Build Night", en: "Build Night" },
    title:  { es: "ElevenCreative Build Night", en: "ElevenCreative Build Night" },
    place:  { es: "UFG, Edificio de Bibliotecas y Laboratorios Especializados",
              en: "UFG, Library and Specialized Labs Building" },
    desc:   { es: "Una noche para crear con IA de voz y audio usando ElevenLabs: narraciones, podcasts, música, efectos de sonido y doblaje. No necesitás experiencia, y al final compartimos lo que hicimos. El registro requiere aprobación.",
              en: "A night to create with voice and audio AI using ElevenLabs: narration, podcasts, music, sound effects and dubbing. No experience needed, and we share what we made at the end. Registration requires approval." } },
];
