class PowerUp {
  constructor(x, y, tipo) {
    this.x = x;
    this.y = y;
    this.tipo = tipo;
    this.tamanho = 20;
    this.ativo = true;
    this.velocidade = 2.5;
  }

  show() {
    if (!this.ativo) return;

    noStroke();
    if (this.tipo === "vida") {
      fill(40, 255, 100);
      ellipse(this.x, this.y, this.tamanho);
      fill(255);
      textSize(16);
      textAlign(CENTER, CENTER);
      text("+", this.x, this.y + 1);
    } else {
      fill(40, 170, 255);
      ellipse(this.x, this.y, this.tamanho);
      fill(255);
      textSize(15);
      textAlign(CENTER, CENTER);
      text("»", this.x, this.y + 1);
    }
  }

  moverPara(playerX, playerY) {
    let angulo = atan2(playerY - this.y, playerX - this.x);
    this.x += cos(angulo) * this.velocidade;
    this.y += sin(angulo) * this.velocidade;
  }

  static criarAleatorio() {
    let tipo = random() > 0.45 ? "vida" : "velocidade";
    return new PowerUp(random(80, width * 0.5), random(60, height - 60), tipo);
  }
}