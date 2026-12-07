class Inimigo extends Nave {
  #velocidade;

  constructor(x, y, cor, largura = 30, altura = 20) {
    super(x, y, cor);
    this.w = largura;
    this.h = altura;
    this.#velocidade = random(2.2, 3.5);
  }

  getVelocidade() {
    return this.#velocidade;
  }

  setVelocidade(valor) {
    this.#velocidade = valor;
  }

  show() {
    push();
    translate(this.x + this.w / 2, this.y + this.h / 2);
    fill(this.getCor());
    noStroke();
    triangle(-16, 0, 14, -12, 14, 12);
    fill(255, 80, 80);
    ellipse(-5, 0, 9, 9);
    pop();
  }

  automove(limite) {
    this.x += this.#velocidade;
    if (this.x > limite + 30) {
      this.x = -this.w;
      this.y = random(40, height - 40);
    }
  }

  static criarInimigo() {
    let pos = Nave.criarPosicaoAleatoria();
    return new Inimigo(-40, pos.y, "#4488ff");
  }
}