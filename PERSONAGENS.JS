// =====================================
// PERSONAGENS.JS
// Arena do Gabriel
// =====================================

// ---------- CLASSE PERSONAGEM ----------

class Personagem{

    constructor(nome,vida,dano,velocidade,alcance,custo,imagem){

        this.nome = nome;
        this.vida = vida;
        this.vidaMax = vida;

        this.dano = dano;

        this.velocidade = velocidade;

        this.alcance = alcance;

        this.custo = custo;

        this.imagem = imagem;

        this.x = 0;
        this.y = 0;

        this.time = "player";

        this.elemento = null;

        this.alvo = null;

        this.atacando = false;

    }

}

// ---------- LISTA ----------

let tropas = [];

// ---------- GABRIEL ----------

const Gabriel = new Personagem(

"Gabriel",
2600,
320,
1.3,
55,
5,
"imagens/gabriel.png"

);

// ---------- CLARA ----------

const Clara = new Personagem(

"Clara",
1400,
180,
2.0,
180,
3,
"imagens/clara.png"

);

// ---------- NICHOLAS ----------

const Nicholas = new Personagem(

"Nicholas",
1700,
210,
2.5,
60,
2,
"imagens/nicholas.png"

);

// =====================================
// CRIAR PERSONAGEM
// =====================================

function criarPersonagem(modelo,time,x,y){

    let personagem = JSON.parse(JSON.stringify(modelo));

    personagem.time = time;

    personagem.x = x;
    personagem.y = y;

    let div = document.createElement("div");

    div.className = "personagem";

    div.innerHTML = `
        <img src="${personagem.imagem}">
        <p>${personagem.nome}</p>
    `;

    div.style.left = x+"px";
    div.style.top = y+"px";

    document.getElementById("arena").appendChild(div);

    personagem.elemento = div;

    tropas.push(personagem);

    mover(personagem);

}

// =====================================
// MOVIMENTO
// =====================================

function mover(personagem){

    let intervalo = setInterval(()=>{

        if(!jogoRodando){

            clearInterval(intervalo);

            return;

        }

        if(personagem.time=="player"){

            personagem.y-=personagem.velocidade;

        }

        else{

            personagem.y+=personagem.velocidade;

        }

        personagem.elemento.style.top=personagem.y+"px";

    },20);

}

// =====================================
// REMOVER
// =====================================

function remover(personagem){

    if(personagem.elemento){

        personagem.elemento.remove();

    }

    let indice = tropas.indexOf(personagem);

    if(indice!=-1){

        tropas.splice(indice,1);

    }

}

// =====================================
// VIDA
// =====================================

function receberDano(personagem,dano){

    personagem.vida-=dano;

    if(personagem.vida<=0){

        remover(personagem);

    }

}

// =====================================
// TESTES
// =====================================

// tecla G

document.addEventListener("keydown",(e)=>{

    if(e.key=="g"){

        criarPersonagem(

            Gabriel,

            "player",

            350,

            600

        );

    }

});

// tecla C

document.addEventListener("keydown",(e)=>{

    if(e.key=="c"){

        criarPersonagem(

            Clara,

            "player",

            500,

            600

        );

    }

});

// tecla N

document.addEventListener("keydown",(e)=>{

    if(e.key=="n"){

        criarPersonagem(

            Nicholas,

            "player",

            650,

            600

        );

    }

});

// tecla R

document.addEventListener("keydown",(e)=>{

    if(e.key=="r"){

        criarPersonagem(

            Gabriel,

            "robo",

            350,

            150

        );

    }

});

// =====================================
// FIM
// =====================================
