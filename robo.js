// =======================================
// ROBO.JS
// Inteligência Artificial
// Arena do Gabriel
// =======================================

// Tempo entre jogadas do robô
let tempoRobo = 2500;

// Elixir do robô
let elixirRobo = 5;

// Máximo de elixir
const maxElixir = 10;

// ==========================
// Iniciar IA
// ==========================

function iniciarRobo(){

    gerarElixirRobo();

    pensar();

}

// ==========================
// Gerar Elixir
// ==========================

function gerarElixirRobo(){

    setInterval(()=>{

        if(!jogoRodando) return;

        if(elixirRobo < maxElixir){

            elixirRobo += 0.2;

        }

        if(elixirRobo > maxElixir){

            elixirRobo = maxElixir;

        }

    },200);

}

// ==========================
// Pensamento da IA
// ==========================

function pensar(){

    setInterval(()=>{

        if(!jogoRodando) return;

        let sorteio = Math.floor(Math.random()*3);

        switch(sorteio){

            case 0:
                invocarGabriel();
            break;

            case 1:
                invocarClara();
            break;

            case 2:
                invocarNicholas();
            break;

        }

    },tempoRobo);

}

// ==========================
// Gabriel
// ==========================

function invocarGabriel(){

    if(elixirRobo < Gabriel.custo) return;

    elixirRobo -= Gabriel.custo;

    criarPersonagem(

        Gabriel,
        "robo",

        randomX(),
        130

    );

}

// ==========================
// Clara
// ==========================

function invocarClara(){

    if(elixirRobo < Clara.custo) return;

    elixirRobo -= Clara.custo;

    criarPersonagem(

        Clara,
        "robo",

        randomX(),
        130

    );

}

// ==========================
// Nicholas
// ==========================

function invocarNicholas(){

    if(elixirRobo < Nicholas.custo) return;

    elixirRobo -= Nicholas.custo;

    criarPersonagem(

        Nicholas,
        "robo",

        randomX(),
        130

    );

}

// ==========================
// Posição Aleatória
// ==========================

function randomX(){

    return Math.floor(

        Math.random()*700

    )+120;

}

// ==========================
// Dificuldade
// ==========================

function dificuldadeFacil(){

    tempoRobo = 3200;

}

function dificuldadeMedia(){

    tempoRobo = 2500;

}

function dificuldadeDificil(){

    tempoRobo = 1600;

}

// ==========================
// Começar
// ==========================

window.addEventListener("load",()=>{

    setTimeout(()=>{

        iniciarRobo();

    },3000);

});

// =======================================
// FIM
// =======================================
