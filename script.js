// --- 1. MIS FONDOS ---
const miClaveClima = "10bef2e51214447f85685610262604";
const misFotos = [
    "https://images.unsplash.com/photo-1433086566608-5732f1682c85?w=1600",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600",
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600",
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600",
    "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1600",
    "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1600",
    "https://images.unsplash.com/photo-1426604966848-d7adac402bdb?w=1600",
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1600"
];


function mostrarReloj() {
    const tiempo = new Date();
        
    let h = tiempo.getHours();
    let m = tiempo.getMinutes();
    let s = tiempo.getSeconds();

    if (h < 10) h = "0" + h;
    if (m < 10) m = "0" + m;
    if (s < 10) s = "0" + s;

    document.getElementById('horas').textContent = h;
    document.getElementById('minutos').textContent = m;
    document.getElementById('segundos').textContent = s;

    // Fecha
    const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('fecha-actual').textContent = tiempo.toLocaleDateString('es-ES', opciones);

    // Saludos
    let saludo = "";
    if (h < 7) saludo = "Es muy tarde, ¡a dormir! 😴";
    else if (h < 12) saludo = "¡Buenos días, Rossy! ☕";
    else if (h < 18) saludo = "Buenas tardes, a seguir con el código 💻";
    else saludo = "Buenas noches, descansa pronto 🌙";
    
    document.getElementById('mensaje-bienvenida').textContent = saludo;
}

// --- 3. EL CLIMA ---
async function traerClima(ciudad) {
    if (ciudad == "") return; 
    
    const direccion = "https://api.weatherapi.com/v1/forecast.json?key=" + miClaveClima + "&q=" + ciudad + "&days=1&lang=es";
    
    try {
        const respuesta = await fetch(direccion);
        const datos = await respuesta.json();
        
        if (datos.error) {
            alert("Esa ciudad no existe");
            return;
        }

        document.getElementById('info-clima').style.display = 'block';
        document.getElementById('nombre-ciudad').textContent = datos.location.name;
        document.getElementById('num-temperatura').textContent = Math.round(datos.current.temp_c);
        document.getElementById('texto-descripcion').textContent = datos.current.condition.text;
        document.getElementById('icono-clima').src = "https:" + datos.current.condition.icon;
        document.getElementById('num-humedad').textContent = datos.current.humidity + "%";
        document.getElementById('num-viento').textContent = datos.current.wind_kph + " km/h";

        // Pronóstico por horas
        const listaHoras = document.getElementById('contenedor-horas');
        listaHoras.innerHTML = ''; 

        
        const horasArray = datos.forecast.forecastday[0].hour;
        for (let i = 0; i < horasArray.length; i++) {
            const item = horasArray[i];
            const horaCorta = item.time.split(' ')[1];
            
            const divHora = document.createElement('div');
            divHora.className = 'forecast-item';
            
            
            divHora.innerHTML = "<span>" + horaCorta + "</span>" +
                                "<img src='https:" + item.condition.icon + "' width='30'>" +
                                "<span>" + Math.round(item.temp_c) + "°</span>";
            
            listaHoras.appendChild(divHora);
        }
    } catch (error) {
        console.log("Error de conexión");
    }
}

// --- 4. NAVEGACIÓN ---
function cambiarPestaña(id) {
    document.getElementById('seccion-inicio').style.display = 'none';
    document.getElementById('seccion-clima').style.display = 'none';
    document.getElementById('seccion-pass').style.display = 'none';
    document.getElementById('seccion-links').style.display = 'none';
    
    document.getElementById(id).style.display = 'flex';
}

// Eventos de los botones del menú
document.getElementById('boton-inicio').onclick = function() { cambiarPestaña('seccion-inicio'); };
document.getElementById('boton-clima').onclick = function() { cambiarPestaña('seccion-clima'); };
document.getElementById('boton-pass').onclick = function() { cambiarPestaña('seccion-pass'); };
document.getElementById('boton-links').onclick = function() { cambiarPestaña('seccion-links'); };

// --- 5. CONTRASEÑAS ---
document.getElementById('barra-largo').oninput = function(e) {
    document.getElementById('valor-largo').innerText = e.target.value;
};

document.getElementById('boton-generar').onclick = function() {
    const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$";
    let nuevaPass = "";
    const largo = document.getElementById('barra-largo').value;
    
    for (let i = 0; i < largo; i++) {
        const posicionAzar = Math.floor(Math.random() * letras.length);
        nuevaPass = nuevaPass + letras.charAt(posicionAzar);
    }
    document.getElementById('resultado-pass').innerText = nuevaPass;
};

document.getElementById('boton-copiar').onclick = function() {
    const texto = document.getElementById('resultado-pass').innerText;
    navigator.clipboard.writeText(texto);
    alert("¡Copiado! ✅");
};

// --- 6. LINKS ---
let listaGuardada = JSON.parse(localStorage.getItem('misLinks')) || [];

function dibujarLinks() {
    const caja = document.getElementById('lista-links');
    caja.innerHTML = '';
    
    for (let i = 0; i < listaGuardada.length; i++) {
        const link = listaGuardada[i];
        const item = document.createElement('div');
        item.className = 'link-item';
        item.innerHTML = "<a href='" + link.enlace + "' target='_blank'>" + link.titulo + "</a>" +
                         "<button onclick='borrarLink(" + i + ")'>X</button>";
        caja.appendChild(item);
    }
}

document.getElementById('boton-añadir').onclick = function() {
    const t = document.getElementById('nombre-link').value;
    const u = document.getElementById('url-link').value;
    
    if (t != "" && u != "") {
        const nuevoObjeto = { titulo: t, enlace: u };
        listaGuardada.push(nuevoObjeto);
        localStorage.setItem('misLinks', JSON.stringify(listaGuardada));
        dibujarLinks();
        // Limpia los cuadros
        document.getElementById('nombre-link').value = "";
        document.getElementById('url-link').value = "";
    }
};

window.borrarLink = function(pos) {
    listaGuardada.splice(pos, 1);
    localStorage.setItem('misLinks', JSON.stringify(listaGuardada));
    dibujarLinks();
};

// --- 7. FONDO ---
function ponerFondo() {
    const azar = Math.floor(Math.random() * misFotos.length);
    document.body.style.backgroundImage = "url('" + misFotos[azar] + "')";
}

// INICIO
setInterval(mostrarReloj, 1000);
setInterval(ponerFondo, 15000); 

mostrarReloj();
ponerFondo();
dibujarLinks();

document.getElementById('boton-buscar').onclick = function() {
    const ciudadInput = document.getElementById('entrada-ciudad').value;
    traerClima(ciudadInput);
};