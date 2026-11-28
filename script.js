// ============================
// ARENA DO GABRIEL
// Script Principal
// ============================

// MENU
const menu = document.getElementById("menu");
const btnJogar = document.getElementById("btnJogar");
const fim = document.getElementById("fim");
const resultado = document.getElementById("resultado");
const jogarNovamente = document.getElementById("jogarNovamente");

// VIDA
const vidaPlayer = document.getElementById("vidaPlayer");
const vidaRobo = document.getElementById("vidaRobo");

// TEMPO
const cronometro = document.getElementById("cronometro");

// ELIXIR
const valorElixir = document.getElementById("valorElixir");

// COROAS
const coroasPlayer = document.getElementById("coroasPlayer");
const coroasRobo = document.getElementById("coroasRobo");

// ============================
// VARIÁVEIS
// ============================

let vidaTorrePlayer = 4000;
let vidaTorreRobo = 4000;

let elixir = 5;

let tempo = 180;

let jogoRodando = false;

let coroasP = 0;
let coroasR = 0;

// ============================
// BOTÃO JOGAR
// ============================

btnJogar.onclick = iniciarPartida;

function iniciarPartida(){

    menu.style.display = "none";

    jogoRodando = true;

    iniciarCronometro();

    iniciarElixir();

}

// ============================
// CRONÔMETRO
// ============================

function iniciarCronometro(){

    let intervalo = setInterval(()=>{

        if(!jogoRodando){

            clearInterval(intervalo);

            return;

        }

        tempo--;

        let minutos = Math.floor(tempo/60);

        let segundos = tempo%60;

        cronometro.innerHTML =
        `${String(minutos).padStart(2,"0")}:${String(segundos).padStart(2,"0")}`;

        if(tempo<=0){

            clearInterval(intervalo);

            verificarVencedor();

        }

    },1000);

}

// ============================
// ELIXIR
// ============================

function iniciarElixir(){

    let barra = setInterval(()=>{

        if(!jogoRodando){

            clearInterval(barra);

            return;

        }

        if(elixir<10){

            elixir += 0.1;

            valorElixir.style.width = (elixir*10)+"%";

        }

    },150);

}

// ============================
// DANO NAS TORRES
// ============================

function danoPlayer(valor){

    vidaTorrePlayer -= valor;

    if(vidaTorrePlayer<0){

        vidaTorrePlayer=0;

    }

    vidaPlayer.style.width=(vidaTorrePlayer/4000*100)+"%";

    if(vidaTorrePlayer<=0){

        derrota();

    }

}

function danoRobo(valor){

    vidaTorreRobo -= valor;

    if(vidaTorreRobo<0){

        vidaTorreRobo=0;

    }

    vidaRobo.style.width=(vidaTorreRobo/4000*100)+"%";

    if(vidaTorreRobo<=0){

        vitoria();

    }

}

// ============================
// VITÓRIA
// ============================

function vitoria(){

    jogoRodando=false;

    coroasP++;

    coroasPlayer.innerHTML=coroasP;

    fim.style.display="flex";

    resultado.innerHTML="🏆 VOCÊ VENCEU!";

}

// ============================
// DERROTA
// ============================

function derrota(){

    jogoRodando=false;

    coroasR++;

    coroasRobo.innerHTML=coroasR;

    fim.style.display="flex";

    resultado.innerHTML="💀 VOCÊ PERDEU";

}

// ============================
// EMPATE
// ============================

function verificarVencedor(){

    if(vidaTorrePlayer>vidaTorreRobo){

        vitoria();

    }

    else if(vidaTorreRobo>vidaTorrePlayer){

        derrota();

    }

    else{

        jogoRodando=false;

        fim.style.display="flex";

        resultado.innerHTML="🤝 EMPATE";

    }

}

// ============================
// REINICIAR
// ============================

jogarNovamente.onclick=()=>{

    location.reload();

};

// ============================
// TESTES
// ============================

// Aperte A para causar dano no robô
document.addEventListener("keydown",(e)=>{

    if(e.key==="a"){

        danoRobo(300);

    }

});

// Aperte L para causar dano em você
document.addEventListener("keydown",(e)=>{

    if(e.key==="l"){

        danoPlayer(300);

    }

});

// ============================
// FIM DO SCRIPT
// ============================
