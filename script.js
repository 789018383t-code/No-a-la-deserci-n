document.getElementById("formulario").onsubmit = function(event) {

    event.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let semestre = document.getElementById("semestre").value;
    let opinion = document.getElementById("opinion").value;

    document.getElementById("resultado").textContent =
    "Gracias " + nombre + " del semestre " + semestre +
    ". Tu opinión es: " + opinion;

};