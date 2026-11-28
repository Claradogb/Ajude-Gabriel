// =========================================
// EFEITOS.JS
// Arena do Gabriel
// =========================================

// Criar explosão
function criarExplosao(x, y) {

    const explosao = document.createElement("div");

    explosao.className = "explosao";

    explosao.innerHTML = "💥";

    explosao.style.left = x + "px";
    explosao.style.top = y + "px";

    document.body.appendChild(explosao);

    explosao.animate([
        {
            transform: "scale(0.5)",
            opacity: 1
        },
        {
            transform: "scale(2)",
            opacity: 0
        }
    ], {
        duration: 500,
        easing: "ease-out"
    });

    setTimeout(() => {
        explosao.remove();
    }, 500);

}

// ===============================
// Número de dano
// ===============================

function mostrarDano(x, y, dano) {

    const texto = document.createElement("div");

    texto.className = "textoDano";

    texto.innerHTML = "-" + dano;

    texto.style.left = x + "px";
    texto.style.top = y + "px";

    document.body.appendChild(texto);

    texto.animate([
        {
            transform: "translateY(0px)",
            opacity: 1
        },
        {
            transform: "translateY(-50px)",
            opacity: 0
        }
    ], {
        duration: 800
    });

    setTimeout(() => {

        texto.remove();

    },800);

}

// ===============================
// Confetes
// ===============================

function chuvaConfetes(){

    for(let i=0;i<120;i++){

        let confete=document.createElement("div");

        confete.className="confete";

        confete.style.left=Math.random()*window.innerWidth+"px";

        confete.style.top="-20px";

        confete.style.transform=
        "rotate("+Math.random()*360+"deg)";

        document.body.appendChild(confete);

        let tempo=3000+Math.random()*2000;

        confete.animate([

            {
                transform:"translateY(0px)"
            },

            {
                transform:"translateY("+window.innerHeight+"px)"
            }

        ],{

            duration:tempo

        });

        setTimeout(()=>{

            confete.remove();

        },tempo);

    }

}

// ===============================
// Piscar personagem
// ===============================

function piscar(personagem){

    if(!personagem.elemento) return;

    personagem.elemento.animate([

        {

            opacity:1

        },

        {

            opacity:0.3

        },

        {

            opacity:1

        }

    ],{

        duration:250

    });

}

// ===============================
// Cura
// ===============================

function mostrarCura(x,y){

    let cura=document.createElement("div");

    cura.className="cura";

    cura.innerHTML="+";

    cura.style.left=x+"px";

    cura.style.top=y+"px";

    document.body.appendChild(cura);

    cura.animate([

        {

            transform:"translateY(0px)",

            opacity:1

        },

        {

            transform:"translateY(-45px)",

            opacity:0

        }

    ],{

        duration:900

    });

    setTimeout(()=>{

        cura.remove();

    },900);

}

// ===============================
// Vitória
// ===============================

function efeitoVitoria(){

    chuvaConfetes();

}

// ===============================
// Derrota
// ===============================

function efeitoDerrota(){

    document.body.animate([

        {

            filter:"brightness(1)"

        },

        {

            filter:"brightness(.4)"

        },

        {

            filter:"brightness(1)"

        }

    ],{

        duration:700

    });

}

// =========================================
// FIM
// =========================================
