const canvas = document.getElementById("jogo");
const ctx = canvas.getContext("2d");
const pontosEl = document.getElementById("pontos");
const inicioTela = document.getElementById("inicioTela");
const fimTela = document.getElementById("fimTela");
const msgFim = document.getElementById("msgFim");
const modalCarta = document.getElementById("modalCarta");

const CHAO = 282;
const META = 25;
let estado = "INICIO"; // INICIO, JOGANDO, PERDEU, ENCONTRO, BEIJO
let pontos = 0;
let vel = 4.4; // Velocidade mais calma e justa
let passo = 0;
let timerBeijo = 0;
let pedras = [];
let coracoes = [];
let nuvens = [
  { x: 110, y: 55, r: 18 },
  { x: 380, y: 42, r: 22 },
  { x: 640, y: 65, r: 16 }
];

const gabriel = { x: 105, y: CHAO, vy: 0, noChao: true };
const clara = { x: 840, y: CHAO, ativa: false };

function comecar() {
  pontos = 0;
  vel = 4.4;
  passo = 0;
  timerBeijo = 0;
  pedras = [];
  coracoes = [];
  gabriel.x = 105;
  gabriel.y = CHAO;
  gabriel.vy = 0;
  gabriel.noChao = true;
  clara.x = 840;
  clara.ativa = false;
  pontosEl.textContent = "0";
  inicioTela.classList.add("escondido");
  fimTela.classList.add("escondido");
  modalCarta.classList.remove("aberta");
  estado = "JOGANDO";
}

function pular() {
  if (estado === "JOGANDO" && gabriel.noChao) {
    gabriel.vy = -12.8;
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
  const variacoes = [
    { w: 26, h: 28 },
    { w: 32, h: 33 },
    { w: 36, h: 26 }
  ];
  const escolha = variacoes[Math.floor(Math.random() * variacoes.length)];
  pedras.push({
    x: canvas.width + 30,
    w: escolha.w,
    h: escolha.h,
    contou: false,
    flor: Math.random() > 0.5
  });
}

function desenharCenario() {
  // Céu em degradê suave
  const grad = ctx.createLinearGradient(0, 0, 0, CHAO);
  grad.addColorStop(0, "#ffd6e0");
  grad.addColorStop(1, "#fff1e6");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, CHAO);

  // Sol
  ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
  ctx.beginPath();
  ctx.arc(690, 62, 30, 0, Math.PI * 2);
  ctx.fill();

  // Nuvens
  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  nuvens.forEach((n) => {
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.arc(n.x + n.r * 0.9, n.y - 4, n.r * 1.1, 0, Math.PI * 2);
    ctx.arc(n.x + n.r * 1.9, n.y, n.r * 0.85, 0, Math.PI * 2);
    ctx.fill();
  });

  // Chão
  ctx.fillStyle = "#ff8fa3";
  ctx.fillRect(0, CHAO, canvas.width, 6);
  ctx.fillStyle = "#f4acb7";
  ctx.fillRect(0, CHAO + 6, canvas.width, canvas.height - CHAO);

  // Detalhes no chão
  ctx.fillStyle = "#e5989b";
  for (let i = 0; i < 14; i++) {
    const desloc = estado === "JOGANDO" || estado === "ENCONTRO" ? passo * vel : 0;
    const px = (((i * 68 - desloc) % canvas.width) + canvas.width) % canvas.width;
    ctx.fillRect(px, CHAO + 18 + (i % 2) * 14, 14, 3);
  }
}

function desenharPedra(p) {
  ctx.save();
  ctx.translate(p.x, CHAO);

  // Sombra
  ctx.fillStyle = "rgba(89, 13, 34, 0.16)";
  ctx.beginPath();
  ctx.ellipse(p.w / 2, 2, p.w * 0.55, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Corpo da pedra
  ctx.fillStyle = "#8d99ae";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(p.w * 0.2, -p.h * 0.8);
  ctx.lineTo(p.w * 0.55, -p.h);
  ctx.lineTo(p.w * 0.9, -p.h * 0.65);
  ctx.lineTo(p.w, 0);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#5c677d";
  ctx.lineWidth = 2;
  ctx.stroke();

  if (p.flor) {
    ctx.fillStyle = "#ff758f";
    ctx.beginPath();
    ctx.arc(p.w * 0.72, -p.h * 0.68, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function desenharPessoa(x, y, corRoupa, nome, beijando, eClara) {
  ctx.save();
  ctx.translate(x, y);

  // Sombra
  ctx.fillStyle = "rgba(89, 13, 34, 0.16)";
  ctx.beginPath();
  ctx.ellipse(15, 2, 15, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Plaquinha com nome
  ctx.font = "bold 12px sans-serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.fillRect(-16, -86, 62, 18);
  ctx.fillStyle = "#c9184a";
  ctx.fillText(nome, 15, -73);

  // Perninhas animadas
  const balanco = beijando || !gabriel.noChao ? 0 : Math.sin(passo * 0.35) * 4;
  ctx.fillStyle = "#2b2d42";
  ctx.fillRect(6, -16 + balanco * 0.4, 7, 16);
  ctx.fillRect(17, -16 - balanco * 0.4, 7, 16);

  // Corpo
  ctx.fillStyle = corRoupa;
  ctx.fillRect(4, -40, 22, 25);

  // Cabeça
  ctx.save();
  ctx.translate(15, -51);
  if (beijando) ctx.rotate(eClara ? -0.15 : 0.15);

  ctx.fillStyle = "#ffcdb2";
  ctx.beginPath();
  ctx.arc(0, 0, 13, 0, Math.PI * 2);
  ctx.fill();

  // Cabelo
  ctx.fillStyle = eClara ? "#4a2c2a" : "#3d251e";
  ctx.beginPath();
  ctx.arc(0, -3, 13.5, Math.PI, 0);
  ctx.fill();
  if (eClara) {
    ctx.fillRect(-13, -3, 26, 16);
    ctx.fillStyle = "#ff758f";
    ctx.beginPath();
    ctx.arc(8, -14, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Olho
  ctx.fillStyle = "#2b2d42";
  ctx.beginPath();
  ctx.arc(eClara ? -5 : 5, -1, 2, 0, Math.PI * 2);
  ctx.fill();

  // Bochecha e boca/beijo
  ctx.fillStyle = "rgba(255, 77, 109, 0.45)";
  ctx.beginPath();
  ctx.arc(eClara ? -5 : 5, 3, 2.8, 0, Math.PI * 2);
  ctx.fill();

  if (beijando) {
    ctx.fillStyle = "#ff4d6d";
    ctx.beginPath();
    ctx.arc(eClara ? -12 : 12, 3, 2.8, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = "#c9184a";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(eClara ? -4 : 4, 3, 3.5, 0.2, Math.PI - 0.2);
    ctx.stroke();
  }

  ctx.restore();
  ctx.restore();
}

function atualizar() {
  passo++;
  nuvens.forEach((n) => {
    n.x -= 0.35;
    if (n.x < -70) n.x = canvas.width + 50;
  });

  if (estado === "JOGANDO") {
    gabriel.vy += 0.62;
    gabriel.y += gabriel.vy;
    if (gabriel.y >= CHAO) {
      gabriel.y = CHAO;
      gabriel.vy = 0;
      gabriel.noChao = true;
    }

    // Espaçamento maior entre pedras para ficar mais tranquilo
    const ultima = pedras[pedras.length - 1];
    if (pontos + pedras.length < META && (!ultima || ultima.x < canvas.width - 265)) {
      gerarPedra();
    }

    for (let i = pedras.length - 1; i >= 0; i--) {
      const p = pedras[i];
      p.x -= vel;

      if (!p.contou && p.x + p.w < gabriel.x) {
        p.contou = true;
        pontos++;
        pontosEl.textContent = String(pontos);
        vel = Math.min(6.6, 4.4 + pontos * 0.08);

        if (pontos >= META) {
          pedras = [];
          clara.ativa = true;
          clara.x = canvas.width + 40;
          estado = "ENCONTRO";
          break;
        }
      }

      // Colisão um pouco mais justa (perdoa raspões bem leves)
      const bateu =
        gabriel.x + 20 > p.x + 7 &&
        gabriel.x + 8 < p.x + p.w - 7 &&
        gabriel.y > CHAO - p.h + 8;

      if (bateu) {
        estado = "PERDEU";
        msgFim.textContent = `Você pulou ${pontos} de ${META} pedras. Quase lá!`;
        fimTela.classList.remove("escondido");
        return;
      }

      if (p.x < -50) pedras.splice(i, 1);
    }
  } else if (estado === "ENCONTRO") {
    gabriel.y = CHAO;
    if (clara.x > 420) clara.x -= 3.8;
    if (gabriel.x < clara.x - 26) gabriel.x += 3.4;

    if (clara.x <= 420 && gabriel.x >= clara.x - 26) {
      gabriel.x = clara.x - 26;
      estado = "BEIJO";
      for (let i = 0; i < 16; i++) {
        coracoes.push({
          x: gabriel.x + 25 + (Math.random() - 0.5) * 34,
          y: CHAO - 68,
          vy: -1 - Math.random() * 1.6
        });
      }
    }
  } else if (estado === "BEIJO") {
    timerBeijo++;
    if (timerBeijo % 12 === 0) {
      coracoes.push({
        x: gabriel.x + 25 + (Math.random() - 0.5) * 24,
        y: CHAO - 68,
        vy: -1.3
      });
    }
    coracoes.forEach((c) => (c.y += c.vy));
    if (timerBeijo > 150) {
      modalCarta.classList.add("aberta");
    }
  }
}

function desenhar() {
  desenharCenario();
  pedras.forEach(desenharPedra);

  const beijando = estado === "BEIJO";
  if (clara.ativa) desenharPessoa(clara.x, clara.y, "#ff4d6d", "💖 Clara", beijando, true);
  desenharPessoa(gabriel.x, gabriel.y, "#3a86ff", "Gabriel", beijando, false);

  if (beijando) {
    ctx.font = "bold 16px sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#c9184a";
    ctx.fillText("Gabriel ❤️ Clara", gabriel.x + 26, CHAO - 98);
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
                                          
