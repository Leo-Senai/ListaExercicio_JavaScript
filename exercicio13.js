const readline= require('readline');

const rl= readline.createInterface({
    input :process.stdin,
     output:process.stdout
});

rl.question('Qual é o valor em reais ?', (valor1) => {
let reais = Number(valor1);
let cotacao = 6.00; 
let dolares = reais / cotacao;

console.log("Valor em dólares: $ " + dolares)
    });
    

