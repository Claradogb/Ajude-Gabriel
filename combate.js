// =======================================
// COMBATE.JS
// Arena do Gabriel
// =======================================

// Distância entre dois personagens
function distancia(a, b) {

    let dx = a.x - b.x;
    let dy = a.y - b.y;

    return Math.sqrt(dx * dx + dy * dy);

}

// Procurar inimigo
function procurarAlvo(personagem) {

    let alvo = null;
    let menor = 999999;

    tropas.forEach(inimigo => {

        if (inimigo.time == personagem.time) return;

        let d = distancia(personagem, inimigo);

        if (d < menor) {

            menor = d;
            alvo = inimigo;

        }

    });

    return alvo;

}

// Iniciar combate
function iniciarCombate() {

    setInterval(() => {

        if (!jogoRodando) return;

        tropas.forEach(personagem => {

            if (personagem.atacando) return;

            let alvo = procurarAlvo(personagem);

            if (!alvo) return;

            let d = distancia(personagem, alvo);

            if (d <= personagem.alcance) {

                atacar(personagem, alvo);

            }

        });

    }, 100);

}

// Ataque
function atacar(atacante, alvo) {

    atacante.atacando = true;

    if (atacante.elemento) {

        atacante.elemento.style.transform = "scale(1.15)";

    }

    setTimeout(() => {

        receberDano(alvo, atacante.dano);

        if (atacante.elemento) {

            atacante.elemento.style.transform = "scale(1)";

        }

        atacante.atacando = false;

    }, 500);

}

// Atacar torres
function atacarTorres() {

    setInterval(() => {

        if (!jogoRodando) return;

        tropas.forEach(personagem => {

            if (personagem.time == "player") {

                if (personagem.y < 90) {

                    danoRobo(personagem.dano);

                }

            } else {

                if (personagem.y > 620) {

                    danoPlayer(personagem.dano);

                }

            }

        });

    }, 600);

}

// Iniciar sistema de combate
window.addEventListener("load", () => {

    iniciarCombate();

    atacarTorres();

});
