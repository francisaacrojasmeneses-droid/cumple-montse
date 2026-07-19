const contenedor = document.getElementById("corazones");

function crearCorazon(){

    const corazon = document.createElement("div");

    corazon.classList.add("corazon");

    corazon.innerHTML = "❤️";

    corazon.style.left = Math.random() * 100 + "vw";

    corazon.style.animationDuration =
        Math.random() * 3 + 3 + "s";

    contenedor.appendChild(corazon);

    setTimeout(()=>{
        corazon.remove();
    },6000);

}

setInterval(crearCorazon,300);
const frases = [
    "❤️ Te amooo muchisimoo ❤️",
    "💕 Espero siempre estar contigo 💕",
    "🌹 Eres lo mas especial 🌹",
    "✨ Eres persona favorita ✨",
    "🥰 Siempre te amare 🥰",
    "💖 Te quiero desde la primera vez que te escribi 💖",
    "🌎 Te amoo millones 🌎",
    "💖 Siempre pienso en ti 💖",
    "✨ Eres mi felicidad ✨",
    "🌹 Amo todo de ti 🌹",
    "🥰 Eres increíble 🥰",
    "💙 Gracias por estar conmigo 💙",
    "☀️ Alegras todos mis dias ☀️"
];

function crearMensaje(){

    const mensaje = document.createElement("div");

    mensaje.classList.add("mensaje");

    mensaje.innerHTML =
        frases[Math.floor(Math.random()*frases.length)];

    mensaje.style.left = Math.random()*80 + "vw";
    mensaje.style.top = Math.random()*80 + "vh";

    document.getElementById("mensajes")
        .appendChild(mensaje);

    setTimeout(()=>{
        mensaje.remove();
    },5000);

}

setInterval(crearMensaje,1800);
function abrirCarta() {
    document.getElementById("sobre").style.display = "none";
    document.getElementById("carta").classList.add("abierta");
    lanzarConfeti();
}
