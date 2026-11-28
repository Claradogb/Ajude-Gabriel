const canvas = document.getElementById("jogo");
const ctx = canvas.getContext("2d");
const pontosEl = document.getElementById("pontos");
const inicioTela = document.getElementById("inicioTela");
const fimTela = document.getElementById("fimTela");
const msgFim = document.getElementById("msgFim");
const modalCarta = document.getElementById("modalCarta");

const CHAO = 280;
const META = 25;
let estado = "INICIO"; // INICIO, JOGANDO, PERDEU, ENCONTRO, BEIJO
let pontos = 0;
let vel = 5.2;
let timerBeijo = 0;
let pedras = [];
let coracoes = [];

const gabriel = { x: 100, y: CHAO, vy: 0, noChao: true };
const clara = { x: 820, y: CHAO, ativa: false };

function comecar() {
  pontos = 0;
  vel = 5.2;
  timerBeijo = 0;
  pedras = [];
  coracoes = [];
  gabriel.x = 100;
  gabriel.y = CHAO;
  gabriel.vy = 0;
  gabriel.noChao = true;
  clara.x = 820;
  clara.ativa = false;
  pontosEl.textContent = "0";
  inicioTela.classList.add("escondido");
  fimTela.classList.add("escondido");
  modalCarta.classList.remove("aberta");
  estado = "JOGANDO";
}

function pular() {
  if (estado === "JOGANDO" && gabriel.noChao) {
    gabriel.vy = -12.5;
    gabriel.noChao = false;
  }
}

window.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "ArrowUp") {
    e.preventDefault();
    if (estado === "INICIO" || estado === "PERDEU") comecar();
    else pular();
  }
});

function gerarPedra() {
  pedras.push({ x: canvas.width + 20, w: 28, h: 34, contou: false });
}

function desenharPessoa(x, y, corRoupa, nome, beijando, eClara) {
  ctx.save();
  ctx.translate(x, y);

  // Nome
  ctx.font = "bold 13px sans-serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "#c9184a";
  ctx.fillText(nome, 15, -72);

  // Pernas
  ctx.fillStyle = "#2b2d42";
  ctx.fillRect(6, -16, 7, 16);
  ctx.fillRect(17, -16, 7, 16);

  // Corpo
  ctx.fillStyle = corRoupa;
  ctx.fillRect(4, -40, 22, 25);

  // Cabeca
  ctx.fillStyle = "#ffcdb2";
  ctx.beginPath();
  ctx.arc(15, -51, 13, 0, Math.PI * 2);
  ctx.fill();

  // Cabelo
  ctx.fillStyle = eClara ? "#4a2c2a" : "#3d251e";
  ctx.beginPath();
  ctx.arc(15, -54, 13.5, Math.PI, 0);
  ctx.fill();

  // Olho e boca
  ctx.fillStyle = "#2b2d42";
  ctx.beginPath();
  ctx.arc(eClara ? 10 : 20, -52, 2, 0, Math.PI * 2);
  ctx.fill();

  if (beijando) {
    ctx.fillStyle = "#ff4d6d";
    ctx.beginPath();
    ctx.arc(eClara ? 3 : 27, -48, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function atualizar() {
  if (estado === "JOGANDO") {
    gabriel.vy += 0.65;
    gabriel.y += gabriel.vy;
    if (gabriel.y >= CHAO) {
      gabriel.y = CHAO;
      gabriel.vy = 0;
      gabriel.noChao = true;
    }

    const ultima = pedras[pedras.length - 1];
    if (pontos + pedras.length < META && (!ultima || ultima.x < canvas.width - 210)) {
      gerarPedra();
    }

    for (let i = pedras.length - 1; i >= 0; i--) {
      const p = pedras[i];
      p.x -= vel;

      if (!p.contou && p.x + p.w < gabriel.x) {
        p.contou = true;
        pontos++;
        pontosEl.textContent = String(pontos);
        vel = Math.min(8.2, 5.2 + pontos * 0.1);

        if (pontos >= META) {
          pedras = [];
          clara.ativa = true;
          clara.x = canvas.width + 40;
          estado = "ENCONTRO";
          break;
        }
      }

      const bateu =
        gabriel.x + 22 > p.x + 4 &&
        gabriel.x + 6 < p.x + p.w - 4 &&
        gabriel.y > CHAO - p.h + 5;

      if (bateu) {
        estado = "PERDEU";
        msgFim.textContent = `Você pulou ${pontos} de ${META} pedras.`;
        fimTela.classList.remove("escondido");
        return;
      }

      if (p.x < -40) pedras.splice(i, 1);
    }
  } else if (estado === "ENCONTRO") {
    gabriel.y = CHAO;
    if (clara.x > 420) clara.x -= 4;
    if (gabriel.x < clara.x - 28) gabriel.x += 3.5;

    if (clara.x <= 420 && gabriel.x >= clara.x - 28) {
      gabriel.x = clara.x - 28;
      estado = "BEIJO";
      for (let i = 0; i < 15; i++) {
        coracoes.push({
          x: gabriel.x + 25 + (Math.random() - 0.5) * 30,
          y: CHAO - 65,
          vy: -1 - Math.random() * 1.8
        });
      }
    }
  } else if (estado === "BEIJO") {
    timerBeijo++;
    if (timerBeijo % 12 === 0) {
      coracoes.push({ x: gabriel.x + 25, y: CHAO - 65, vy: -1.4 });
    }
    coracoes.forEach((c) => (c.y += c.vy));
    if (timerBeijo > 140) {
      modalCarta.classList.add("aberta");
    }
  }
}

function desenhar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#ff8fa3";
  ctx.fillRect(0, CHAO, canvas.width, 6);
  ctx.fillStyle = "#f4acb7";
  ctx.fillRect(0, CHAO + 6, canvas.width, canvas.height - CHAO);

  ctx.fillStyle = "#8d99ae";
  pedras.forEach((p) => ctx.fillRect(p.x, CHAO - p.h, p.w, p.h));

  const beijando = estado === "BEIJO";
  if (clara.ativa) desenharPessoa(clara.x, clara.y, "#ff4d6d", "💖 Clara", beijando, true);
  desenharPessoa(gabriel.x, gabriel.y, "#3a86ff", "Gabriel", beijando, false);

  if (beijando) {
    ctx.font = "bold 16px sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#c9184a";
    ctx.fillText("Gabriel ❤️ Clara", gabriel.x + 28, CHAO - 95);
  }

  ctx.font = "18px sans-serif";
  coracoes.forEach((c) => ctx.fillText("💖", c.x, c.y));
}

function loop() {
  atualizar();
  desenhar();
  requestAnimationFrame(loop);
}

loop();
