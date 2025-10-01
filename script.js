const pantalla = document.querySelector('.operacionActual');
const historialContenido = document.querySelector('.historialContenido');
const botones = document.querySelectorAll('.btn');

//Historial con LocalStorage
let historial = JSON.parse(localStorage.getItem("historial")) || [];

function guardarOperacion(operacion) {
    historial.push (operacion);

    if (historial.length > 20) {
        historial.shift();
    }

    localStorage.setItem("historial", JSON.stringify(historial));
}

// Para actualizar y mostrar el historial
function mostrarHistorial(){
    historialContenido.innerHTML = "";

    if (historial.length === 0) {
        historialContenido.innerHTML = '<div>No hay historial</div>';
    } else {
        historial.slice().reverse().forEach(op => {
            const operacionDiv = document.createElement("div");
            operacionDiv.textContent = op;
            historialContenido.appendChild(operacionDiv);
        });
    }

    historialContenido.classList.toggle('visible');
}

function ocultarHistorial() {
    historialContenido.classList.remove('visible');
}


//Funcionalidad de los botones
botones.forEach(boton => {
    boton.addEventListener('click', () => {

        const botonApretado = boton.textContent;
        const botonId = boton.id;

        // Para mostrar el historial al presionar H
        if (botonId === 'historialBtn'){
            mostrarHistorial();
            return;
        }

        // Si el historial está visible y se presiona cualquier otro botón, lo ocultamos
        if (historialContenido.classList.contains('visible')) {
            ocultarHistorial();
        }

        //Para borrar pantalla al presionar la c
        if(botonId === 'c') {
            pantalla.textContent = '0';
            return;
        }

        //Para borrar al usar el boton de borrar
        if(botonId === 'borrar') {
            if(pantalla.textContent.length === 1 || pantalla.textContent === 'ERROR'){
                pantalla.textContent = '0';
            } else {
                pantalla.textContent = pantalla.textContent.slice(0, -1);
            }
            return;
        }

        // Para resolver la operacion de la pantalla al presionar igual
        if(botonId === 'igual'){
            try {
                
                const operacion = pantalla.textContent;
                const resultado = eval(operacion);
                
                pantalla.textContent = resultado;

                const contieneSimbolo = /[+\-*/]/.test(operacion);

                if (contieneSimbolo && operacion !== resultado.toString()) {
                    guardarOperacion(`${operacion} = ${resultado}`);
        }
            } catch {
                pantalla.textContent = 'ERROR';
            }
            return;
        }

        //Para colocar numeros en la pantalla al presionarlos
        if(pantalla.textContent === '0' || pantalla.textContent === 'ERROR') {
            pantalla.textContent = botonApretado;
        } else {
            pantalla.textContent += botonApretado;
        }
    })
})