const hielo = document.querySelector('.hielo');
    const resumenhielo = document.querySelector('.resumen-hielo');
    const leche = document.querySelector('.leche');
    const resumenleche = document.querySelector('.resumen-leche');
    const caramelo = document.querySelector('.caramelo');
    const resumencaramelo = document.querySelector('.resumen-caramelo');
    const resumenb = document.querySelector('.resumen-b');

    hielo.addEventListener('click', () => {
        resumenhielo.style.opacity = 1;
        resumenleche.style.opacity = 0;
        resumencaramelo.style.opacity = 0;
        resumenb.style.opacity = 0;
        resumenhielo.style.pointerEvents = "auto";
        resumenleche.style.pointerEvents = "none";
        resumencaramelo.style.pointerEvents = "none";
    })

    leche.addEventListener('click', () => {
        resumenleche.style.opacity = 1;
        resumenhielo.style.opacity = 0;
        resumencaramelo.style.opacity = 0;
        resumenb.style.opacity = 0;
        resumenleche.style.pointerEvents = "auto";
        resumenhielo.style.pointerEvents = "none";
        resumencaramelo.style.pointerEvents = "none";
    })

    caramelo.addEventListener('click', () => {
        resumencaramelo.style.opacity = 1;
        resumenhielo.style.opacity = 0;
        resumenleche.style.opacity = 0;
        resumenb.style.opacity = 0;
        resumencaramelo.style.pointerEvents = "auto";
        resumenhielo.style.pointerEvents = "none";
        resumenleche.style.pointerEvents = "none";
    })

    const resumenbLeche = document.querySelector('.resumen-b-leche');
    const resumenbHielo = document.querySelector('.resumen-b-hielo');
    const resumenbCaramelo = document.querySelector('.resumen-b-caramelo');

    document.querySelector('.resumen-leche .button-info').addEventListener('click', () => {
        resumenbLeche.style.opacity = 1;
        resumenbLeche.classList.add('visible');
        resumenleche.style.opacity = 0;
        resumenbHielo.style.opacity = 0;
        resumenbCaramelo.style.opacity = 0;
        resumenhielo.style.opacity = 0;
        resumencaramelo.style.opacity = 0;
    })
    document.querySelector('.resumen-hielo .button-info').addEventListener('click', () => {
        resumenbHielo.style.opacity = 1;
        resumenbHielo.classList.add('visible');
        resumenhielo.style.opacity = 0;
        resumenbLeche.style.opacity = 0;
        resumenbCaramelo.style.opacity = 0;
        resumenleche.style.opacity = 0;
        resumencaramelo.style.opacity = 0;
    })
    document.querySelector('.resumen-caramelo .button-info').addEventListener('click', () => {
        resumenbCaramelo.style.opacity = 1;
        resumenbCaramelo.classList.add('visible');
        resumencaramelo.style.opacity = 0;
        resumenbHielo.style.opacity = 0;
        resumenbLeche.style.opacity = 0;
        resumenhielo.style.opacity = 0;
        resumenleche.style.opacity = 0;
    })

    const carrito = document.querySelectorAll('.carrito');
    
    carrito.forEach(carrito => {
        carrito.addEventListener('click', () => {
            carrito.classList.toggle('girado');
        })
    })