/* ===== Eventos de diciembre: editá aquí. confirmed:true + url de Luma cuando el evento ya está publicado ===== */
const YEAR=2026, MONTH=11;
const EVENTS=[
  {day:3, start:"18:30",end:"20:30",track:"builders", format:"Café de IA",
   title:"Café de IA: lo que aprendimos en 2026",place:"San Salvador, por confirmar",
   desc:"Una charla sin prisa para repasar las herramientas, modelos y proyectos que marcaron el año. Traé tus preguntas y tu taza."},
  {day:5, start:"09:00",end:"13:00",track:"builders", format:"Lab",
   title:"Lab: tu primer agente con Claude",place:"San Salvador, por confirmar",
   desc:"Cuatro horas con la laptop abierta. Salís con un agente funcionando que resuelve una tarea real de tu trabajo."},
  {day:10,start:"16:00",end:"20:00",track:"builders", format:"Builder Day", confirmed:true,
   url:"https://luma.com/supabase-builder-day-san-salvador",
   title:"Supabase Builder Day: San Salvador × Codex Community",
   place:"Universidad Evangélica de El Salvador, Aula Magna (edificio 4, nivel 1)",
   desc:"Un día, 14 ciudades y 90 minutos para construir, lanzar y ganar. Builders de todo el mundo enfrentan el mismo reto, y los mejores proyectos de San Salvador pasan a la final global. Cupos limitados."},
  {day:12,start:"08:00",end:"18:00",track:"builders", format:"Hackathon",
   title:"Hackathon navideño: Atrévete a construir",place:"San Salvador, por confirmar",
   desc:"Un día entero para construir en equipo una solución con IA. Mentores, comida y premios. Cupos limitados."},
  {day:15,start:"17:00",end:"19:00",track:"equipos",  format:"Masterclass",
   title:"Masterclass: automatizá el cierre de año",place:"En línea",
   desc:"Reportes, conciliaciones y correos de fin de año. Te mostramos paso a paso cómo automatizarlos con herramientas que tu equipo ya usa."},
  {day:18,start:"18:00",end:"21:00",track:"builders", format:"Build Night", confirmed:true,
   url:"https://luma.com/h4eno9db",
   title:"ElevenCreative Build Night",
   place:"UFG, Edificio de Bibliotecas y Laboratorios Especializados",
   desc:"Una noche para crear con IA de voz y audio usando ElevenLabs: narraciones, podcasts, música, efectos de sonido y doblaje. No necesitás experiencia, y al final compartimos lo que hicimos. El registro requiere aprobación."},
];
const HOL={24:"Nochebuena",25:"Navidad",31:"Fin de año"};
const FOR={builders:"Builders",equipos:"Equipos y líderes",comunidad:"Todos"};
