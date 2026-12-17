// Portafolio: todos los repositorios públicos de github.com/jocorrea42
const projects = [
  { name: "COMMON-CORE", language: "—", description: "Índice de mis proyectos del Common Core de 42 Barcelona, organizados por círculos.", url: "https://github.com/jocorrea42/COMMON-CORE" },
  { name: "Transcendence1", language: "Python", description: "Proyecto final full-stack: Django + SPA en JavaScript, OTP y OAuth de 42, chat, Pong online y torneos con Docker.", url: "https://github.com/jocorrea42/Transcendence1" },
  { name: "minishell", language: "C", description: "Shell propio con parsing, pipes, redirecciones y ejecución de comandos.", url: "https://github.com/jocorrea42/minishell" },
  { name: "ft_irc", language: "C++", description: "Servidor IRC implementado siguiendo el protocolo RFC 2812.", url: "https://github.com/jocorrea42/ft_irc" },
  { name: "cub3d", language: "C", description: "Motor gráfico 3D tipo Wolfenstein con raycasting.", url: "https://github.com/jocorrea42/cub3d" },
  { name: "inception", language: "Docker", description: "Infraestructura con Docker: NGINX, WordPress y MariaDB en contenedores.", url: "https://github.com/jocorrea42/inception" },
  { name: "philosophers", language: "C", description: "El clásico problema de los filósofos comensales, con hilos y mutexes.", url: "https://github.com/jocorrea42/philosophers" },
  { name: "libft", language: "C", description: "Mi primera biblioteca en C: funciones estándar y utilidades personalizadas.", url: "https://github.com/jocorrea42/libft" },
  { name: "ft_printf", language: "C", description: "Reimplementación de printf con manejo de flags y conversiones.", url: "https://github.com/jocorrea42/ft_printf" },
  { name: "get_next_line", language: "C", description: "Lectura de líneas desde un descriptor de archivo con buffers dinámicos.", url: "https://github.com/jocorrea42/get_next_line" },
  { name: "push_swap", language: "C", description: "Algoritmo de ordenación optimizado con operaciones sobre dos pilas.", url: "https://github.com/jocorrea42/push_swap" },
  { name: "FDF", language: "C", description: "Visualización de mapas 3D en proyección isométrica (wireframe) con MiniLibX.", url: "https://github.com/jocorrea42/FDF" },
  { name: "minitalk", language: "C", description: "Comunicación entre procesos usando señales SIGUSR1 y SIGUSR2.", url: "https://github.com/jocorrea42/minitalk" },
  { name: "NetPractice", language: "Redes", description: "Ejercicios interactivos de redes y direccionamiento IP.", url: "https://github.com/jocorrea42/NetPractice" },
  { name: "Cpp-Module1", language: "C++", description: "Módulos C++ 00–04: clases, herencia y polimorfismo en C++98.", url: "https://github.com/jocorrea42/Cpp-Module1" },
  { name: "Cpp-Module2", language: "C++", description: "Módulos C++ 05–09: excepciones, casts, templates y contenedores STL.", url: "https://github.com/jocorrea42/Cpp-Module2" },
  { name: "libftpp", language: "C++", description: "Biblioteca en C++: estructuras de datos, patrones de diseño, hilos y red.", url: "https://github.com/jocorrea42/libftpp" },
  { name: "libams", language: "Ensamblador", description: "Funciones de la libc reimplementadas en ensamblador x86-64 (libasm).", url: "https://github.com/jocorrea42/libams" },
  { name: "jocorrea42", language: "—", description: "Mi perfil de GitHub: presentación y proyectos destacados.", url: "https://github.com/jocorrea42/jocorrea42" },
  { name: "common-core-42", language: "C", description: "Repositorio histórico con varios proyectos del Common Core en un solo repo.", url: "https://github.com/jocorrea42/common-core-42" },
  { name: "transcendence", language: "Python", description: "Versión anterior de ft_transcendence, conservada por historial.", url: "https://github.com/jocorrea42/transcendence" }
];

const grid = document.getElementById("projects");
const empty = document.getElementById("empty");
const search = document.getElementById("search");
const filterBox = document.getElementById("languageFilters");
let activeLanguage = "Todos";

document.getElementById("repoCount").textContent = projects.length;
document.getElementById("year").textContent = new Date().getFullYear();

const languages = ["Todos", ...new Set(projects.map(p => p.language))];
languages.forEach(lang => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = lang;
  if (lang === activeLanguage) btn.classList.add("active");
  btn.addEventListener("click", () => {
    activeLanguage = lang;
    filterBox.querySelectorAll("button").forEach(b => b.classList.toggle("active", b.textContent === lang));
    render();
  });
  filterBox.appendChild(btn);
});

function render() {
  const q = search.value.trim().toLowerCase();
  const visible = projects.filter(p =>
    (activeLanguage === "Todos" || p.language === activeLanguage) &&
    (p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
  );
  grid.innerHTML = visible.map(p => `
    <article class="project">
      <h3><a href="${p.url}" target="_blank" rel="noopener">${p.name}</a></h3>
      <p>${p.description}</p>
      <div class="meta"><span class="lang">${p.language}</span><span>★ 1</span></div>
    </article>`).join("");
  empty.hidden = visible.length > 0;
}
search.addEventListener("input", render);
render();

// Tema claro / oscuro
const toggle = document.getElementById("themeToggle");
if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  document.body.classList.add("dark");
  toggle.textContent = "☀️";
}
toggle.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  toggle.textContent = dark ? "☀️" : "🌙";
});
