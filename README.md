# Funções em JavaScript

Objetivo:
Demonstrar o uso de funções em JavaScript, incluindo funções nomeadas, anônimas, arrow functions e callbacks, aplicando operações matemáticas e manipulação de arrays.

## Funções implementadas

1. Funções nomeadas:
   - `somar(a, b)`, `subtrair(a, b)`, `multiplicar(a, b)`, `dividir(a, b)`  
   Realizam operações matemáticas básicas.  
   **Exemplo:** `somar(10, 5) → 15`

2. Função anônima:
   - `calcularMedia(arr)`  
   Calcula a média de um array de números.  
   **Exemplo:** `calcularMedia([2, 4, 6]) → 4`

3. Arrow function:
   - `filtrarPares(arr)`  
   Retorna apenas os números pares de um array.  
   **Exemplo:** `filtrarPares([1, 2, 3, 4]) → [2, 4]`

4. Função com callback:
   - `aplicarOperacao(a, b, operacao)`  
   Recebe dois valores e uma função, permitindo aplicar diferentes operações.  
   **Exemplo com função nomeada:** `aplicarOperacao(7, 3, somar) → 10`  
   **Exemplo com arrow function:** `aplicarOperacao(7, 3, (x, y) => x - y) → 4`

## Como usar:
1. Abrir `index.html` em um navegador.  
2. Os resultados aparecem diretamente na página, mostrando:  
   - Operações básicas  
   - Números pares do array  
   - Média do array  
   - Resultados via callback
