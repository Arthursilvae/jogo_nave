let player;
let inimigos = [];
let inimigoEspecial = null;
let chefe = null;
let balasJogador = [];
let balasInimigo = [];
let powerUps = [];

let tela = 'inicio';
let tempo = 0;
let ultimoTiroInimigo = 0;
let velocidadePlayer = 5;
let fase = 1;
let pontosParaProximaFase = 300;
let chefeDerrotado = false;

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  if (tela === 'inicio') {
    telaInicio();
  } else if (tela === 'jogo') {
    jogar();
  } else if (tela === 'gameover') {
    telaGameOver();
  } else if (tela === 'vitoria') {
    telaVitoria();
  }
}

function telaInicio() {
  background(8, 10, 25);

  for (let i = 0; i < 70; i++) {
    fill(255, 255, 255, random(40, 140));
    noStroke();
    ellipse(random(width), random(height), random(1, 3));
  }

  fill(0, 255, 140);
  textSize(48);
  text('SPACE DEFENSE', width / 2, height * 0.28);

  fill(200);
  textSize(20);
  text('Destrua os inimigos e sobreviva', width / 2, height * 0.42);
  text('Derrote o chefe em cada fase', width / 2, height * 0.48);

  fill(255, 220, 50);
  textSize(18);
  text('SETAS = mover   |   ESPAÇO = atirar', width / 2, height * 0.62);

  fill(0, 255, 180);
  textSize(22);
  text('Pressione ENTER para começar', width / 2, height * 0.78);
}

function telaGameOver() {
  background(25, 5, 10);

  fill(255, 60, 60);
  textSize(52);
  text('GAME OVER', width / 2, height * 0.3);

  fill(255);
  textSize(24);
  text('Pontuação: ' + player.pontos, width / 2, height * 0.48);
  text('Fase alcançada: ' + fase, width / 2, height * 0.56);

  fill(255, 200, 50);
  textSize(20);
  text('Pressione R para jogar novamente', width / 2, height * 0.75);
}

function telaVitoria() {
  background(5, 25, 15);

  fill(50, 255, 150);
  textSize(48);
  text('VOCÊ VENCEU!', width / 2, height * 0.3);

  fill(255);
  textSize(24);
  text('Pontuação Final: ' + player.pontos, width / 2, height * 0.48);
  text('Fases completadas: ' + fase, width / 2, height * 0.56);

  fill(255, 220, 80);
  textSize(20);
  text('Pressione R para jogar novamente', width / 2, height * 0.75);
}

function jogar() {
  background(10, 12, 28);

  for (let i = 0; i < 50; i++) {
    fill(255, 255, 255, 50);
    noStroke();
    ellipse((frameCount * 0.4 + i * 55) % width, (i * 51) % height, 2);
  }

  tempo = int(millis() / 1000);

  player.show();
  controles();
  desenharHUD();

  for (let i = inimigos.length - 1; i >= 0; i--) {
    inimigos[i].show();
    inimigos[i].automove(width);

    if (
      collideRectRect(
        player.x - 14,
        player.y - 16,
        36,
        32,
        inimigos[i].x,
        inimigos[i].y,
        inimigos[i].w,
        inimigos[i].h
      )
    ) {
      player.tomarDano(14);
      inimigos.splice(i, 1);
      if (player.getVida() <= 0) tela = 'gameover';
    }
  }

  if (inimigoEspecial) {
    inimigoEspecial.show();
    inimigoEspecial.automove(width);

    if (
      collideRectRect(
        player.x - 14,
        player.y - 16,
        36,
        32,
        inimigoEspecial.x,
        inimigoEspecial.y,
        inimigoEspecial.w,
        inimigoEspecial.h
      )
    ) {
      player.tomarDano(18);
      inimigoEspecial = null;
      if (player.getVida() <= 0) tela = 'gameover';
    }
  }

  if (chefe) {
    chefe.show();
    chefe.automove(width);

    if (
      collideRectRect(
        player.x - 14,
        player.y - 16,
        36,
        32,
        chefe.x,
        chefe.y,
        chefe.w,
        chefe.h
      )
    ) {
      player.tomarDano(16);
      if (player.getVida() <= 0) tela = 'gameover';
    }
  }

  for (let i = balasJogador.length - 1; i >= 0; i--) {
    balasJogador[i].show();
    balasJogador[i].automove(9);

    if (balasJogador[i].x < -20) {
      balasJogador.splice(i, 1);
      continue;
    }

    for (let j = inimigos.length - 1; j >= 0; j--) {
      if (
        balasJogador[i] &&
        collideRectCircle(
          inimigos[j].x,
          inimigos[j].y,
          inimigos[j].w,
          inimigos[j].h,
          balasJogador[i].x,
          balasJogador[i].y,
          10
        )
      ) {
        inimigos.splice(j, 1);
        balasJogador.splice(i, 1);
        player.pontos += 15;
        break;
      }
    }

    if (inimigoEspecial && balasJogador[i]) {
      if (
        collideRectCircle(
          inimigoEspecial.x,
          inimigoEspecial.y,
          inimigoEspecial.w,
          inimigoEspecial.h,
          balasJogador[i].x,
          balasJogador[i].y,
          10
        )
      ) {
        let morreu = inimigoEspecial.tomarDano();
        balasJogador.splice(i, 1);
        if (morreu) {
          inimigoEspecial = null;
          player.pontos += 60;
        }
      }
    }

    if (chefe && balasJogador[i]) {
      if (
        collideRectCircle(
          chefe.x,
          chefe.y,
          chefe.w,
          chefe.h,
          balasJogador[i].x,
          balasJogador[i].y,
          10
        )
      ) {
        let morreu = chefe.tomarDano();
        balasJogador.splice(i, 1);
        if (morreu) {
          chefe = null;
          chefeDerrotado = true;
          player.pontos += 200;
          avancarFase();
        }
      }
    }
  }

  for (let i = balasInimigo.length - 1; i >= 0; i--) {
    balasInimigo[i].show();
    balasInimigo[i].automove(5.5);

    if (balasInimigo[i].x > width + 20) {
      balasInimigo.splice(i, 1);
      continue;
    }

    if (
      collideCircleCircle(
        player.x + 6,
        player.y,
        28,
        balasInimigo[i].x,
        balasInimigo[i].y,
        10
      )
    ) {
      player.tomarDano(9);
      balasInimigo.splice(i, 1);
      if (player.getVida() <= 0) tela = 'gameover';
    }
  }

  for (let i = powerUps.length - 1; i >= 0; i--) {
    powerUps[i].show();
    powerUps[i].moverPara(player.x, player.y);

    let distancia = dist(player.x, player.y, powerUps[i].x, powerUps[i].y);
    if (distancia < 34) {
      if (powerUps[i].tipo === 'vida') {
        player.recuperarVida(35);
      } else {
        velocidadePlayer = 8;
        setTimeout(() => {
          velocidadePlayer = 5;
        }, 5000);
      }
      powerUps.splice(i, 1);
    }
  }

  if (!chefe) {
    if (frameCount % (65 - fase * 5) === 0 && inimigos.length < 3 + fase) {
      inimigos.push(Inimigo.criarInimigo());
    }

    if (frameCount % 280 === 0 && !inimigoEspecial && random() > 0.3) {
      inimigoEspecial = InimigoEspecial.criarEspecial();
    }
  }

  if (millis() - ultimoTiroInimigo > 1500 - fase * 80) {
    inimigosAtiram();
    ultimoTiroInimigo = millis();
  }

  if (frameCount % 200 === 0 && powerUps.length < 2) {
    powerUps.push(PowerUp.criarAleatorio());
  }

  if (!chefe && player.pontos >= pontosParaProximaFase && !chefeDerrotado) {
    iniciarChefe();
  }
}

function controles() {
  if (keyIsDown(UP_ARROW)) {
    player.y = constrain(player.y - velocidadePlayer, 30, height - 30);
  }
  if (keyIsDown(DOWN_ARROW)) {
    player.y = constrain(player.y + velocidadePlayer, 30, height - 30);
  }
}

function desenharHUD() {
  noStroke();
  fill(30);
  rect(25, height - 40, 180, 18, 5);

  let corVida =
    player.getVida() > 35 ? color(50, 255, 100) : color(255, 50, 50);
  fill(corVida);
  rect(25, height - 40, player.getVida() * 1.8, 18, 5);

  fill(255);
  textSize(16);
  textAlign(LEFT);
  text('VIDA', 25, height - 48);
  text('PTS: ' + player.pontos, 230, height - 28);
  text('FASE: ' + fase, 400, height - 28);
  textAlign(CENTER, CENTER);
}

function inimigosAtiram() {
  if (inimigos.length > 0 && random() > 0.28) {
    let i = floor(random(inimigos.length));
    let b = new Bullet(
      inimigos[i].x + inimigos[i].w,
      inimigos[i].y + inimigos[i].h / 2,
      1
    );
    balasInimigo.push(b);
  }

  if (inimigoEspecial && random() > 0.22) {
    let b = new Bullet(
      inimigoEspecial.x + inimigoEspecial.w,
      inimigoEspecial.y + inimigoEspecial.h / 2,
      1
    );
    balasInimigo.push(b);
  }

  if (chefe && random() > 0.18) {
    let b1 = new Bullet(chefe.x + chefe.w, chefe.y + 12, 1);
    let b2 = new Bullet(chefe.x + chefe.w, chefe.y + chefe.h - 12, 1);
    balasInimigo.push(b1);
    balasInimigo.push(b2);
  }
}

function iniciarChefe() {
  inimigos = [];
  inimigoEspecial = null;
  balasInimigo = [];
  chefe = Chefe.criarChefe();
  chefeDerrotado = false;
}

function avancarFase() {
  fase++;
  pontosParaProximaFase += 400;

  if (fase > 3) {
    tela = 'vitoria';
    return;
  }

  player.recuperarVida(40);
  inimigos = [];
  inimigoEspecial = null;
  balasInimigo = [];
  chefeDerrotado = false;
}

function keyPressed() {
  if (tela === 'inicio' && keyCode === ENTER) {
    iniciarJogo();
  }

  if (tela === 'jogo' && keyCode === 32) {
    let b = new Bullet(player.x - 10, player.y, -1);
    balasJogador.push(b);
  }

  if (
    (tela === 'gameover' || tela === 'vitoria') &&
    (key === 'r' || key === 'R')
  ) {
    iniciarJogo();
  }
}

function iniciarJogo() {
  player = Player.criarJogador();
  inimigos = [];
  inimigoEspecial = null;
  chefe = null;
  balasJogador = [];
  balasInimigo = [];
  powerUps = [];
  velocidadePlayer = 5;
  fase = 1;
  pontosParaProximaFase = 300;
  chefeDerrotado = false;
  ultimoTiroInimigo = millis();
  tela = 'jogo';
}
