window.addEventListener("load", function () {
    console.log("Página cargada correctamente");
});

document.addEventListener("keydown", function (event) {
    console.log("Tecla presionada: " + event.key);
});

const imagenes = document.querySelectorAll("img");
imagenes.forEach(function (img) {

    img.addEventListener("click", function () {
        alert("Has hecho clic en una imagen");
    });

    img.addEventListener("mouseover", function () {
        img.style.transform = "scale(1.1)";
        img.style.transition = "0.3s";
    });

    img.addEventListener("mouseout", function () {
        img.style.transform = "scale(1)";
    });
});
const itemsLista = document.querySelectorAll("li");
itemsLista.forEach(function (item) {
    item.addEventListener("click", function () {
        alert("Seleccionaste: " + item.textContent);
    });
});



const form = document.getElementById("formContacto");

if (form) {

    const nombre = document.getElementById("nombre");
    const mensaje = document.getElementById("mensajeFormulario");

    nombre.addEventListener("input", function () {
        console.log("Escribiendo: " + nombre.value);
    });

    nombre.addEventListener("focus", function () {
        nombre.style.backgroundColor = "#e0f7fa";
    });

    nombre.addEventListener("blur", function () {
        nombre.style.backgroundColor = "white";
    });

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        mensaje.textContent =
            "Gracias " + nombre.value + ", tu mensaje fue enviado correctamente";
        mensaje.style.color = "green";
    });

    
}


