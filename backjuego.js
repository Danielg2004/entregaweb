const VIDA_INICIAL = 1000;

let vida1 = VIDA_INICIAL;
let vida2 = VIDA_INICIAL;
let turno = null;

const spanVida1 = document.getElementById("vida1");
const spanVida2 = document.getElementById("vida2");
const btnTurno = document.getElementById("btnTurno");
const textoTurno = document.getElementById("textoTurno");
const log = document.getElementById("log");
const btnReiniciar = document.getElementById("reiniciar");
const botonesArma = [...document.querySelectorAll(".arma")];

function escribirLog(texto) {
  const linea = document.createElement("div");
  linea.textContent = texto;
  log.appendChild(linea);
  log.scrollTop = log.scrollHeight;
}

function actualizarVidas() {
  // Evita mostrar negativos
  spanVida1.textContent = Math.max(0, vida1);
  spanVida2.textContent = Math.max(0, vida2);
}

function setTurno(n) {
  turno = n;
  textoTurno.textContent = turno ? `Turno: Jugador ${turno}` : "Turno: —";
}

function juegoTerminado() {
  return vida1 <= 0 || vida2 <= 0;
}

function anunciarGanadorSiAplica() {
  if (vida1 <= 0 && vida2 <= 0) {
    escribirLog("¡Empate! Ambos cayeron.");
    deshabilitarArmas(true);
    btnTurno.disabled = true;
  } else if (vida1 <= 0) {
    escribirLog("¡Jugador 2 gana!");
    deshabilitarArmas(true);
    btnTurno.disabled = true;
  } else if (vida2 <= 0) {
    escribirLog("¡Jugador 1 gana!");
    deshabilitarArmas(true);
    btnTurno.disabled = true;
  }
}

function deshabilitarArmas(estado) {
  botonesArma.forEach((b) => (b.disabled = estado));
}

btnTurno.addEventListener("click", () => {
  if (juegoTerminado()) return;
  const n = Math.floor(Math.random() * 2) + 1; // 1 o 2
  setTurno(n);
  escribirLog(`Se decidió el turno: Jugador ${n}`);
  deshabilitarArmas(false);
});

botonesArma.forEach((boton) => {
  boton.addEventListener("click", () => {
    if (!turno || juegoTerminado()) return;

    const dmg = Number(boton.dataset.dmg) || 0;

    if (turno === 1) {
      vida2 -= dmg;
      escribirLog(
        `Jugador 1 usó ${boton.textContent} y causó ${dmg} de daño a Jugador 2`
      );
    } else {
      vida1 -= dmg;
      escribirLog(
        `Jugador 2 usó ${boton.textContent} y causó ${dmg} de daño a Jugador 1`
      );
    }

    actualizarVidas();
    anunciarGanadorSiAplica();

    // Cierra el turno actual
    setTurno(null);
    deshabilitarArmas(true);
  });
});

btnReiniciar.addEventListener("click", () => {
  vida1 = VIDA_INICIAL;
  vida2 = VIDA_INICIAL;
  actualizarVidas();
  setTurno(null);
  log.innerHTML = "";
  deshabilitarArmas(true);
  btnTurno.disabled = false;
  escribirLog("Juego reiniciado.");
});

// Estado inicial
actualizarVidas();
deshabilitarArmas(true);
setTurno(null);
