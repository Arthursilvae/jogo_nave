class Chefe extends InimigoEspecial {
  #vidaMaxima;

  constructor(x, y) {
    super(x, y);
    this.w = 60;
    this.h = 42;
    this.#vidaMaxima = 14;
    this.vidaAtual = 14;
    this.setCor("#ff2244");
    this.setVelocidade(1.6);
  }

  getVidaMaxima() {
    return this.#vidaMaxima;
  }

  setVidaMaxima(valor) {
    this.#vidaMaxima = valor;
  }

  show() {
    push();
    translate(this.x + this.w / 2, this.y + this.h / 2);
    fill(this.getCor());
    stroke(255, 80, 80);
    strokeWeight(2);
    triangle(-30, 0, 26, -22, 26, 22);
    fill(255, 200, 50);
    noStroke();
    ellipse(-10, 0, 14, 14);
    fill(255);
    textSize(15);
    textAlign(CENTER, CENTER);
    text(this.vidaAtual, 6, 1);
    pop();
  }

  automove(limite) {
    this.x += this.getVelocidade();
    if (this.x > limite - 80) {
      this.setVelocidade(-1.6);
    }
    if (this.x < 30) {
      this.setVelocidade(1.6);
    }
    this.y += sin(frameCount * 0.025) * 1.5;
    this.y = constrain(this.y, 40, height - 60);
  }

  static criarChefe() {
    return new Chefe(50, height / 2 - 20);
  }
}