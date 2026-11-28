
const canvas = document.getElementById("jogo");
const ctx = canvas.getContext("2d");
const pontosEl = document.getElementById("pontos");
const inicioTela = document.getElementById("inicioTela");
const fimTela = document.getElementById("fimTela");
const msgFim = document.getElementById("msgFim");
const modalCarta = document.getElementById("modalCarta");

const CHAO = 284;
const META = 25;
let estado = "INICIO"; // INICIO, JOGANDO, PERDEU, ENCONTRO, BEIJO
let pontos = 0;
let vel = 4.5;
let passo = 0;
let timerBeijo = 0;
let pedras = [];
let coracoes = [];
let estrelas = [
  { x: 90, y: 38, r: 1.8, fase: 0 },
  { x: 230, y: 62, r: 2.2, fase: 1.4 },
  { x: 370, y: 32, r: 1.6, fase: 2.5 },
  { x: 520, y: 54, r: 2.0, fase: 0.8 },
  { x: 650, y: 36, r: 1.7, fase: 3.1 }
];
let nuvens = [
  { x: 130, y: 62, s: 1.0, v: 0.3 },
  { x: 410, y: 48, s: 0.85, v: 0.25 },
  { x: 670, y: 72, s: 1.1, v: 0.35 }
];

const gabriel = { x: 108, y: CHAO, vy: 0, noChao: true };
const clara = { x: 840, y: CHAO, ativa: false };

function comecar() {
  pontos = 0;
  vel = 4.5;
  passo = 0;
  timerBeijo = 0;
  pedras = [];
  coracoes = [];
  gabriel.x = 108;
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
    gabriel.vy = -12.9;
    gabriel.noChao = false;
    for (let i = 0; i < 3; i++) {
      coracoes.push({
        x: gabriel.x + 12 + (Math.random() - 0.5) * 18,
        y: CHAO - 8,
        vy: -1.1 - Math.random() * 0.8,
        vx: (Math.random() - 0.5) * 0.8,
        emoji: "💕"
      });
    }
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
  const tipos = [
    { w: 26, h: 28 },
    { w: 32, h: 33 },
    { w: 38, h: 26 }
  ];
  const escolha = tipos[Math.floor(Math.random() * tipos.length)];
  pedras.push({
    x: canvas.width + 30,
    w: escolha.w,
    h: escolha.h,
    contou: false,
    flor: Math.random() > 0.45
  });
}

function desenharCoracaoVetorial(x, y, tam, cor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = cor;
  ctx.beginPath();
  ctx.moveTo(0, tam * 0.35);
  ctx.bezierCurveTo(-tam * 0.6, -tam * 0.2, -tam, tam * 0.45, 0, tam);
  ctx.bezierCurveTo(tam, tam * 0.45, tam * 0.6, -tam * 0.2, 0, tam * 0.35);
  ctx.fill();
  ctx.restore();
}

function desenharCenario() {
  // Céu romântico em degradê
  const ceu = ctx.createLinearGradient(0, 0, 0, CHAO);
  ceu.addColorStop(0, "#ffc2d1");
  ceu.addColorStop(0.55, "#ffe5ec");
  ceu.addColorStop(1, "#fff1e6");
  ctx.fillStyle = ceu;
  ctx.fillRect(0, 0, canvas.width, CHAO);

  // Estrelinhas suaves
  estrelas.forEach((st) => {
    const brilho = 0.45 + Math.sin(passo * 0.06 + st.fase) * 0.35;
    ctx.fillStyle = `rgba(255, 255, 255, ${brilho})`;
    ctx.beginPath();
    ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Sol quentinho
  ctx.fillStyle = "rgba(255, 250, 240, 0.78)";
  ctx.beginPath();
  ctx.arc(685, 64, 32, 0, Math.PI * 2);
  ctx.fill();

  // Montanhas ao fundo
  ctx.fillStyle = "rgba(255, 179, 193, 0.45)";
  ctx.beginPath();
  ctx.moveTo(0, CHAO);
  ctx.lineTo(140, 195);
  ctx.lineTo(290, CHAO);
  ctx.lineTo(470, 180);
  ctx.lineTo(660, CHAO);
  ctx.lineTo(780, 205);
  ctx.lineTo(780, CHAO);
  ctx.closePath();
  ctx.fill();

  // Nuvens fofas
  nuvens.forEach((n) => {
    ctx.save();
    ctx.translate(n.x, n.y);
    ctx.scale(n.s, n.s);
    ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
    ctx.beginPath();
    ctx.arc(0, 0, 18, 0, Math.PI * 2);
    ctx.arc(18, -5, 22, 0, Math.PI * 2);
    ctx.arc(38, 0, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // Faixa de grama e chão
  ctx.fillStyle = "#ff758f";
  ctx.fillRect(0, CHAO - 3, canvas.width, 7);
  ctx.fillStyle = "#f4acb7";
  ctx.fillRect(0, CHAO + 4, canvas.width, canvas.height - CHAO);

  // Detalhes no chão
  ctx.fillStyle = "#e5989b";
  const desloc = estado === "JOGANDO" || estado === "ENCONTRO" ? passo * vel : 0;
  for (let i = 0; i < 14; i++) {
    const px = (((i * 68 - desloc) % canvas.width) + canvas.width) % canvas.width;
    ctx.fillRect(px, CHAO + 18 + (i % 2) * 14, 15, 3);
  }
}

function desenharPedra(p) {
  ctx.save();
  ctx.translate(p.x, CHAO);

  // Sombra
  ctx.fillStyle = "rgba(89, 13, 34, 0.18)";
  ctx.beginPath();
  ctx.ellipse(p.w / 2, 3, p.w * 0.56, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pedra com volume e destaque
  ctx.fillStyle = "#8d99ae";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(p.w * 0.18, -p.h * 0.78);
  ctx.lineTo(p.w * 0.52, -p.h);
  ctx.lineTo(p.w * 0.88, -p.h * 0.66);
  ctx.lineTo(p.w, 0);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#adb5bd";
  ctx.beginPath();
  ctx.moveTo(p.w * 0.18, -p.h * 0.78);
  ctx.lineTo(p.w * 0.52, -p.h);
  ctx.lineTo(p.w * 0.45, -p.h * 0.35);
  ctx.lineTo(p.w * 0.1, -p.h * 0.25);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#5c677d";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(p.w * 0.18, -p.h * 0.78);
  ctx.lineTo(p.w * 0.52, -p.h);
  ctx.lineTo(p.w * 0.88, -p.h * 0.66);
  ctx.lineTo(p.w, 0);
  ctx.closePath();
  ctx.stroke();

  if (p.flor) {
    ctx.fillStyle = "#ff4d6d";
    ctx.beginPath();
    ctx.arc(p.w * 0.74, -p.h * 0.68, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff0f3";
    ctx.beginPath();
    ctx.arc(p.w * 0.74, -p.h * 0.68, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function desenharPessoa(x, y, corRoupa, nome, beijando, eClara) {
  ctx.save();
  ctx.translate(x, y);

  // Sombra
  ctx.fillStyle = "rgba(89, 13, 34, 0.18)";
  ctx.beginPath();
  ctx.ellipse(15, 3, 16, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Plaquinha arredondada do nome
  ctx.font = "bold 12px sans-serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
  ctx.fillRect(-19, -88, 68, 19);
  ctx.strokeStyle = "#ffb3c1";
  ctx.lineWidth = 1.2;
  ctx.strokeRect(-19, -88, 68, 19);
  ctx.fillStyle = "#c9184a";
  ctx.fillText(nome, 15, -74);

  // Perninhas e tênis
  const balanco = beijando || !gabriel.noChao ? 0 : Math.sin(passo * 0.35) * 4.5;
  ctx.fillStyle = "#2b2d42";
  ctx.fillRect(6, -16 + balanco * 0.35, 7, 15);
  ctx.fillRect(17, -16 - balanco * 0.35, 7, 15);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(5, -3 + balanco * 0.35, 9, 4);
  ctx.fillRect(17, -3 - balanco * 0.35, 9, 4);

  // Corpo e coraçãozinho na camiseta do Gabriel
  ctx.fillStyle = corRoupa;
  ctx.fillRect(4, -41, 22, 26);
  if (!eClara) {
    desenharCoracaoVetorial(15, -35, 7, "#ffccd5");
  } else {
    ctx.fillStyle = "#ffe5ec";
    ctx.beginPath();
    ctx.arc(15, -33, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Bracinho
  ctx.fillStyle = "#ffcdb2";
  if (beijando) {
    ctx.fillRect(eClara ? -4 : 22, -37, 12, 5);
  } else {
    const aceno = eClara ? Math.sin(passo * 0.25) * 4 : 0;
    ctx.fillRect(eClara ? 2 : 12, -37 + aceno * 0.4, 6, 12);
  }

  // Cabeça
  ctx.save();
  ctx.translate(15, -52);
  if (beijando) ctx.rotate(eClara ? -0.16 : 0.16);

  ctx.fillStyle = "#ffcdb2";
  ctx.beginPath();
  ctx.arc(0, 0, 13.5, 0, Math.PI * 2);
  ctx.fill();

  // Cabelo
  ctx.fillStyle = eClara ? "#4a2c2a" : "#3d251e";
  ctx.beginPath();
  ctx.arc(0, -3, 14, Math.PI, 0);
  ctx.fill();

  if (eClara) {
    ctx.fillRect(-13.5, -3, 27, 17);
    ctx.fillStyle = "#ff4d6d";
    ctx.beginPath();
    ctx.arc(8, -14, 4.2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Topetinho do Gabriel
    ctx.beginPath();
    ctx.moveTo(-2, -16);
    ctx.quadraticCurveTo(5, -21, 10, -13);
    ctx.fill();
  }

  // Olho
  ctx.fillStyle = "#2b2d42";
  if (beijando) {
    ctx.strokeStyle = "#2b2d42";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(eClara ? -5 : 5, -1, 2.5, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(eClara ? -5 : 5, -1, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Bochecha corada
  ctx.fillStyle = "rgba(255, 77, 109, 0.48)";
  ctx.beginPath();
  ctx.arc(eClara ? -5 : 5, 3.2, 3, 0, Math.PI * 2);
  ctx.fill();

  // Boca ou beijo
  if (beijando) {
    ctx.fillStyle = "#ff4d6d";
    ctx.beginPath();
    ctx.arc(eClara ? -12.5 : 12.5, 3, 2.8, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = "#c9184a";
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.arc(eClara ? -4 : 4, 3, 3.6, 0.2, Math.PI - 0.2);
    ctx.stroke();
  }

  ctx.restore();
  ctx.restore();
}

function atualizar() {
  passo++;
  nuvens.forEach((n) => {
    n.x -= n.v;
    if (n.x < -75) n.x = canvas.width + 55;
  });

  if (estado === "JOGANDO") {
    gabriel.vy += 0.62;
    gabriel.y += gabriel.vy;
    if (gabriel.y >= CHAO) {
      gabriel.y = CHAO;
      gabriel.vy = 0;
      gabriel.noChao = true;
    }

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
        vel = Math.min(6.6, 4.5 + pontos * 0.08);

        if (pontos >= META) {
          pedras = [];
          clara.ativa = true;
          clara.x = canvas.width + 40;
          estado = "ENCONTRO";
          break;
        }
      }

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
      for (let i = 0; i < 18; i++) {
        coracoes.push({
          x: gabriel.x + 26 + (Math.random() - 0.5) * 36,
          y: CHAO - 68,
          vy: -1.1 - Math.random() * 1.6,
          vx: (Math.random() - 0.5) * 1.2,
          emoji: i % 2 === 0 ? "💖" : "✨"
        });
      }
    }
  } else if (estado === "BEIJO") {
    timerBeijo++;
    if (timerBeijo % 10 === 0) {
      coracoes.push({
        x: gabriel.x + 26 + (Math.random() - 0.5) * 28,
        y: CHAO - 68,
        vy: -1.3,
        vx: (Math.random() - 0.5) * 0.8,
        emoji: "💖"
      });
    }
    coracoes.forEach((c) => {
      c.y += c.vy;
      c.x += c.vx || 0;
    });
    if (timerBeijo > 155) {
      modalCarta.classList.add("aberta");
    }
  }

  if (estado === "JOGANDO" || estado === "ENCONTRO") {
    coracoes.forEach((c) => {
      c.y += c.vy;
      c.x += c.vx || 0;
    });
  }
}

function desenhar() {
  desenharCenario();
  pedras.forEach(desenharPedra);

  const beijando = estado === "BEIJO";
  if (clara.ativa) desenharPessoa(clara.x, clara.y, "#ff4d6d", "💖 Clara", beijando, true);
  desenharPessoa(gabriel.x, gabriel.y, "#3a86ff", "Gabriel", beijando, false);

  if (beijando) {
    const pulso = 1 + Math.sin(timerBeijo * 0.14) * 0.14;
    desenharCoracaoVetorial(gabriel.x + 26, CHAO - 118, 22 * pulso, "#ff4d6d");
    ctx.font = "bold 15px sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#c9184a";
    ctx.fillText("Gabriel ❤️ Clara", gabriel.x + 26, CHAO - 126);
  }

  ctx.font = "18px sans-serif";
  coracoes.forEach((c) => ctx.fillText(c.emoji || "💖", c.x, c.y));
}

function loop() {
  atualizar();
  desenhar();
  requestAnimationFrame(loop);
}

loop();
          
