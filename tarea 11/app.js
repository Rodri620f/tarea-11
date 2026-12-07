/* ejemplo 1
let nombre = "juan";
let edad = 20;
let estatura = 1.75;
let activo = true;

console.log(nombre);
console.log(edad);
*/

//ejercicio 1
/*
let nombre = "amira";
let edad = 19;
let carrera = "sistemas informaticos";
let promedio = 76;

console.log (nombre);
console.log(edad);
console.log(carrera);
console.log(promedio);
*/

/*ejemplo 2 
let nombre = prompt("ingrese su nombre");
console.log("bienvendido " + nombre);

ejercicio 2
let nombre = prompt("ingrese su nombre ");
let cuidad = prompt("ingrese su cuidad");
let edad = prompt("ingrese su edad");

console.log(nombre);
console.log(cuidad);
console.log(edad);

ejemplo 3

let edad = Number(prompt("ingrese edad"));
if (edad >=18){
    console.log("mayor de edad");
}

//ejercicio 3
let numero = Number(prompt("ingrese su nombre: "));
let numero2 = Number(prompt("ingrese otro numero"));
if (numero == numero2){
    console.log("son iguales");
}
else if (numero > numero2){
    console.log("el primero es mayor");
}
else {
    console.log("el segundo es mayor");
}

//ejercicio 4
let nota = Number(prompt("ingrese nota"));

if(nota<= 61){
    console.log("aprobado");
}
else {
    console.log("reprobado");
}
    
//ejercicio 4
let edad = Number(prompt("ingrese edad "));
if(edad >= 18){
    console.log("Mayor es de edad ");
}
else {
    console.log("Menor de edad");
}

//ejemplo 5
let nota = Number(prompt("Ingrese nota")); 
  
if(nota >= 90){ 
console.log("Excelente"); 
} 
else if(nota >= 70){ 
console.log("Bueno"); 
} 
else if(nota >= 51){ 
console.log("Regular"); 
} 
else{ 
console.log("Reprobado"); 
} 
*/
//ejerecicio 5
let nota = Number(prompt("ingrese nota"));
if(nota >= 90 && 100){
    console.log("Excelente");
}
else if (nota >= 79 && 89){
    console.log("Bueno");
}
else if (nota >= 61 && 69){
    console.log("Regular");
}
else {
    console.log ("Reprobado");
}