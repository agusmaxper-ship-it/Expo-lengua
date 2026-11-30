// Preguntas del quiz: cada una tiene el texto, las opciones,
// el número de la opción correcta (empieza en 0) y una explicación.
const preguntas = [
  {
    texto: "¿Qué tipo de palabra es «teléfono»?",
    opciones: ["Aguda", "Grave", "Esdrújula", "Sobresdrújula"],
    correcta: 2,
    explicacion: "Se pronuncia te-LÉ-fo-no: la sílaba tónica es la antepenúltima. Es esdrújula y por eso lleva tilde."
  },
  {
    texto: "¿Por qué «canción» lleva tilde?",
    opciones: [
      "Porque es aguda y termina en n",
      "Porque es grave y termina en n",
      "Porque es esdrújula",
      "Porque todas las palabras con «ci» llevan tilde"
    ],
    correcta: 0,
    explicacion: "Es aguda (can-CIÓN) y las agudas llevan tilde cuando terminan en n, s o vocal."
  },
  {
    texto: "¿Por qué «árbol» lleva tilde?",
    opciones: [
      "Porque es aguda",
      "Porque es grave y no termina en n, s ni vocal",
      "Porque es esdrújula",
      "No debería llevar tilde"
    ],
    correcta: 1,
    explicacion: "Es grave (ÁR-bol) y termina en l. Las graves llevan tilde cuando NO terminan en n, s o vocal."
  },
  {
    texto: "¿Cuál de estas palabras está bien escrita?",
    opciones: ["lapiz", "lápiz", "lapís", "làpiz"],
    correcta: 1,
    explicacion: "«Lápiz» es grave (LÁ-piz) y termina en z, entonces lleva tilde."
  },
  {
    texto: "¿Qué tipo de palabra es «cuéntamelo»?",
    opciones: ["Aguda", "Grave", "Esdrújula", "Sobresdrújula"],
    correcta: 3,
    explicacion: "La sílaba tónica es «cuén», que está antes de la antepenúltima (cuén-ta-me-lo). Las sobresdrújulas siempre llevan tilde."
  },
  {
    texto: "¿Por qué «reloj» NO lleva tilde?",
    opciones: [
      "Porque es grave",
      "Porque es esdrújula",
      "Porque es aguda y termina en j (no en n, s ni vocal)",
      "Porque tiene una sola sílaba"
    ],
    correcta: 2,
    explicacion: "Es aguda (re-LOJ), pero termina en j. Las agudas solo llevan tilde si terminan en n, s o vocal."
  },
  {
    texto: "¿Cuál de estas palabras es esdrújula?",
    opciones: ["murciélago", "cárcel", "camión", "azúcar"],
    correcta: 0,
    explicacion: "«Murciélago» se pronuncia mur-CIÉ-la-go: la tónica es la antepenúltima. «Cárcel» y «azúcar» son graves, y «camión» es aguda."
  },
  {
    texto: "¿Cuál es la oración bien escrita?",
    opciones: [
      "El dijo que él libro es mío.",
      "Él dijo que el libro es mío.",
      "Él dijo que él libro es mío.",
      "El dijo que el libro es mío."
    ],
    correcta: 1,
    explicacion: "«Él» con tilde es el pronombre (la persona que habla). «El» sin tilde es el artículo que acompaña a «libro»."
  }
];

const contenedor = document.getElementById("quiz");
let actual = 0;
let puntos = 0;

function mostrarPregunta() {
  const p = preguntas[actual];
  contenedor.innerHTML = "";

  const progreso = document.createElement("p");
  progreso.className = "progreso";
  progreso.textContent = "Pregunta " + (actual + 1) + " de " + preguntas.length;

  const titulo = document.createElement("h3");
  titulo.textContent = p.texto;

  const lista = document.createElement("div");
  lista.className = "opciones";

  p.opciones.forEach(function (texto, i) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "opcion";
    boton.textContent = texto;
    boton.addEventListener("click", function () {
      responder(i, lista, p);
    });
    lista.appendChild(boton);
  });

  contenedor.append(progreso, titulo, lista);
}

function responder(elegida, lista, p) {
  const botones = lista.querySelectorAll("button");
  botones.forEach(function (b) { b.disabled = true; });
  botones[p.correcta].classList.add("correcta");

  const mensaje = document.createElement("div");
  mensaje.className = "explicacion";

  if (elegida === p.correcta) {
    puntos++;
    mensaje.textContent = "¡Correcto! " + p.explicacion;
  } else {
    botones[elegida].classList.add("incorrecta");
    mensaje.textContent = "No es esa. " + p.explicacion;
  }

  const siguiente = document.createElement("button");
  siguiente.type = "button";
  siguiente.className = "boton";
  siguiente.textContent = actual === preguntas.length - 1 ? "Ver mi resultado" : "Siguiente pregunta";
  siguiente.addEventListener("click", function () {
    actual++;
    if (actual < preguntas.length) {
      mostrarPregunta();
    } else {
      mostrarResultado();
    }
  });

  contenedor.append(mensaje, siguiente);
  siguiente.focus();
}

function mostrarResultado() {
  contenedor.innerHTML = "";
  const caja = document.createElement("div");
  caja.className = "resultado-final";

  const titulo = document.createElement("h3");
  titulo.textContent = "Tu resultado";

  const puntaje = document.createElement("p");
  puntaje.className = "puntaje";
  puntaje.textContent = puntos + " de " + preguntas.length;

  const comentario = document.createElement("p");
  if (puntos === preguntas.length) {
    comentario.textContent = "¡Perfecto! Dominás la acentuación.";
  } else if (puntos >= preguntas.length / 2) {
    comentario.textContent = "¡Muy bien! Repasá las reglas y probá de nuevo para llegar al máximo.";
  } else {
    comentario.textContent = "Repasá la sección «Cuándo lleva tilde» y volvé a intentarlo. Equivocarse es parte de aprender.";
  }

  const otra = document.createElement("button");
  otra.type = "button";
  otra.className = "boton";
  otra.textContent = "Intentar de nuevo";
  otra.addEventListener("click", function () {
    actual = 0;
    puntos = 0;
    mostrarPregunta();
  });

  caja.append(titulo, puntaje, comentario, otra);
  contenedor.appendChild(caja);
}

mostrarPregunta();
