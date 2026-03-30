//
// MENÚ PRINCIPAL
//

let opcion = prompt(
  `ELIGE UN EJERCICIO:

1 - Función normal
2 - Parámetros por defecto
3 - Rest parameters
4 - Callbacks
5 - Función anónima
6 - Tipos (simulación TypeScript)

Escribe un número del 1 al 6`,
);

// FUNCIÓN NORMAL

function ejercicio1() {
  function calcular(precio, cantidad) {
    return precio * cantidad;
  }

  const nombre = prompt("Producto:");
  if (!nombre) return;

  const precio = parseFloat(prompt("Precio:"));
  const cantidad = parseInt(prompt("Cantidad:"));

  if (isNaN(precio) || isNaN(cantidad)) {
    alert("Datos inválidos");
    return;
  }

  const total = calcular(precio, cantidad);
  alert(`Total: €${total.toFixed(2)}`);
}

// PARÁMETROS POR DEFECTO

function ejercicio2() {
  function calcular(precio, cantidad = 1) {
    return precio * cantidad;
  }

  const precio = parseFloat(prompt("Precio:"));
  const cantidadTexto = prompt("Cantidad (vacío = 1)");
  let cantidad;

  if (cantidadTexto === "" || cantidadTexto === null) {
    cantidad = undefined;
  } else {
    cantidad = parseInt(cantidadTexto);
  }
  if (isNaN(precio) || (cantidad !== undefined && isNaN(cantidad))) {
    alert("Datos inválidos");
    return;
  }
  const total = calcular(precio, cantidad);
  alert(`Total: €${total.toFixed(2)}`);
}

// REST PARAMETERS

function ejercicio3() {
  function sumar(...precios) {
    return precios.reduce((acc, p) => acc + p, 0);
  }

  const precios = [];

  for (let i = 1; i <= 3; i++) {
    const valor = parseFloat(prompt(`Precio ${i}:`));

    if (isNaN(valor)) {
      alert("Datos inválidos");
      return;
    }

    precios.push(valor);
  }

  const total = sumar(...precios);
  alert(`Total: €${total.toFixed(2)}`);
}

//
// CALLBACKS
//
function ejercicio4() {
  function calcular(precio, cantidad, operacion) {
    let total = precio * cantidad;
    return operacion(total);
  }

  function descuento(total) {
    return total * 0.9;
  }

  const precio = parseFloat(prompt("Precio:"));
  const cantidad = parseInt(prompt("Cantidad:"));

  if (isNaN(precio) || isNaN(cantidad)) {
    alert("Datos inválidos");
    return;
  }

  const total = calcular(precio, cantidad, descuento);
  alert(`Total con descuento: €${total.toFixed(2)}`);
}

//
// FUNCIÓN ANÓNIMA
//
function ejercicio5() {
  const precio = parseFloat(prompt("Precio:"));
  const cantidad = parseInt(prompt("Cantidad:"));

  if (isNaN(precio) || isNaN(cantidad)) {
    alert("Datos inválidos");
    return;
  }

  const total = (function (p, c) {
    return p * c;
  })(precio, cantidad);

  alert(`Total: €${total.toFixed(2)}`);
}

//
// TIPOS (SIMULACIÓN TYPESCRIPT)

//
// EJECUCIÓN SEGÚN OPCIÓN
//

switch (opcion) {
  case "1":
    ejercicio1();
    break;
  case "2":
    ejercicio2();
    break;
  case "3":
    ejercicio3();
    break;
  case "4":
    ejercicio4();
    break;
  case "5":
    ejercicio5();
    break;
  case "6":
    ejercicio6();
    break;
  default:
    alert("Opción no válida");
}
