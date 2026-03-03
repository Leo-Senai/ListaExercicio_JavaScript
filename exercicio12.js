const readline= require('readline');

const rl= readline.createInterface({
    input :process.stdin,
     output:process.stdout
});
rl.question('Qual é o valor de um produto ?', (valor1) => {
     rl.question('Qual é o valor do desconto ?', (valor2) => {
          let n1=Number(valor1);
            let n2= Number(valor2);
           let valorFinal = n1 - (n1* n2 / 100);



console.log("Valor final: R$ " + valorFinal);
});
});