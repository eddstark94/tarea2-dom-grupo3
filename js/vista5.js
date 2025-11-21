// vista5.js - Paul
// Aquí uso Map y Set para cumplir con la parte de estructuras que nos piden.
// pero sirve para mostrar cómo funcionan.

const mapList = document.getElementById('mapList');
const tagsOut = document.getElementById('tagsOut');


// - MAP -
// Mapa de productos: id -> objeto.
// Esto lo armé rápido con algunos precios nomás.
const productsMap = new Map([
    [1, { name: 'Camiseta', price: 19.99 }],
    [2, { name: 'Gorra',    price: 9.99 }],
    [3, { name: 'Mochila',  price: 34.50 }]
]);
// Render del Map (esto construye los productos en pantalla)
function renderMap() {
    // limpio antes de volver a pintar
    mapList.innerHTML = '';
    productsMap.forEach((val, key) => {
        const div = document.createElement('div');
        div.className = 'list-item';
        // Mezcla de HTML y texto, no es elegante pero funciona bien
        div.innerHTML = `
            <div>
                <strong>${val.name}</strong>
                <div class="small">Precio: $${val.price.toFixed(2)}</div>
            </div>
            <div>
                <button class="btn buy" data-id="${key}">
                    Agregar al carrito
                </button>
            </div>
        `;
        mapList.appendChild(div);
    });
    // listeners de los botones "buy"
    document.querySelectorAll('.buy').forEach((b) => {
        b.addEventListener('click', (e) => {
            // saco el id que guardé en el botón
            const id = parseInt(e.target.dataset.id);
            // obtengo el objeto del Map
            const prod = productsMap.get(id);
            // alerta simple nomás (no tenemos carrito real)
            alert('Producto ' + prod.name + ' agregado al carrito (simulado).');
        });
    });
}
// render inicial
renderMap();
// --- SET ---
// Aquí guardo los tags seleccionados por el usuario
const selectedTags = new Set();
// recorro los botones de tags
document.querySelectorAll('.tagBtn').forEach((b) => {
    b.addEventListener('click', (e) => {
        const t = e.target.dataset.tag;  // agarro el tag del botón
        // toggle básico: si existe lo saco, si no, lo agrego
        if (selectedTags.has(t)) {
            selectedTags.delete(t);
        } else {
            selectedTags.add(t);
        }
        // imprimo los tags seleccionados (muy directo)
        tagsOut.textContent = 'Tags: ' + Array.from(selectedTags).join(', ');
    });
});
