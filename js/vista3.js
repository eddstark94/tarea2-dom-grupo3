// vista3.js - lista dinámica
// (aquí Edison hace la parte del array y la manipulación del DOM)

const productList = document.getElementById('productList');
const addProd = document.getElementById('addProd');
const newProd = document.getElementById('newProd');

// Array base... lo puse así nomás porque eran los primeros que se me ocurrieron jaja
let products = ['Camisa','Pantalón','Zapatos']  



// Renderizado de la lista (lo hice simple para no complicarme)
function render() {

    // limpio antes de volver a dibujar
    productList.innerHTML = ''   

    // recorro el array a la antigua
    products.forEach((p, idx)=>{

        const div = document.createElement('div')
        div.className = 'list-item'

        // aquí meto el HTML a mano, nada elegante pero funciona
        div.innerHTML = `
            <span>${p}</span>
            <div>
                <button class="btn btn-del" data-idx="${idx}">
                  Eliminar
                </button>
            </div>
        `

        productList.appendChild(div)
    })


    // listeners para los botones de eliminar
    document.querySelectorAll('.btn-del').forEach((btn)=>{
        
        btn.addEventListener('click', (e)=>{
            // agarro el index que guardé en data-idx
            const idx = parseInt(e.target.dataset.idx)

            // elimino el item del array
            products.splice(idx, 1)

            // vuelvo a dibujar todo… algún día lo optimizo
            render()
        })
    })
}

// Evento para agregar productos nuevos
addProd.addEventListener('click', ()=>{

    const val = newProd.value.trim()

    // validación básica, así nomás
    if (!val){
        alert("Escribe el nombre del producto.")
        return
    }

    // lo meto en el array
    products.push(val)

    // limpio el input
    newProd.value = ''

    // actualizo la vista
    render()
})


// Render inicial (sin esto no aparece nada al principio)
render()
