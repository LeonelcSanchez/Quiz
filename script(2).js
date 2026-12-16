// ============================================================
//  PREGUNTAS  (podés editarlas, agregar o borrar libremente)
//  Formato: { p: pregunta, o: [opciones], c: índice correcto (0-3), e: explicación }
// ============================================================
const PREGUNTAS = [
  { p: "¿Qué significa la sigla HTML?",
    o: ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Level", "Hyper Transfer Mail Link"],
    c: 0, e: "HTML es el lenguaje de marcado de hipertexto: define la estructura de una página." },

  { p: "¿Para qué sirve principalmente CSS?",
    o: ["Para guardar datos", "Para dar estilo y diseño a la página", "Para crear bases de datos", "Para enviar correos"],
    c: 1, e: "CSS controla colores, tamaños, tipografías, espacios y la apariencia en general." },

  { p: "¿Qué es un <div>?",
    o: ["Un contenedor genérico para agrupar elementos", "Un tipo de imagen", "Un enlace", "Un video"],
    c: 0, e: "<div> es una caja contenedora sin significado especial, ideal para agrupar y dar estilo." },

  { p: "¿Qué etiqueta se usa para el título principal de una página?",
    o: ["<p>", "<h1>", "<title1>", "<big>"],
    c: 1, e: "<h1> es el encabezado más importante. Hay hasta <h6>, de mayor a menor importancia." },

  { p: "¿Qué etiqueta se usa para un párrafo de texto?",
    o: ["<text>", "<par>", "<p>", "<t>"],
    c: 2, e: "<p> viene de 'paragraph' (párrafo)." },

  { p: "¿Qué etiqueta crea un enlace a otra página?",
    o: ["<a href=\"...\">", "<link>", "<go>", "<url>"],
    c: 0, e: "<a> (anchor) con el atributo href indica a dónde lleva el enlace." },

  { p: "¿Qué etiqueta se usa para mostrar una imagen?",
    o: ["<image>", "<picture-file>", "<photo>", "<img>"],
    c: 3, e: "<img src=\"foto.jpg\"> muestra una imagen. No necesita etiqueta de cierre." },

  { p: "¿Para qué sirve el atributo alt de una imagen?",
    o: ["Para cambiar su tamaño", "Para dar un texto alternativo descriptivo", "Para moverla de lugar", "Para ponerle un borde"],
    c: 1, e: "El texto 'alt' se muestra si la imagen falla y lo leen los lectores de pantalla." },

  { p: "¿Qué etiqueta crea una lista con viñetas (sin orden numérico)?",
    o: ["<ol>", "<list>", "<ul>", "<li-list>"],
    c: 2, e: "<ul> es una lista desordenada; <ol> es ordenada (con números). Los ítems van en <li>." },

  { p: "¿Qué extensión tiene un archivo de página web?",
    o: [".doc", ".png", ".exe", ".html"],
    c: 3, e: "Los archivos de páginas web llevan la extensión .html" },

  { p: "¿Cómo se suele llamar al archivo principal de un sitio web?",
    o: ["principal.txt", "index.html", "inicio.doc", "web.exe"],
    c: 1, e: "Los servidores buscan 'index.html' por defecto como página de inicio." },

  { p: "¿Qué va dentro de la etiqueta <body>?",
    o: ["Solo la configuración oculta", "Solo comentarios", "El contenido visible de la página", "Solo imágenes"],
    c: 2, e: "<body> contiene todo lo que el usuario ve: textos, imágenes, botones, etc." },

  { p: "¿Qué hace la etiqueta <title> dentro del <head>?",
    o: ["Pone el título grande en pantalla", "Define el nombre que aparece en la pestaña del navegador", "Crea un menú", "Cambia la tipografía"],
    c: 1, e: "El <title> es el texto que se ve en la pestaña del navegador." },

  { p: "¿Cómo se conecta un archivo CSS a un HTML?",
    o: ["<link rel=\"stylesheet\" href=\"style.css\">", "<css src=\"style.css\">", "<style-file>style.css</style-file>", "<import css>"],
    c: 0, e: "Se usa <link> dentro del <head>, indicando la ruta del archivo CSS." },

  { p: "En CSS, ¿cómo se selecciona un elemento con class=\"caja\"?",
    o: ["#caja", ".caja", "*caja", "@caja"],
    c: 1, e: "Las clases se seleccionan con un punto (.caja)." },

  { p: "En CSS, ¿cómo se selecciona un elemento con id=\"menu\"?",
    o: [".menu", "&menu", "#menu", "%menu"],
    c: 2, e: "Los ids se seleccionan con numeral (#menu). Un id debe ser único en la página." },

  { p: "¿Qué propiedad CSS cambia el color del texto?",
    o: ["color", "text-paint", "font-background", "letter-color"],
    c: 0, e: "color: red; cambia el color del texto." },

  { p: "¿Qué propiedad CSS cambia el color de fondo?",
    o: ["bg", "background-color", "fondo", "paint"],
    c: 1, e: "background-color: blue; pinta el fondo del elemento." },

  { p: "En CSS, ¿cuál es la diferencia entre margin y padding?",
    o: ["Son lo mismo", "margin es el espacio exterior y padding el espacio interior", "margin es el color y padding el tamaño", "padding es el espacio exterior y margin el interior"],
    c: 1, e: "margin separa el elemento de los demás (afuera); padding separa el contenido del borde (adentro)." },

  { p: "¿Para qué sirve display: flex; en CSS?",
    o: ["Para ocultar elementos para siempre", "Para acomodar elementos en fila o columna de forma flexible", "Para agregar sonido", "Para descargar archivos"],
    c: 1, e: "Flexbox es una herramienta para alinear y distribuir elementos fácilmente." },

  { p: "¿Cómo se escribe un comentario en HTML?",
    o: ["// comentario", "# comentario", "<!-- comentario -->", "/* comentario */"],
    c: 2, e: "Los comentarios HTML van entre <!-- y -->. No se muestran en la página." },

  { p: "¿Qué significa que una web sea \"responsive\"?",
    o: ["Que responde mensajes automáticamente", "Que se adapta a distintos tamaños de pantalla", "Que es muy rápida", "Que no tiene imágenes"],
    c: 1, e: "Una web responsive se ve bien en celular, tablet y computadora." },

  { p: "¿Cuál es la regla de oro de HTML?",
    o: ["Todo debe escribirse en mayúsculas", "Toda etiqueta que se abre debe cerrarse", "Nunca usar imágenes", "Escribir todo en una sola línea"],
    c: 1, e: "Si abrís <p> tenés que cerrar </p>. Algunas etiquetas, como <img> o <br>, no necesitan cierre." },

  { p: "¿Qué es una etiqueta (tag) en HTML?",
    o: ["Una palabra clave entre < > que le dice al navegador qué elemento mostrar", "Un tipo de imagen", "Un comentario oculto", "Una carpeta del proyecto"],
    c: 0, e: "Las etiquetas, como <p> o <h1>, marcan qué es cada parte del contenido." },

  { p: "¿Qué es un atributo en HTML?",
    o: ["Un color de fondo", "Información extra que se escribe dentro de la etiqueta de apertura", "Un error en el código", "Un tipo de lista"],
    c: 1, e: "Ejemplos de atributos: href en <a>, src y alt en <img>, class e id en cualquier etiqueta." },

  { p: "¿Para qué sirve <!DOCTYPE html> en la primera línea?",
    o: ["Para poner el título de la página", "Para cargar imágenes", "Para avisar al navegador que el documento es HTML5", "Para conectar el CSS"],
    c: 2, e: "Le indica al navegador qué versión de HTML usar. Siempre va primero en el archivo." },

  { p: "¿Qué etiqueta HTML hace un salto de línea?",
    o: ["<break-line>", "<br>", "<nl>", "<enter>"],
    c: 1, e: "<br> inserta un salto de línea y no necesita etiqueta de cierre." },

  { p: "¿Qué propiedad CSS cambia el tamaño de la letra?",
    o: ["text-size", "letter-big", "font-size", "size-font"],
    c: 2, e: "font-size: 20px; hace el texto más grande o más chico." },

  { p: "¿Cómo se escribe un comentario en CSS?",
    o: ["<!-- comentario -->", "/* comentario */", "# comentario", "-- comentario"],
    c: 1, e: "En CSS los comentarios van entre /* y */. Ojo: no es igual que en HTML." },

  { p: "¿Qué propiedad CSS agrega un borde a un elemento?",
    o: ["outline-color", "frame", "border", "edge"],
    c: 2, e: "Ejemplo: border: 2px solid black; (grosor, estilo y color)." }
];

// ============================================================
//  LÓGICA DEL JUEGO
// ============================================================
const TIEMPO_POR_PREGUNTA = 20; // segundos
const $ = (id) => document.getElementById(id);

let cantidad = 10;
let preguntas = [];
let indice = 0;
let puntos = 0;
let aciertos = 0;
let racha = 0;
let mejorRacha = 0;
let tiempoRestante = TIEMPO_POR_PREGUNTA;
let intervalo = null;
let respondida = false;
let nombreJugador = "";

function mostrarPantalla(id) {
  document.querySelectorAll(".pantalla").forEach((p) => p.classList.remove("activa"));
  $(id).classList.add("activa");
}

function mezclar(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// --- Selección de modo ---
document.querySelectorAll(".modo").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".modo").forEach((b) => b.classList.remove("seleccionado"));
    btn.classList.add("seleccionado");
    cantidad = parseInt(btn.dataset.cantidad, 10);
  });
});

$("btn-empezar").addEventListener("click", empezar);
$("nombre").addEventListener("keydown", (e) => { if (e.key === "Enter") empezar(); });
$("btn-repetir").addEventListener("click", () => mostrarPantalla("pantalla-inicio"));
$("btn-ranking").addEventListener("click", mostrarRanking);
$("btn-ranking2").addEventListener("click", mostrarRanking);
$("btn-volver").addEventListener("click", () => mostrarPantalla("pantalla-inicio"));
$("btn-borrar").addEventListener("click", () => {
  if (confirm("¿Seguro que querés borrar el ranking de este dispositivo?")) {
    try { localStorage.removeItem(RANKING_LOCAL); } catch (e) {}
    mostrarRanking();
  }
});
$("btn-siguiente").addEventListener("click", siguiente);

function empezar() {
  nombreJugador = $("nombre").value.trim() || "Anónimo";
  preguntas = mezclar(PREGUNTAS).slice(0, Math.min(cantidad, PREGUNTAS.length));
  indice = 0;
  puntos = 0;
  aciertos = 0;
  racha = 0;
  mejorRacha = 0;
  mostrarPantalla("pantalla-juego");
  mostrarPregunta();
}

function mostrarPregunta() {
  respondida = false;
  const q = preguntas[indice];

  // Mezclamos las opciones recordando cuál es la correcta
  const opciones = mezclar(q.o.map((texto, i) => ({ texto, correcta: i === q.c })));

  $("progreso").textContent = `Pregunta ${indice + 1} / ${preguntas.length}`;
  $("puntos").textContent = `${puntos} pts`;
  $("racha").textContent = racha >= 2 ? `🔥 Racha x${racha}` : "";
  $("pregunta").textContent = q.p;
  $("feedback").classList.add("oculto");

  const contenedor = $("opciones");
  contenedor.innerHTML = "";
  opciones.forEach((op, i) => {
    const btn = document.createElement("button");
    btn.className = "opcion";
    btn.dataset.correcta = op.correcta;

    const letra = document.createElement("span");
    letra.className = "letra";
    letra.textContent = i + 1;

    const texto = document.createElement("span");
    texto.className = "texto";
    texto.textContent = op.texto; // textContent: permite mostrar <div> sin que se interprete

    btn.append(letra, texto);
    btn.addEventListener("click", () => responder(btn));
    contenedor.appendChild(btn);
  });

  iniciarTemporizador();
}

function iniciarTemporizador() {
  clearInterval(intervalo);
  tiempoRestante = TIEMPO_POR_PREGUNTA;
  actualizarBarra();
  intervalo = setInterval(() => {
    tiempoRestante -= 0.1;
    actualizarBarra();
    if (tiempoRestante <= 0) {
      clearInterval(intervalo);
      responder(null); // se acabó el tiempo
    }
  }, 100);
}

function actualizarBarra() {
  const porcentaje = Math.max(0, (tiempoRestante / TIEMPO_POR_PREGUNTA) * 100);
  const barra = $("tiempo-barra");
  barra.style.width = porcentaje + "%";
  barra.style.background = porcentaje > 50 ? "#2ecc71" : porcentaje > 25 ? "#f1c40f" : "#ff5d6c";
}

function responder(btnElegido) {
  if (respondida) return;
  respondida = true;
  clearInterval(intervalo);

  const botones = document.querySelectorAll(".opcion");
  botones.forEach((b) => {
    b.disabled = true;
    if (b.dataset.correcta === "true") b.classList.add("correcta");
  });

  const q = preguntas[indice];
  const acerto = btnElegido && btnElegido.dataset.correcta === "true";
  let mensaje;

  if (acerto) {
    racha++;
    mejorRacha = Math.max(mejorRacha, racha);
    aciertos++;
    const bonusTiempo = Math.round((tiempoRestante / TIEMPO_POR_PREGUNTA) * 50);
    const bonusRacha = racha >= 3 ? 20 : 0;
    const ganados = 100 + bonusTiempo + bonusRacha;
    puntos += ganados;
    mensaje = `<span class="ok">¡Correcto! +${ganados} pts</span>`;
  } else {
    racha = 0;
    if (btnElegido) btnElegido.classList.add("incorrecta");
    mensaje = btnElegido
      ? `<span class="mal">Incorrecto</span>`
      : `<span class="mal">¡Se acabó el tiempo!</span>`;
  }

  $("puntos").textContent = `${puntos} pts`;
  $("racha").textContent = racha >= 2 ? `🔥 Racha x${racha}` : "";

  const textoFeedback = $("feedback-texto");
  textoFeedback.innerHTML = mensaje + "<br>";
  textoFeedback.appendChild(document.createTextNode(q.e));

  $("btn-siguiente").textContent = indice === preguntas.length - 1 ? "Ver resultado →" : "Siguiente →";
  $("feedback").classList.remove("oculto");
  $("btn-siguiente").focus();
}

function siguiente() {
  indice++;
  if (indice >= preguntas.length) {
    terminar();
  } else {
    mostrarPregunta();
  }
}

function terminar() {
  clearInterval(intervalo);
  const porcentaje = Math.round((aciertos / preguntas.length) * 100);

  let emoji = "💪", titulo = "¡Seguí practicando!";
  if (porcentaje === 100) { emoji = "🏆"; titulo = "¡Perfecto! Sos un/a crack"; }
  else if (porcentaje >= 80) { emoji = "🌟"; titulo = "¡Excelente trabajo!"; }
  else if (porcentaje >= 50) { emoji = "👍"; titulo = "¡Muy bien!"; }

  $("final-emoji").textContent = emoji;
  $("final-titulo").textContent = `${titulo}, ${nombreJugador}`;
  $("final-puntos").textContent = puntos;
  $("final-detalle").textContent =
    `${aciertos} de ${preguntas.length} correctas (${porcentaje}%) · Mejor racha: ${mejorRacha}`;

  guardadoPendiente = guardarRanking();
  mostrarPantalla("pantalla-final");
}

// ============================================================
//  RANKING COMPARTIDO (Firebase Realtime Database, plan gratuito)
//  Pegá entre las comillas la URL de tu base de datos, por ejemplo:
//    "https://mi-quiz-default-rtdb.firebaseio.com"
//  Si la dejás vacía, el ranking se guarda solo en este dispositivo.
// ============================================================
const FIREBASE_URL = "https://ranking-a62d6-default-rtdb.firebaseio.com/";

const RANKING_LOCAL = "quizWebRanking";
const usaNube = () => FIREBASE_URL.trim() !== "";
const urlRanking = () => FIREBASE_URL.trim().replace(/\/+$/, "") + "/ranking.json";
let guardadoPendiente = Promise.resolve();

function leerRankingLocal() {
  try {
    return JSON.parse(localStorage.getItem(RANKING_LOCAL)) || [];
  } catch (e) {
    return [];
  }
}

async function leerRanking() {
  if (!usaNube()) return leerRankingLocal();
  const resp = await fetch(urlRanking());
  if (!resp.ok) throw new Error("HTTP " + resp.status);
  const datos = await resp.json(); // { idUnico: {nombre, puntos, ...}, ... } o null
  return Object.values(datos || {})
    .filter((j) => j && typeof j.puntos === "number")
    .sort((a, b) => b.puntos - a.puntos)
    .slice(0, 10);
}

async function guardarRanking() {
  const registro = {
    nombre: nombreJugador,
    puntos: puntos,
    preguntas: preguntas.length,
    fecha: Date.now()
  };
  if (!usaNube()) {
    const lista = leerRankingLocal();
    lista.push(registro);
    lista.sort((a, b) => b.puntos - a.puntos);
    try {
      localStorage.setItem(RANKING_LOCAL, JSON.stringify(lista.slice(0, 10)));
    } catch (e) { /* si el navegador bloquea el almacenamiento, el juego sigue igual */ }
    return;
  }
  try {
    await fetch(urlRanking(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(registro)
    });
  } catch (e) { /* sin conexión: el juego sigue igual */ }
}

async function mostrarRanking() {
  mostrarPantalla("pantalla-ranking");
  const ol = $("lista-ranking");
  const estado = $("ranking-estado");
  ol.innerHTML = "";
  estado.textContent = "Cargando...";
  $("btn-borrar").classList.toggle("oculto", usaNube());

  let lista;
  try {
    await guardadoPendiente; // espera a que termine de guardarse el último puntaje
    lista = await leerRanking();
  } catch (e) {
    estado.textContent = "No se pudo cargar el ranking. Revisá la conexión.";
    return;
  }
  estado.textContent = usaNube() ? "" : "Este ranking se guarda solo en este dispositivo.";

  if (lista.length === 0) {
    const li = document.createElement("li");
    li.className = "vacio";
    li.textContent = "Todavía no hay puntajes. ¡Sé el primero!";
    ol.appendChild(li);
    return;
  }
  const medallas = ["🥇", "🥈", "🥉"];
  lista.forEach((j, i) => {
    const li = document.createElement("li");
    const izq = document.createElement("span");
    izq.textContent = `${medallas[i] || (i + 1) + "."} ${j.nombre}`;
    const der = document.createElement("strong");
    der.textContent = `${j.puntos} pts`;
    li.append(izq, der);
    ol.appendChild(li);
  });
}

// --- Atajos de teclado: 1-4 para responder, Enter para seguir ---
document.addEventListener("keydown", (e) => {
  if (!$("pantalla-juego").classList.contains("activa")) return;
  if (!respondida && ["1", "2", "3", "4"].includes(e.key)) {
    const btn = document.querySelectorAll(".opcion")[parseInt(e.key, 10) - 1];
    if (btn) responder(btn);
  }
});
