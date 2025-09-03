class Car {
  constructor({ brand, model, year, engine, color, gps }) {
    this.brand = brand;
    this.model = model;
    this.year = year;
    this.engine = engine;
    this.color = color;
    this.gps = gps;
  }

  showDetails() {
    console.log(
      `\n${this.year} ${this.brand} ${this.model} - Motor: ${this.engine}, Cor: ${this.color}, GPS: ${this.gps ? "Sim" : "Não"}`
    );
  }
}

class CarBuilder {
  constructor() {
    this.car = {};
  }

  withBrand(brand) {
    this.car.brand = brand;
    return this;
  }

  withModel(model) {
    this.car.model = model;
    return this;
  }

  withYear(year) {
    this.car.year = year;
    return this;
  }

  withEngine(engine) {
    this.car.engine = engine;
    return this;
  }

  withColor(color) {
    this.car.color = color;
    return this;
  }

  withGps(gps) {
    this.car.gps = gps;
    return this;
  }

  build() {
    return new Car(this.car);
  }
}

// Usando o Builder para criar objetos Car
const cars = [
  new CarBuilder()
    .withBrand("Toyota")
    .withModel("Corolla")
    .withYear(2024)
    .withEngine("2.0")
    .withColor("Preto")
    .withGps(true)
    .build(),

  new CarBuilder()
    .withBrand("Honda")
    .withModel("Civic")
    .withYear(2023)
    .withEngine("1.5 Turbo")
    .withColor("Prata")
    .withGps(false)
    .build(),

  new CarBuilder()
    .withBrand("Nissan")
    .withModel("Skyline GT-R R34")
    .withYear(2002)
    .withEngine("RB26DETT")
    .withColor("Bayside Blue")
    .withGps(true)
    .build(),

  new CarBuilder()
    .withBrand("Toyota")
    .withModel("Supra MK4")
    .withYear(1998)
    .withEngine("2JZ-GTE")
    .withColor("Renaissance Red")
    .withGps(false)
    .build(),

  new CarBuilder()
    .withBrand("Mazda")
    .withModel("RX-7 FD3S")
    .withYear(2000)
    .withEngine("13B-REW Rotary")
    .withColor("Pure White")
    .withGps(true)
    .build(),

  new CarBuilder()
    .withBrand("Honda")
    .withModel("NSX")
    .withYear(1995)
    .withEngine("C30A V6")
    .withColor("Formula Red")
    .withGps(false)
    .build(),

  new CarBuilder()
    .withBrand("Subaru")
    .withModel("Impreza WRX STI")
    .withYear(2004)
    .withEngine("EJ257")
    .withColor("World Rally Blue")
    .withGps(true)
    .build(),

  new CarBuilder()
    .withBrand("Mitsubishi")
    .withModel("Lancer Evolution IX")
    .withYear(2006)
    .withEngine("4G63T")
    .withColor("Cool Silver")
    .withGps(true)
    .build(),

  new CarBuilder()
    .withBrand("Nissan")
    .withModel("300ZX Z32")
    .withYear(1996)
    .withEngine("VG30DETT")
    .withColor("Black")
    .withGps(false)
    .build(),

  new CarBuilder()
    .withBrand("Toyota")
    .withModel("AE86 Corolla Levin")
    .withYear(1986)
    .withEngine("4A-GE")
    .withColor("Panda Trueno")
    .withGps(false)
    .build()
];

// Altere o valor de 'userSelectedBrand' para testar diferentes marcas (Disponiveis: "Toyota", "Honda", "Nissan", "Mazda", "Subaru", "Mitsubishi")
const userSelectedBrand = "Subaru"; 

console.log(`\nCarros da marca: ${userSelectedBrand}`);
cars.filter(car => car.brand === userSelectedBrand).forEach(car => car.showDetails());