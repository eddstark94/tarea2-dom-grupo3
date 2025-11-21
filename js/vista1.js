// vista1.js  
// Aquí voy probando cosas básicas del DOM :v  
// Cambiar color, contador y un mensajito dinámico.

const btnColor = document.getElementById('btnColor')
const colorName = document.getElementById('colorName')

// Paleta improvisada (colores que encontré bonito jaja)
const colors = ['white', '#fffae3', '#8e85e9', '#e3f2fd', '#f3e5f5', '#fff06f']
let i = 0  // índice para avanzar por el array

// Evento para cambiar el color del fondo
btnColor.addEventListener('click', ()=>{

    // avanzo al siguiente color, si se acaba la lista vuelve a empezar
    i = (i + 1) % colors.length  
    
    // cambio el color del body
    document.body.style.background = colors[i]

    // también actualizo el texto
    colorName.textContent = 'Color actual: ' + colors[i]
})


//  CONTADOR BÁSICO

// agarrando dom elements
const btnCount = document.getElementById('btnCount')
const countDisplay = document.getElementById('countDisplay')

// contadorcito
let clicks = 0

btnCount.addEventListener('click', ()=>{

    clicks++  // suma uno cada vez
    
    // mensaje actualizado
    countDisplay.textContent = `Has hecho ${clicks} clics`

    // mini animación… para que no se vea tan plano
    btnCount.animate([
        { transform: 'scale(1.0)' },
        { transform: 'scale(1.06)' },
        { transform: 'scale(1.0)' }
    ], { duration: 160 })
})

//  MENSAJE DINÁMICO

// elementos
const msgInput = document.getElementById('msgInput')
const showMsg = document.getElementById('showMsg')
const msgOutput = document.getElementById('msgOutput')

// mostrar el texto ingresado
showMsg.addEventListener('click', ()=>{

    // agarro lo que escribió el usuario
    const text = msgInput.value.trim()

    // si está vacío, mando indirecta
    if (!text) {
        msgOutput.textContent = 'Escribe algo antes de mostrar :)'
        return
    }

    // muestro el mensaje normal
    msgOutput.textContent = 'Mensaje: ' + text
})
