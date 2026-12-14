console.log("app.js conectado");

const repuestos = [
  { id: 1, nombre: "Filtro de aceite", precio: 18000, estado: "disponible" },
  { id: 2, nombre: "Bujía", precio: 12000, estado: "disponible" },
  { id: 3, nombre: "Pastillas de freno", precio: 35000, estado: "pocas"},
  { id: 4, nombre: "Kit de arrastre (cadena y piñones)", precio: 45000, estado: "agotado"},
  { id: 5, nombre: "Llanta trasera", precio: 180000, estado: "disponible" },
  { id: 6, nombre: "Aceite 20W50 (litro)", precio: 38000, estado: "disponible" },
];
console.log(repuestos);

/*--Pintar los repuestos en la página--*/
const listaRepuestos = document.getElementById("lista-repuestos");

const textosEstado = {
  disponible: "Disponible",
  pocas: "Pocas unidades",
  agotado: "Agotado",
};

function pintarRepuestos(lista) {
  listaRepuestos.textContent = "";

  lista.forEach(function (repuesto) {
    const tarjeta = document.createElement("li");
    tarjeta.classList.add("repuesto");

    const titulo = document.createElement("h3");
    titulo.textContent = repuesto.nombre;

    const precio = document.createElement("p");
    precio.classList.add("repuesto__precio");
    precio.textContent = "$" + repuesto.precio.toLocaleString("es-CO");

    const estado = document.createElement("p");
    estado.classList.add("estado", "estado--" + repuesto.estado);
    estado.textContent = textosEstado[repuesto.estado];
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(precio);
    tarjeta.appendChild(estado);
    listaRepuestos.appendChild(tarjeta);
  });
}

pintarRepuestos(repuestos);

const buscador = document.getElementById("buscador");
const mensajeSinResultados = document.getElementById("sin-resultados");

buscador.addEventListener("input", function () {
  const texto = buscador.value.trim().toLowerCase();

  const resultados = repuestos.filter(function (repuesto) {
    return repuesto.nombre.toLowerCase().includes(texto);
  });

  pintarRepuestos(resultados);
  mensajeSinResultados.hidden = resultados.length > 0;
});

const citas = [];
const listaCitas = document.getElementById("lista-citas");
const citasVacio = document.getElementById("citas-vacio");
const formCita = document.getElementById("form-cita");
const textosServicio = {
  preventivo: "Mantenimiento preventivo por garantía",
  soporte: "Soporte general (diagnóstico)",
};

function pintarCitas() {
  listaCitas.textContent = "";

  citas.forEach(function (cita) {
    const item = document.createElement("li");

    const titulo = document.createElement("strong");
    titulo.textContent = cita.nombre;

    const detalle = document.createElement("p");
    detalle.textContent = cita.marca + " " + cita.referencia + " " + cita.modelo + ", placa " + cita.placa;
    const servicio = document.createElement("p");
    servicio.textContent = textosServicio[cita.servicio] + ", fecha: " + cita.fecha;

    item.appendChild(titulo);
    item.appendChild(detalle);
    item.appendChild(servicio);
    listaCitas.appendChild(item);
  });

  citasVacio.hidden = citas.length > 0;
}

function mostrarError(idCampo, mensaje) {
  const campo = document.getElementById(idCampo).closest(".campo");
  campo.classList.add("campo--error");
  document.getElementById("error-" + idCampo).textContent = mensaje;
}

function limpiarErrores() {
  document.querySelectorAll(".campo--error").forEach(function (campo) {
    campo.classList.remove("campo--error");
  });
  document.querySelectorAll(".campo__error").forEach(function (parrafo) {
    parrafo.textContent = "";
  });
  document.getElementById("mensaje-formulario").textContent = "";
}

formCita.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const cita = {
    nombre: document.getElementById("nombre").value.trim(),
    telefono: document.getElementById("telefono").value.trim(),
    placa: document.getElementById("placa").value.trim().toUpperCase(),
    marca: document.getElementById("marca").value.trim(),
    referencia: document.getElementById("referencia").value.trim(),
    modelo: document.getElementById("modelo").value.trim(),
    servicio: document.getElementById("servicio").value,
    fecha: document.getElementById("fecha").value,
    observaciones: document.getElementById("observaciones").value.trim(),
  };

  limpiarErrores();
  let hayErrores = false;

  if (cita.nombre === "") {
    mostrarError("nombre", "Escribe tu nombre completo.");
    hayErrores = true;
  }

  if (cita.telefono === "") {
    mostrarError("telefono", "Escribe tu número de teléfono celular.");
    hayErrores = true;
  }

  if (cita.placa === "") {
    mostrarError("placa", "Escribe la placa de tu moto.");
    hayErrores = true;
  }

  if (cita.marca === "") {
    mostrarError("marca", "Escribe la marca de tu moto.");
    hayErrores = true;
  }

  if (cita.referencia === "") {
    mostrarError("referencia", "Escribe la referencia de tu moto.");
    hayErrores = true;
  }

  if (cita.modelo === "") {
    mostrarError("modelo", "Escribe el año de tu moto.");
    hayErrores = true;
  }

  if (cita.servicio === "") {
    mostrarError("servicio", "Elige un tipo de servicio.");
    hayErrores = true;
  }

  if (cita.fecha === "") {
    mostrarError("fecha", "Elige la fecha de tu cita.");
    hayErrores = true;
  }

  if (hayErrores) {
    document.getElementById("mensaje-formulario").textContent =
      "Revisa los campos marcados en rojo y vuelve a intentarlo.";
    return;
  }

  
citas.push(cita);
pintarCitas();
formCita.reset();
document.getElementById("mensaje-formulario").textContent =
  "Cita agregada a la lista. Es una simulación: no se envió a ningún taller.";
});
