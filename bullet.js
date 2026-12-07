class Bullet {
  constructor(x, y, direcao = -1) {
    this.x = x;
    this.y = y;
    this.direcao = direcao;
    this.raio = 5;
  }

  show() {
    noStroke();
    if (this.direcao === -1) {
      fill(255, 255, 80);
    } else {
      fill(255, 130, 40);
    }
    ellipse(this.x, this.y, this.raio * 2);
  }

  automove(velocidade = 7) {
    this.x += this.direcao * velocidade;
  }
}