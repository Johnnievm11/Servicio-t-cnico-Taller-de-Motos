/* =====================================================
   Servicio Técnico Motos Oriente Antioqueño
   Orden: 1. Repuestos · 2. Buscador · 3. Citas · 4. Validación
          · 5. Formulario · 6. Cancelar cita · 7. Costo estimado
   ===================================================== */


/* ===== 1. REPUESTOS: datos y función que los pinta ===== */

const repuestos = [
  { id: 1, nombre: "Filtro de aceite", precio: 18000, estado: "disponible" },
  { id: 2, nombre: "Bujía", precio: 12000, estado: "disponible" },
  { id: 3, nombre: "Pastillas de freno", precio: 35000, estado: "pocas" },
  { id: 4, nombre: "Kit de arrastre (cadena y piñones)", precio: 45000, estado: "agotado" },
  { id: 5, nombre: "Llanta trasera", precio: 180000, estado: "disponible" },
  { id: 6, nombre: "Aceite 20W50 (litro)", precio: 38000, estado: "disponible" },
];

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


/* ===== 2. BUSCADOR: evento input + filter ===== */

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


/* ===== 3. CITAS: datos y función que las pinta ===== */

const citas = [];
let siguienteIdCita = 1;

const listaCitas = document.getElementById("lista-citas");
const citasVacio = document.getElementById("citas-vacio");
const formCita = document.getElementById("form-cita");
const mensajeFormulario = document.getElementById("mensaje-formulario");

const textosServicio = {
  preventivo: "Mantenimiento preventivo por garantía",
  soporte: "Soporte general (diagnóstico)",
};

// La fecha llega como 2026-12-17; aquí se muestra como 17/12/2026
function formatearFecha(texto) {
  const partes = texto.split("-");
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

function pintarCitas() {
  listaCitas.textContent = "";

  citas.forEach(function (cita) {
    const item = document.createElement("li");

    const titulo = document.createElement("strong");
    titulo.textContent = cita.nombre;

    const detalle = document.createElement("p");
    detalle.textContent =
      cita.marca + " " + cita.referencia + " " + cita.modelo + ", placa " + cita.placa;

    const servicio = document.createElement("p");
    servicio.textContent =
      textosServicio[cita.servicio] + ", fecha: " + formatearFecha(cita.fecha);

    // El botón guarda el id de su cita en data-id
    const botonCancelar = document.createElement("button");
    botonCancelar.type = "button";
    botonCancelar.classList.add("boton", "boton--secundario", "boton--chico");
    botonCancelar.textContent = "Cancelar cita";
    botonCancelar.dataset.id = cita.id;
    botonCancelar.setAttribute("aria-label", "Cancelar la cita de " + cita.nombre);

    item.appendChild(titulo);
    item.appendChild(detalle);
    item.appendChild(servicio);
    item.appendChild(botonCancelar);
    listaCitas.appendChild(item);
  });

  citasVacio.hidden = citas.length > 0;
}


/* ===== 4. VALIDACIÓN: ayudas ===== */

const anioMinimo = 1990;
const anioMaximo = new Date().getFullYear() + 1;

// Fecha de hoy en el mismo formato que entrega el campo: 2026-12-14
function fechaDeHoy() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");
  return hoy.getFullYear() + "-" + mes + "-" + dia;
}

// El selector de fecha no deja elegir días pasados
document.getElementById("fecha").min = fechaDeHoy();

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
  mensajeFormulario.textContent = "";
}


/* ===== 5. FORMULARIO: submit + preventDefault ===== */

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

  // --- Nombre ---
  if (cita.nombre === "") {
    mostrarError("nombre", "Escribe tu nombre completo.");
    hayErrores = true;
  } else if (cita.nombre.length < 3) {
    mostrarError("nombre", "El nombre es muy corto. Escribe al menos 3 letras.");
    hayErrores = true;
  }

  // --- Teléfono: 10 números que empiezan por 3 ---
  if (cita.telefono === "") {
    mostrarError("telefono", "Escribe tu número de teléfono celular.");
    hayErrores = true;
  } else if (!/^3[0-9]{9}$/.test(cita.telefono)) {
    mostrarError("telefono", "El teléfono debe tener 10 números y empezar por 3. Ejemplo: 3001234567.");
    hayErrores = true;
  }

  // --- Placa: 3 letras, 2 números y 1 letra ---
  if (cita.placa === "") {
    mostrarError("placa", "Escribe la placa de tu moto.");
    hayErrores = true;
  } else if (!/^[A-Z]{3}[0-9]{2}[A-Z]$/.test(cita.placa)) {
    mostrarError("placa", "La placa debe tener 3 letras, 2 números y 1 letra. Ejemplo: ABC12D.");
    hayErrores = true;
  }

  // --- Marca y referencia ---
  if (cita.marca === "") {
    mostrarError("marca", "Escribe la marca de tu moto.");
    hayErrores = true;
  }

  if (cita.referencia === "") {
    mostrarError("referencia", "Escribe la referencia de tu moto.");
    hayErrores = true;
  }

  // --- Modelo (año) ---
  if (cita.modelo === "") {
    mostrarError("modelo", "Escribe el año de tu moto.");
    hayErrores = true;
  } else if (
    !/^[0-9]{4}$/.test(cita.modelo) ||
    Number(cita.modelo) < anioMinimo ||
    Number(cita.modelo) > anioMaximo
  ) {
    mostrarError("modelo", "Escribe un año de 4 números entre " + anioMinimo + " y " + anioMaximo + ".");
    hayErrores = true;
  }

  // --- Servicio ---
  if (cita.servicio === "") {
    mostrarError("servicio", "Elige un tipo de servicio.");
    hayErrores = true;
  }

  // --- Fecha: no puede ser un día pasado ---
  if (cita.fecha === "") {
    mostrarError("fecha", "Elige la fecha de tu cita.");
    hayErrores = true;
  } else if (cita.fecha < fechaDeHoy()) {
    mostrarError("fecha", "Esa fecha ya pasó. Elige hoy o un día posterior.");
    hayErrores = true;
  }

  // --- Dato repetido: misma placa y misma fecha ---
  // Solo se revisa si la placa y la fecha ya están bien escritas
  if (!hayErrores) {
    const repetida = citas.some(function (existente) {
      return existente.placa === cita.placa && existente.fecha === cita.fecha;
    });

    if (repetida) {
      mostrarError(
        "placa",
        "Ya hay una cita para la placa " + cita.placa + " el " + formatearFecha(cita.fecha) +
          ". Elige otra fecha o revisa la placa."
      );
      hayErrores = true;
    }
  }

  if (hayErrores) {
    mensajeFormulario.textContent = "Revisa los campos marcados en rojo y vuelve a intentarlo.";
    return;
  }

  cita.id = siguienteIdCita;
  siguienteIdCita++;

  citas.push(cita);
  pintarCitas();
  formCita.reset();
  mostrarCosto();
  mensajeFormulario.textContent =
    "Cita agregada a la lista. Es una simulación: no se envió a ningún taller.";
});


/* ===== 6. CANCELAR CITA: delegación de eventos ===== */
// Un solo escuchador en la lista atiende los botones de todas las citas,
// incluso los de citas que se agreguen después.

listaCitas.addEventListener("click", function (evento) {
  const boton = evento.target.closest("button[data-id]");

  if (boton === null) {
    return;
  }

  const id = Number(boton.dataset.id);

  const posicion = citas.findIndex(function (cita) {
    return cita.id === id;
  });

  if (posicion === -1) {
    return;
  }

  citas.splice(posicion, 1);
  pintarCitas();
  limpiarErrores();
  mensajeFormulario.textContent = "Cita cancelada. Ya no aparece en la lista.";
});


/* ===== 7. COSTO ESTIMADO: evento change ===== */

const selectServicio = document.getElementById("servicio");
const costoEstimado = document.getElementById("costo-estimado");

const textosCosto = {
  "": "elige un servicio para verlo",
  preventivo: "$85.000 (mano de obra; los repuestos se cotizan aparte)",
  soporte: "sin costo si el diagnóstico es focalizado, o $60.000 si es de nivel alto",
};

function mostrarCosto() {
  costoEstimado.textContent = textosCosto[selectServicio.value];
}

selectServicio.addEventListener("change", mostrarCosto);
