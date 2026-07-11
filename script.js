
const telefono = "59891234567";

const productos = [
    {
        nombre: "Producto 1",
        precio: "$500",
        imagen: "imagenes/producto1.jpg"
    },
    {
        nombre: "Producto 2",
        precio: "$750",
        imagen: "imagenes/producto2.jpg"
    },
    {
        nombre: "Producto 3",
        precio: "$990",
        imagen: "imagenes/producto3.jpg"
    }
];

const contenedor = document.getElementById("productos");

productos.forEach(producto => {

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <img src="${producto.imagen}" alt="${producto.nombre}">
        <div class="info">
            <h2>${producto.nombre}</h2>
            <div class="precio">${producto.precio}</div>
            <button onclick="comprar('${producto.nombre}')">
                Comprar por WhatsApp
            </button>
        </div>
    `;

    contenedor.appendChild(card);

});

function comprar(nombre){

    const mensaje = `Hola, quiero comprar ${nombre}`;

    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank");

}
