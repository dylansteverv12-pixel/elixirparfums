const numero = "50670788507";

const botones = document.querySelectorAll(".perfume button");

botones.forEach(function(boton) {
    boton.addEventListener("click", function() {
        const tarjeta = boton.closest(".perfume");
        const perfume = tarjeta.querySelector("h3").textContent;
        const detalles = tarjeta.querySelectorAll("p");

        const mensaje = "Hola, quiero pedir este perfume de Elixir Parfums:\n\n" +
            "Perfume: " + perfume + "\n" +
            detalles[0].textContent + "\n" +
            detalles[1].textContent;

        window.open(
            "https://wa.me/" + numero +
            "?text=" + encodeURIComponent(mensaje),
            "_blank"
        );
    });
});
const buscador = document.getElementById("buscador");
const perfumes = document.querySelectorAll(".perfume");

let categoria = "todos";

function actualizarCatalogo() {
    const texto = buscador.value.toLowerCase();

    perfumes.forEach(function(perfume) {
        const nombre = perfume.querySelector("h3")
            .textContent.toLowerCase();

        const tipo = perfume.dataset.tipo;

        const coincideNombre = nombre.includes(texto);
        const coincideCategoria =
            categoria === "todos" || categoria === tipo;

        perfume.style.display =
            coincideNombre && coincideCategoria ? "" : "none";
    });
}

buscador.addEventListener("input", actualizarCatalogo);

function filtrar(tipo) {
    categoria = tipo;
    actualizarCatalogo();
}