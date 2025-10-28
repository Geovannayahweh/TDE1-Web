const resultados = document.getElementById("resultados");

function mostrarResultado(texto) {
  const p = document.createElement("p");
  p.textContent = texto;
  resultados.appendChild(p);
}

function somar(a, b) {
  return a + b;
}

function subtrair(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b !== 0) return a / b;
  return "Erro: divisão por zero";
}

mostrarResultado("Soma: " + somar(10, 5));
mostrarResultado("Subtração: " + subtrair(10, 5));
mostrarResultado("Multiplicação: " + multiplicar(10, 5));
mostrarResultado("Divisão: " + dividir(10, 5));

const numeros = [2, 5, 8, 10, 3, 7, 12];

const filtrarPares = arr => arr.filter(num => num % 2 === 0);
mostrarResultado("Números pares: " + filtrarPares(numeros).join(", "));

const calcularMedia = function(arr) {
  const soma = arr.reduce((total, num) => total + num, 0);
  return soma / arr.length;
}
mostrarResultado("Média dos números: " + calcularMedia(numeros));

function aplicarOperacao(a, b, operacao) {
  return operacao(a, b);
}

mostrarResultado("Soma via callback: " + aplicarOperacao(7, 3, somar));
mostrarResultado("Multiplicação via callback: " + aplicarOperacao(7, 3, multiplicar));

mostrarResultado("Subtração via callback: " + aplicarOperacao(7, 3, (x, y) => x - y));
mostrarResultado("Divisão via callback: " + aplicarOperacao(7, 3, (x, y) => x / y));
