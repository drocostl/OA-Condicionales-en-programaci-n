const preguntas = [
  {
    historia: "Eres un guerrero que se adentra en la tierra del Rey Oscuro. De repente, un enemigo aparece. Tu salud: 100, tu poder: 80, vida del enemigo: 50. ¿Puedes atacar?",
    opciones: [
      { texto: "if (poder >= 50) { atacar(); }", correcto: true },
      { texto: "if (poder < 50) { atacar(); }", correcto: false },
      { texto: "if (enemigoVida > 80) { atacar(); }", correcto: false }
    ]
  },
  {
    historia: "Has derrotado al enemigo, pero tu salud ha bajado a 70. Encuentras una poción de curación. ¿Cómo aumentas tu salud?",
    opciones: [
      { texto: "salud += 30;", correcto: true },
      { texto: "salud = salud - 30;", correcto: false },
      { texto: "salud = 100 - salud;", correcto: false }
    ]
  },
  {
    historia: "Un puente custodiado por un guardia bloquea tu paso. Solo dejará pasar a quien tenga más de 60 de poder. ¿Cómo compruebas si puedes cruzar?",
    opciones: [
      { texto: "if (poder < 60) { cruzarPuente(); }", correcto: false },
      { texto: "if (poder > 60) { cruzarPuente(); }", correcto: true },
      { texto: "if (poder === 60) { cruzarPuente(); }", correcto: false }
    ]
  },
  {
    historia: "Encuentras un cofre con una espada mágica. Solo puedes recogerla si no tienes ya una espada. ¿Qué condición usas?",
    opciones: [
      { texto: "if (tengoEspada) { recogerEspada(); }", correcto: false },
      { texto: "if (!tengoEspada) { recogerEspada(); }", correcto: true },
      { texto: "if (espada = true) { recogerEspada(); }", correcto: false }
    ]
  },
  {
    historia: "Finalmente llegas al castillo del Rey Oscuro. Solo puedes atacar si tu salud es mayor a 0 y tu poder es al menos 50.",
    opciones: [
      { texto: "if (salud > 0 || poder >= 50) { atacarReyOscuro(); }", correcto: false },
      { texto: "if (poder > 0 && salud >= 50) { atacarReyOscuro(); }", correcto: false },
      { texto: "if (salud > 0 && poder >= 50) { atacarReyOscuro(); }", correcto: true }
    ]
  },
  {
    historia: "¡Has derrotado al Rey Oscuro y salvado el reino! 🏆",
    opciones: []
  }
];

let preguntaActual = 0;

const seccionIntroduccion = document.getElementById("introduccion");
const seccionJuego = document.getElementById("juego");
const btnComenzar = document.getElementById("btnComenzar");

btnComenzar.onclick = () => {
  seccionIntroduccion.style.display = "none";
  seccionJuego.style.display = "block";
  cargarPregunta();
};

function cargarPregunta() {
  const p = preguntas[preguntaActual];
  document.getElementById("historia").innerText = p.historia;

  const contenedorOpciones = document.getElementById("opciones");
  contenedorOpciones.innerHTML = "";

  p.opciones.forEach(opcion => {
    const boton = document.createElement("button");
    boton.className = "boton-opcion";
    boton.textContent = opcion.texto;
    boton.onclick = () => verificarRespuesta(opcion.correcto);
    contenedorOpciones.appendChild(boton);
  });
}

function verificarRespuesta(esCorrecta) {
  if (esCorrecta) {
    preguntaActual++;
    if (preguntaActual < preguntas.length) {
      cargarPregunta();
    } else {
      document.getElementById("historia").innerText = "Fin de la aventura.";
      document.getElementById("opciones").innerHTML = "";
    }
  } else {
    alert("Respuesta incorrecta. Intenta de nuevo.");
  }
}

function mostrarIntroduccion() {
  preguntaActual = 0;
  seccionJuego.style.display = "none";
  seccionIntroduccion.style.display = "block";
}
