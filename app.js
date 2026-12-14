console.log("app.js conectado");

const repuestos = [
  { id: 1, nombre: "Filtro de aceite", precio: 18000, estado: "disponible" },
  { id: 2, nombre: "Bujía", precio: 12000, estado: "disponible" },
  { id: 3, nombre: "Pastillas de freno", precio: 35000, estado: "pocas unidades" },
  { id: 4, nombre: "Kit de arrastre (cadena y piñones)", precio: 45000, estado: "Agotado"},
  { id: 5, nombre: "Llanta trasera", precio: 180000, estado: "disponible" },
  { id: 6, nombre: "Aceite 20W50 (litro)", precio: 38000, estado: "disponible" },
];
console.log(repuestos);

/*--Pintar los repuestos en la página--*/
const listaRepuestos = document.getElementById("lista-repuestos");

function pintarRepuestos(lista) {
  listaRepuestos.textContent = "";

  lista.forEach(function (repuesto) {
    const tarjeta = document.createElement("li");
    tarjeta.classList.add("repuesto");

    const titulo = document.createElement("h3");
    titulo.textContent = repuesto.nombre;

    tarjeta.appendChild(titulo);
    listaRepuestos.appendChild(tarjeta);
  });
}

pintarRepuestos(repuestos);