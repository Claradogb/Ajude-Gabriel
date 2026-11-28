// =======================================
// AUDIO.JS
// Arena do Gabriel
// =======================================

// Áudios
const musica = document.getElementById("musica");
const somAtaque = document.getElementById("somAtaque");
const somVitoria = document.getElementById("somVitoria");
const somDerrota = document.getElementById("somDerrota");

// Volume
musica.volume = 0.35;
somAtaque.volume = 0.8;
somVitoria.volume = 1;
somDerrota.volume = 1;

// =======================================
// Música
// =======================================

function tocarMusica() {

    musica.currentTime = 0;
    musica.play();

}

function pararMusica() {

    musica.pause();

}

// =======================================
// Ataque
// =======================================

function tocarAtaque() {

    somAtaque.currentTime = 0;
    somAtaque.play();

}

// =======================================
// Vitória
// =======================================

function tocarVitoria() {

    pararMusica();

    somVitoria.currentTime = 0;

    somVitoria.play();

}

// =======================================
// Derrota
// =======================================

function tocarDerrota() {

    pararMusica();

    somDerrota.currentTime = 0;

    somDerrota.play();

}

// =======================================
// Clique
// =======================================

document.querySelectorAll("button").forEach(botao=>{

    botao.addEventListener("click",()=>{

        tocarClique();

    });

});

// =======================================
// Som de clique
// =======================================

function tocarClique(){

    const audio = new Audio("sons/click.mp3");

    audio.volume = 0.5;

    audio.play();

}

// =======================================
// Selecionar carta
// =======================================

document.querySelectorAll(".carta").forEach(carta=>{

    carta.addEventListener("click",()=>{

        const s = new Audio("sons/card.mp3");

        s.volume = 0.6;

        s.play();

    });

});

// =======================================
// Destruir torre
// =======================================

function tocarExplosao(){

    const e = new Audio("sons/explosao.mp3");

    e.volume = 1;

    e.play();

}

// =======================================
// Início da partida
// =======================================

window.addEventListener("load",()=>{

    document.getElementById("btnJogar").addEventListener("click",()=>{

        tocarMusica();

    });

});

// =======================================
// Eventos do jogo
// =======================================

// Chame estas funções quando necessário:
//
// tocarAtaque();
// tocarExplosao();
// tocarVitoria();
// tocarDerrota();
//
// =======================================
// FIM
// =======================================
