console.log(" *Ejercicio 1.1 ");
//Punto 1.1

var nombre = "Sofi";


nombre = "Tatiana";
//funciona ya que es una variable
console.log(nombre);

console.log(" *Ejercicio 1.2");
//Punto 1.2

const nombreConst ="Sofi";
// nombreConst = "Sara"; //No se redefine ya que es constante
console.log(nombreConst);

console.log(" *Ejercicio 1.3");
//Punto 1.3

if (false) {
    let edad = 20;
} 
//Error ya que let funciona por bloque no existe fuera del if

console.log(" *Ejercicio 2.1");
//Punto 2.1

const texto = "Hola";
const edad = 10;
const existe = true;
const nulo = null;
const noDefinido= undefined; 
//muestra que tipo de dato son cada 1
console.log(typeof texto);
console.log(typeof edad);
console.log(typeof existe);
console.log(typeof nulo);
console.log(typeof noDefinido);

console.log(" *Ejercicio 2.2");
//Punto 2.2

const persona = {
    nombre: "Sara",
    edad: 21
};

const hobbies = ["leer", "dibujar", "musica"];
//el array y el objeto persona son tipo null o object
console.log(typeof persona);
console.log(typeof hobbies);

console.log(" *Ejercicio 3.1");
//Punto 3.1

let numero1= 10;
let numero2="5";

console.log(numero1+numero2);
console.log(numero1*numero2);
//si opero numero1 y numero2 con + me da "105" ya que lo concatena por el string
//si opero numero1 y numero2 con * me da 50 ya que convierte a numero automaticamente

console.log(" *Ejercicio 3.2");
//Punto 3.2

console.log(String(25));       // "25"
console.log(Number("100"));    // 100
console.log(Boolean(""));      // false
console.log(Boolean("hola"));  // true

console.log(" *Ejercicio 4.1");
//Punto 4.1

console.log(10 === "10"); // false
console.log(10 == "10");  // true

// === compara tipo y valor
// == solo compara valor (convierte)

console.log(" *Ejercicio 4.2");
//Punto 4.2
 
let numeroPar = 7;

if (numeroPar % 2 === 0) {
  console.log("Es par");
} else {
  console.log("Es impar");
}
//como el numero que definimos es impar, se valida con la condicion e imprime impar

console.log("*Ejercicio 4.3");
//Punto 4.3

for (let i = 1; i <= 5; i++) {
  console.log(i);
}
//se suma 1 si i es <= a 5

console.log(" *Ejercicio 4.4");

try {
  throw new Error("Este es un error.");
} catch (error) {
  console.log("Ocurrió un problema:", error.message);
}

console.log("*Ejercicio 5.1");


function multiplicar(a, b) {
  return a * b;
}

console.log(multiplicar(2, 3)); //da como resultado 6

console.log("*Ejercicio 5.2");

const multiplicarArrow = (a, b) => a * b;
console.log(multiplicarArrow(4 , 5)); //arroja 20 

console.log(" *Ejercicio 5.3 ");

const saludar = () => "¡Hola a todos!";
console.log(saludar());

console.log(" *Ejercicio 6.1");

let global = "Universidad";
    
function prueba() {
    let local = " Estudiante";
    console.log (global);
    console.log (local);
}

prueba();
console.log(global);
//console.log(local);
//Da error porque no se puede acceeder a una variable local desde lo global

console

console.log(" *Ejercicio 6.2");

const carro = {
    marca : "Toyota",
    mostrarMarca: function(){
        console.log(this.marca);
    }
};

carro.mostrarMarca();
//this representa el objeto carro


console.log(" *Ejercicio 7.1");

let frutas =["Manzana", "Banano"];

frutas.push("Naranja");
console.log(frutas);

frutas.pop();
console.log(frutas);

console.log(" *Ejercicio 7.2");

const numeros = [1, 2, 3];

const doble =  numeros.map(n => n*2);
console.log (doble);

const mayor = numeros.filter(n => n > 1);
console.log (mayor);

console.log(" *Ejercicio 7.3");

frutas.forEach(fruta => console.log(fruta));

console.log(frutas.find(f => f === "Banano"));
console.log(frutas.findIndex(f => f === "Manzana"));

console.log("*Ejercicio 8.1");

const libro = {
  titulo: "Bajo la misma estrella",
  autor: "Jhon Green",
  mostrarInfo: function() {
  console.log(this.titulo + " - " + this.autor);
  }
};

libro.mostrarInfo();

console.log("*Ejercicio 8.2");

class Animal {
  constructor(nombre) {
    this.nombre = nombre;
  }

  saludar() {
    return "Hola, soy " + this.nombre;
  }
}

const animal1 = new Animal("Milo");
console.log(animal1.saludar());

console.log("*Ejercicio 8.3");

class Perro extends Animal {
  constructor(nombre, raza) {
    super(nombre);
    this.raza = raza;
  }
}

const perro1 = new Perro("Pincher", "Labrador");
console.log(perro1.saludar());




