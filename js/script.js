
// FORMULARIO DE CONTACTO

const formulario = document.getElementById("formularioContacto");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value;

    const respuesta = document.getElementById("respuestaFormulario");

    respuesta.textContent = "Gracias, " + nombre +
        ". Tu solicitud ha sido registrada como demostración.";

    formulario.reset();

});
