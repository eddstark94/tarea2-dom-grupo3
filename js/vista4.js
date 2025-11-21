// vista4.js - galería de Isaac
// aquí juego con mouseover, click y un botoncito de favorito

const thumbs = document.getElementById('thumbs');
const imgMain = document.getElementById('imgMain');
const imgCaption = document.getElementById('imgCaption');
const favBtn = document.getElementById('favBtn');
const favMsg = document.getElementById('favMsg');

// mini base de datos improvisada (solo para que funcione la galería)
const gallery = [
    { src: '../img/prod1.svg', caption: 'Producto A' },
    { src: '../img/prod2.svg', caption: 'Producto B' },
    { src: '../img/prod3.svg', caption: 'Producto C' },
    { src: '../img/prod4.svg', caption: 'Producto D' }
];
// función para construir las miniaturas
function buildThumbs() {
    // limpio antes de volver a poner las imágenes
    thumbs.innerHTML = '';  
    gallery.forEach((g, idx)=>{

        // creo la imagen pequeña
        const img = document.createElement('img');
        img.src = g.src;
        img.dataset.idx = idx;   // guardo índice por si acaso

        // estilos puestos a la brava (luego podría hacer un css)
        img.style.width = '100%';
        img.style.height = '80px';
        img.style.objectFit = 'cover';
        img.style.borderRadius = '6px';
        img.style.marginBottom = '8px';

        // mouseover: cambio la imagen principal y muestro una vista previa
        img.addEventListener('mouseover', ()=>{
            imgMain.src = g.src;
            imgCaption.textContent = g.caption + ' (vista previa)';
        });

        // click: selecciono imagen y hago un pequeño "toggle" de animación
        img.addEventListener('click', ()=>{

            // si ya estaba agrandada, la regreso
            if (imgMain.classList.contains('enlarged')) {
                imgMain.classList.remove('enlarged');
                imgCaption.textContent = g.caption;

            // si no estaba agrandada, la agrando
            } else {
                imgMain.classList.add('enlarged');
                imgCaption.textContent = g.caption + ' (agrandado)';
            }
            // actualizo imagen principal
            imgMain.src = g.src;
        });

        // agrego la miniatura al contenedor
        thumbs.appendChild(img);
    });
}
// favorito (esto es más simbólico que otra cosa)
let favorite = null;
favBtn.addEventListener('click', ()=>{

    // si hay favorito, lo borro. si no, marco el actual.
    favorite = favorite ? null : imgMain.src;

    favMsg.textContent = favorite 
        ? 'Favorito marcado' 
        : 'Favorito eliminado';
});
// arranco construyendo las miniaturas
buildThumbs();
