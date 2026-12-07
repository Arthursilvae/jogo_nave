class Player extends Nave {
  #vida;

  constructor(x, y, cor) {
    super(x, y, cor);
    this.#vida = 100;
    this.pontos = 0;
  }

  getVida() {
    return this.#vida;
  }

  setVida(valor) {
    this.#vida = constrain(valor, 0, 100);
  }

  show() {
    push();
    translate(this.x, this.y);
    fill(this.getCor());
    noStroke();
    triangle(20, 0, -12, -16, -12, 16);
    fill(255, 200, 0);
    triangle(10, 0, -6, -7, -6, 7);
    pop();
  }

  static criarJogador() {
    return new Player(width - 90, height / 2, "#ff3333");
  }

  tomarDano(valor) {
    this.setVida(this.getVida() - valor);
  }

  recuperarVida(valor) {
    this.setVida(this.getVida() + valor);
  }
}