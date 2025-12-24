// Clase base
class Vehiculo {
  constructor(tipoVehiculo) {
    this.tipoVehiculo = tipoVehiculo;
  }
}

// Clase Taxi
class Taxi extends Vehiculo {
  constructor(tipoVehiculo, tipoAuto, licenciaConductor) {
    super(tipoVehiculo);
    this.tipoAuto = tipoAuto;
    this.licenciaConductor = licenciaConductor;
  }
}

// Taxi Tradicional
class TaxiTradicional extends Taxi {
  constructor() {
    super("Tradicional", "Auto con techo amarillo", "A1");
  }
}

// Taxi Particular
class TaxiParticular extends Taxi {
  constructor(tipo, auto) {
    super(tipo, auto, "Clase B");
  }
}

// Taxi Express
class TaxiExpress extends TaxiParticular {
  constructor() {
    super("Particular Express", "Auto típico");
  }
}

// Taxi Premium
class TaxiPremium extends TaxiParticular {
  constructor() {
    super("Particular Premium", "Auto de alta gama");
  }
}

// Taxi Cargo
class TaxiCargo extends Taxi {
  constructor() {
    super("Cargo", "Vehículo de carga", "Clase B");
  }
}

// Mostrar en HTML
const contenedorTaxis = document.getElementById("taxis");

const taxis = [
  new TaxiTradicional(),
  new TaxiExpress(),
  new TaxiPremium(),
  new TaxiCargo(),
];

taxis.forEach((taxi) => {
  const p = document.createElement("p");
  p.textContent = `${taxi.tipoVehiculo} | ${taxi.tipoAuto} | Licencia ${taxi.licenciaConductor}`;
  contenedorTaxis.appendChild(p);
});
