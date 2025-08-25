import { Component, ElementRef, ViewChild } from '@angular/core';

interface Arma {
  nombre: string;
  dmg: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  readonly VIDA_INICIAL = 1000;

  vida1 = this.VIDA_INICIAL;
  vida2 = this.VIDA_INICIAL;
  turno: 1 | 2 | null = null;

  // Estados de UI
  armasDeshabilitadas = true;
  btnTurnoDeshabilitado = false;

  // Log
  lineasLog: string[] = [];
  @ViewChild('logBox') logBox!: ElementRef<HTMLDivElement>;

  // Armas (mismos daños que en tu HTML original)
  armas: Arma[] = [
    { nombre: 'Arma 1 (20)', dmg: 20 },
    { nombre: 'Arma 2 (15)', dmg: 15 },
    { nombre: 'Arma 3 (40)', dmg: 40 },
    { nombre: 'Arma 4 (30)', dmg: 30 },
  ];

  // ---- Helpers (equivalentes a tu JS) ----
  private escribirLog(texto: string) {
    this.lineasLog.push(texto);
    // Auto-scroll del log
    setTimeout(() => {
      if (this.logBox) {
        const el = this.logBox.nativeElement;
        el.scrollTop = el.scrollHeight;
      }
    });
  }

  private setTurno(n: 1 | 2 | null) {
    this.turno = n;
  }

  private juegoTerminado() {
    return this.vida1 <= 0 || this.vida2 <= 0;
  }

  private anunciarGanadorSiAplica() {
    if (this.vida1 <= 0 && this.vida2 <= 0) {
      this.escribirLog('¡Empate! Ambos cayeron.');
      this.armasDeshabilitadas = true;
      this.btnTurnoDeshabilitado = true;
    } else if (this.vida1 <= 0) {
      this.escribirLog('¡Jugador 2 gana!');
      this.armasDeshabilitadas = true;
      this.btnTurnoDeshabilitado = true;
    } else if (this.vida2 <= 0) {
      this.escribirLog('¡Jugador 1 gana!');
      this.armasDeshabilitadas = true;
      this.btnTurnoDeshabilitado = true;
    }
  }

  // ---- Acciones (equivalentes a los addEventListener) ----
  decidirTurno() {
    if (this.juegoTerminado()) return;
    const n = (Math.floor(Math.random() * 2) + 1) as 1 | 2; // 1 o 2
    this.setTurno(n);
    this.escribirLog(`Se decidió el turno: Jugador ${n}`);
    this.armasDeshabilitadas = false;
  }

  usarArma(arma: Arma) {
    if (!this.turno || this.juegoTerminado()) return;

    const dmg = arma.dmg;

    if (this.turno === 1) {
      this.vida2 -= dmg;
      this.escribirLog(
        `Jugador 1 usó ${arma.nombre} y causó ${dmg} de daño a Jugador 2`
      );
    } else {
      this.vida1 -= dmg;
      this.escribirLog(
        `Jugador 2 usó ${arma.nombre} y causó ${dmg} de daño a Jugador 1`
      );
    }

    this.anunciarGanadorSiAplica();

    // Cerrar turno actual
    this.setTurno(null);
    this.armasDeshabilitadas = true;
  }

  reiniciar() {
    this.vida1 = this.VIDA_INICIAL;
    this.vida2 = this.VIDA_INICIAL;
    this.setTurno(null);
    this.lineasLog = [];
    this.armasDeshabilitadas = true;
    this.btnTurnoDeshabilitado = false;
    this.escribirLog('Juego reiniciado.');
  }

  // Texto de turno (como tu textoTurno)
  get textoTurno() {
    return this.turno ? `Turno: Jugador ${this.turno}` : 'Turno: —';
  }

  // Mostrar no-negativos (antes usabas Math.max en actualizarVidas)
  get vida1Mostrar() {
    return Math.max(0, this.vida1);
  }
  get vida2Mostrar() {
    return Math.max(0, this.vida2);
  }
}
