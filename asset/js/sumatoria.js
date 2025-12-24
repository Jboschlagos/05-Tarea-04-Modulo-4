const salida = document.getElementById("sumatoria");

class Sumatoria {
  constructor(base) {
    this.base = base;
    this.total = base;
    salida.innerHTML += `<p>Base inicial: ${this.base}</p>`;
  }

  sumar() {
    this.total += this.base;
    salida.innerHTML += `<p>Total acumulado: ${this.total}</p>`;
  }
}

const baseAleatoria = Math.floor(Math.random() * 10) + 1;
const sumatoria = new Sumatoria(baseAleatoria);

function ejecutarSumatoria() {
  sumatoria.sumar();
}
