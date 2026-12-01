/* ===== December events: edit here =====
   Every text field has a Spanish (es) and an English (en) version.
   Set confirmed:true and add the Luma url once an event is published. */
const YEAR = 2026, MONTH = 11; // December (0 = January)

const EVENTS = [
  { day: 3, start: "18:30", end: "20:30", track: "builders",
    format: { es: "Café de IA", en: "AI Coffee" },
    title:  { es: "Café de IA: lo que aprendimos en 2026", en: "AI Coffee: what we learned in 2026" },
    place:  { es: "San Salvador, por confirmar", en: "San Salvador, venue TBC" },
    desc:   { es: "Una charla sin prisa para repasar las herramientas, modelos y proyectos que marcaron el año. Traé tus preguntas y tu taza.",
              en: "An unhurried chat about the tools, models and projects that defined the year. Bring your questions and your mug." } },

  { day: 5, start: "09:00", end: "13:00", track: "builders",
    format: { es: "Lab", en: "Lab" },
    title:  { es: "Lab: tu primer agente con Claude", en: "Lab: your first agent with Claude" },
    place:  { es: "San Salvador, por confirmar", en: "San Salvador, venue TBC" },
    desc:   { es: "Cuatro horas con la laptop abierta. Salís con un agente funcionando que resuelve una tarea real de tu trabajo.",
              en: "Four hours, laptop open. You leave with a working agent that handles a real task from your job." } },

  { day: 10, start: "16:00", end: "20:00", track: "builders", confirmed: true,
    url: "https://luma.com/supabase-builder-day-san-salvador",
    format: { es: "Builder Day", en: "Builder Day" },
    title:  { es: "Supabase Builder Day: San Salvador × Codex Community", en: "Supabase Builder Day: San Salvador × Codex Community" },
    place:  { es: "Universidad Evangélica de El Salvador, Aula Magna (edificio 4, nivel 1)",
              en: "Universidad Evangélica de El Salvador, Aula Magna (building 4, level 1)" },
    desc:   { es: "Un día, 14 ciudades y 90 minutos para construir, lanzar y ganar. Builders de todo el mundo enfrentan el mismo reto, y los mejores proyectos de San Salvador pasan a la final global. Cupos limitados.",
              en: "One day, 14 cities and 90 minutes to build, ship and win. Builders around the world take on the same challenge, and the best projects from San Salvador go on to the global final. Limited spots." } },

  { day: 12, start: "08:00", end: "18:00", track: "builders",
    format: { es: "Hackathon", en: "Hackathon" },
    title:  { es: "Hackathon navideño: Atrévete a construir", en: "Christmas Hackathon: Dare to build" },
    place:  { es: "San Salvador, por confirmar", en: "San Salvador, venue TBC" },
    desc:   { es: "Un día entero para construir en equipo una solución con IA. Mentores, comida y premios. Cupos limitados.",
              en: "A full day to build an AI solution as a team. Mentors, food and prizes. Limited spots." } },

  { day: 15, start: "17:00", end: "19:00", track: "teams",
    format: { es: "Masterclass", en: "Masterclass" },
    title:  { es: "Masterclass: automatizá el cierre de año", en: "Masterclass: automate your year-end close" },
    place:  { es: "En línea", en: "Online" },
    desc:   { es: "Reportes, conciliaciones y correos de fin de año. Te mostramos paso a paso cómo automatizarlos con herramientas que tu equipo ya usa.",
              en: "Reports, reconciliations and year-end emails. We show you step by step how to automate them with tools your team already uses." } },

  { day: 18, start: "18:00", end: "21:00", track: "builders", confirmed: true,
    url: "https://luma.com/h4eno9db",
    format: { es: "Build Night", en: "Build Night" },
    title:  { es: "ElevenCreative Build Night", en: "ElevenCreative Build Night" },
    place:  { es: "UFG, Edificio de Bibliotecas y Laboratorios Especializados",
              en: "UFG, Library and Specialized Labs Building" },
    desc:   { es: "Una noche para crear con IA de voz y audio usando ElevenLabs: narraciones, podcasts, música, efectos de sonido y doblaje. No necesitás experiencia, y al final compartimos lo que hicimos. El registro requiere aprobación.",
              en: "A night to create with voice and audio AI using ElevenLabs: narration, podcasts, music, sound effects and dubbing. No experience needed, and we share what we made at the end. Registration requires approval." } },
];
