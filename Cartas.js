// ======================================
// CARTAS.JS
// Arena do Gabriel
// ======================================

// Carta selecionada
let cartaSelecionada = null;

// Todas as cartas
const cartas = document.querySelectorAll(".carta");

// ================================
// Selecionar carta
// ================================

cartas.forEach(carta=>{

    carta.onclick=()=>{

        cartas.forEach(c=>{

            c.style.border="4px solid #d0d0d0";
            c.style.transform="scale(1)";

        });

        carta.style.border="4px solid gold";
        carta.style.transform="scale(1.08)";

        cartaSelecionada=carta.dataset.card;

    }

});

// ================================
// Clique na arena
// ================================

const arena=document.getElementById("arena");

arena.addEventListener("click",(e)=>{

    if(!cartaSelecionada) return;

    let rect=arena.getBoundingClientRect();

    let x=e.clientX-rect.left;
    let y=e.clientY-rect.top;

    // Não pode colocar no campo inimigo
    if(y<rect.height/2){

        return;

    }

    invocarCarta(cartaSelecionada,x,y);

});

// ================================
// Invocar
// ================================

function invocarCarta(nome,x,y){

    switch(nome){

        case "gabriel":

            if(elixir<Gabriel.custo) return;

            elixir-=Gabriel.custo;

            criarPersonagem(
                Gabriel,
                "player",
                x,
                y
            );

        break;

        case "clara":

            if(elixir<Clara.custo) return;

            elixir-=Clara.custo;

            criarPersonagem(
                Clara,
                "player",
                x,
                y
            );

        break;

        case "nicholas":

            if(elixir<Nicholas.custo) return;

            elixir-=Nicholas.custo;

            criarPersonagem(
                Nicholas,
                "player",
                x,
                y
            );

        break;

    }

    atualizarElixir();

    limparSelecao();

}

// ================================
// Atualizar barra de elixir
// ================================

function atualizarElixir(){

    valorElixir.style.width=(elixir*10)+"%";

}

// ================================
// Limpar seleção
// ================================

function limparSelecao(){

    cartaSelecionada=null;

    cartas.forEach(c=>{

        c.style.border="4px solid #d0d0d0";
        c.style.transform="scale(1)";

    });

}

// ================================
// Carta especial
// ================================

document.querySelector(".especial").onclick=()=>{

    if(elixir<7) return;

    elixir-=7;

    atualizarElixir();

    danoRobo(700);

};

// ======================================
// FIM
// ======================================
