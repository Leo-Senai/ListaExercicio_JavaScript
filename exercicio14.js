const readline= require('readline');

const rl= readline.createInterface({
    input :process.stdin,
     output:process.stdout
});

rl.question('Qual é o valor em dólares ?', (valor1) => {
let dolares = Number(valor1);
let cotacao = Number(6.00);
let reais = dolares * cotacao;



console.log("Valor em reais: R$ " + reais);
});



