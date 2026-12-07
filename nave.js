class Nave {
  #cor;

  constructor(x, y, cor) {
    this.x = x;
    this.y = y;
    this.#cor = cor;
    this.tamanho = 22;
  }

  getCor() {
    return this.#cor;
  }

  setCor(novaCor) {
    this.#cor = novaCor;
  }

  show() {
    fill(this.#cor);
    noStroke();
    square(this.x, this.y, this.tamanho);
  }

  static criarPosicaoAleatoria() {
    return {
      x: random(40, width - 40),
      y: random(40, height - 40)
    };
  }
}