/* ===== December events: edit here =====
   Every text field has a Spanish (es) and an English (en) version.
   Add the Luma url once an event is published: it shows "Registration open".
   Special tracks: "invite" renders as a wrapped gift, "mystery" as a ??? board.
   Add wishlist: "<key>" to show a wishlist from wishlist.js in the event sheet.
   Leave start/end out when the time isn't public yet. */
const YEAR = 2026, MONTH = 11; // December (0 = January)

const EVENTS = [
  { day: 4, start: "14:00", end: "20:00", track: "community",
    url: "https://luma.com/73aid94z",
    format: { es: "Cowork", en: "Cowork" },
    title:  { es: "??? Cowork", en: "??? Cowork" },
    place:  { es: "La Biblioteca Café, Presidente Plaza, San Salvador", en: "La Biblioteca Café, Presidente Plaza, San Salvador" },
    desc:   { es: "Una tarde de cowork con la comunidad de Ai Labs. Traé tu laptop y lo que estés construyendo. Lo demás es ???",
              en: "An afternoon of coworking with the Ai Labs community. Bring your laptop and whatever you're building. The rest is ???" } },

  { day: 10, start: "16:00", end: "20:00", track: "builders",
    url: "https://luma.com/supabase-builder-day-san-salvador",
    format: { es: "Builder Day", en: "Builder Day" },
    title:  { es: "Supabase Builder Day: San Salvador × Codex Community", en: "Supabase Builder Day: San Salvador × Codex Community" },
    place:  { es: "Universidad Evangélica de El Salvador, Aula Magna (edificio 4, nivel 1)",
              en: "Universidad Evangélica de El Salvador, Aula Magna (building 4, level 1)" },
    desc:   { es: "Un día, 14 ciudades y 90 minutos para construir, lanzar y ganar. Builders de todo el mundo enfrentan el mismo reto, y los mejores proyectos de San Salvador pasan a la final global. Cupos limitados.",
              en: "One day, 14 cities and 90 minutes to build, ship and win. Builders around the world take on the same challenge, and the best projects from San Salvador go on to the global final. Limited spots." } },

  { day: 12, start: "14:00", end: "18:00", track: "builders", xmas: true,
    url: "https://luma.com/9xhs0wzo",
    wishlist: "devin-cowork",
    format: { es: "Meetup", en: "Meetup" },
    title:  { es: "Devin Meetup San Salvador", en: "Devin Meetup San Salvador" },
    place:  { es: "San Salvador, se comparte al aprobar tu registro", en: "San Salvador, shared once your registration is approved" },
    desc:   { es: "Una tarde para trabajar con Devin, no para escucharlo en una tarima. Traé tu laptop y un proyecto real: trabajamos juntos de 2 a 6, con Devin corriendo en paralelo, y al final cada grupo muestra lo que avanzó. Este diciembre también recolectamos víveres para un albergue de abuelitos. Cupo limitado y el registro requiere aprobación.",
              en: "An afternoon of working with Devin, not listening to talks about it. Bring your laptop and a real project: we work side by side from 2 to 6 with Devin running in parallel, and at the end each group shows what they got done. This December we're also collecting groceries for a senior shelter. Limited spots, and registration requires approval." } },

  { day: 17, track: "invite",
    format: { es: "Por invitación", en: "Invite only" },
    title:  { es: "Evento por invitación", en: "Invite-only event" },
    place:  { es: "Te lo contamos en la invitación", en: "Shared in your invitation" },
    desc:   { es: "Un regalo que todavía está envuelto. Es un encuentro privado: si te toca, te llega la invitación con todos los detalles.",
              en: "A gift that's still wrapped. It's a private gathering: if it's for you, the invitation arrives with all the details." } },

  { day: 18, start: "18:00", end: "21:00", track: "builders",
    url: "https://luma.com/h4eno9db",
    format: { es: "Build Night", en: "Build Night" },
    title:  { es: "ElevenCreative Build Night", en: "ElevenCreative Build Night" },
    place:  { es: "UFG, Edificio de Bibliotecas y Laboratorios Especializados",
              en: "UFG, Library and Specialized Labs Building" },
    desc:   { es: "Una noche para crear con IA de voz y audio usando ElevenLabs: narraciones, podcasts, música, efectos de sonido y doblaje. No necesitás experiencia, y al final compartimos lo que hicimos. El registro requiere aprobación.",
              en: "A night to create with voice and audio AI using ElevenLabs: narration, podcasts, music, sound effects and dubbing. No experience needed, and we share what we made at the end. Registration requires approval." } },
];
