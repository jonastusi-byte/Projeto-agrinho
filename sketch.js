// Projeto Agrinho em p5.js
// Tema: Do Campo para a Cidade

let solX = 100;
let predios = [];

let carro1X = 0;
let carro2X = 500;

function setup() {
  createCanvas(900, 500);

  // Criar prédios apenas uma vez
  for (let x = 500; x < width; x += 80) {
    predios.push({
      x: x,
      h: random(120, 220)
    });
  }
}

function draw() {
  background(135, 206, 235);

  // Texto do título
  fill(0);
  textSize(28);
  textAlign(CENTER);
  text("AGRINHO - AGRO FORTE,FUTURO SUSTENTÁVEL.", width / 2, 40);

  desenharSol();
  desenharCampo();
  desenharCidade();
  desenharEstrada();
  desenharCarros();

  // Movimento do sol
  solX += 0.1;

  if (solX > width + 50) {
    solX = -50;
  }

  // Movimento dos carros
  carro1X += 2;
  carro2X -= 3;

  // Reiniciar posição
  if (carro1X > width + 60) {
    carro1X = -60;
  }

  if (carro2X < -60) {
    carro2X = width + 60;
  }
}

function desenharSol() {
  fill(255, 204, 0);
  noStroke();
  circle(solX, 80, 80);
}

function desenharCampo() {
  // chão
  fill(80, 180, 80);
  rect(0, 300, width / 2, 200);

  // plantação
  for (let x = 20; x < width / 2; x += 40) {
    fill(34, 139, 34);
    rect(x, 350, 15, 60);

    fill(0, 100, 0);
    triangle(x - 10, 350, x + 25, 350, x + 7, 320);
  }

  // celeiro
  fill(180, 50, 50);
  rect(100, 220, 120, 100);

  fill(120, 30, 30);
  triangle(90, 220, 230, 220, 160, 160);

  // porta
  fill(90, 40, 20);
  rect(145, 260, 30, 60);

  // árvore
  fill(101, 67, 33);
  rect(280, 220, 20, 80);

  fill(34, 139, 34);
  circle(290, 200, 70);
}

function desenharCidade() {
  // chão da cidade
  fill(120);
  rect(width / 2, 300, width / 2, 200);

  // prédios fixos
  for (let p of predios) {
    fill(70);
    rect(p.x, 300 - p.h, 60, p.h);

    // janelas
    fill(255, 255, 100);

    for (let y = 300 - p.h + 20; y < 280; y += 30) {
      rect(p.x + 10, y, 10, 15);
      rect(p.x + 35, y, 10, 15);
    }
  }
}

function desenharEstrada() {
  fill(50);
  rect(0, 420, width, 80);

  // faixa da estrada
  stroke(255);
  strokeWeight(4);

  for (let x = 0; x < width; x += 40) {
    line(x, 460, x + 20, 460);
  }

  noStroke();
}

function desenharCarros() {

  // Carro vermelho
  fill(255, 0, 0);
  rect(carro1X, 430, 60, 25);

  fill(200);
  rect(carro1X + 15, 410, 30, 20);

  fill(0);
  circle(carro1X + 15, 455, 15);
  circle(carro1X + 45, 455, 15);

  // Carro azul
  fill(0, 0, 255);
  rect(carro2X, 460, 60, 25);

  fill(200);
  rect(carro2X + 15, 440, 30, 20);

  fill(0);
  circle(carro2X + 15, 485, 15);
  circle(carro2X + 45, 485, 15);
}