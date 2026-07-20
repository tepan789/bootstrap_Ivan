const formularioContacto = document.querySelector("#formularioContacto");
const alertaFormulario = document.querySelector("#alertaFormulario");
const botonesConAyuda = document.querySelectorAll('[data-bs-toggle="tooltip"]');

function inicializarAyudas() {
  botonesConAyuda.forEach((botonAyuda) => {
    new bootstrap.Tooltip(botonAyuda);
  });
}

function limpiarFormulario(formularioActual) {
  formularioActual.reset();
}

function mostrarMensajeFormulario(evento) {
  evento.preventDefault();

  if (!formularioContacto.checkValidity()) {
    formularioContacto.classList.add("was-validated");
    return;
  }

  alertaFormulario.classList.remove("d-none");
  formularioContacto.classList.remove("was-validated");
  limpiarFormulario(formularioContacto);
}

inicializarAyudas();

if (formularioContacto) {
  formularioContacto.addEventListener("submit", mostrarMensajeFormulario);
}
