class InimigoEspecial extends Inimigo {
  #vidaMaxima;

  constructor(x, y) {
    super(x, y, "#aa44ff", 40, 28);
    this.#vidaMaxima = 4;
    this.vidaAtual = 4;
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
    stroke(255, 100, 255);
    strokeWeight(2);
    triangle(-20, 0, 18, -15, 18, 15);
    noStroke();
    fill(255);
    textSize(13);
    textAlign(CENTER, CENTER);
    text(this.vidaAtual, 0, 1);
    pop();
  }

  tomarDano() {
    this.vidaAtual--;
    return this.vidaAtual <= 0;
  }

  static criarEspecial() {
    return new InimigoEspecial(-50, random(50, height - 50));
  }
}