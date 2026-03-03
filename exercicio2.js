
const readline= require('readline');

const rl= readline.createInterface({
    input :process.stdin,
    output:process.stdout
});

rl.question('Qual é o numero?', (valor1) => {
rl.question('Qual é o segundo numero?', (valor2) =>{

    let n1=Number(valor1);
    let n2=Number(valor2);

    console.log("\nResultado das quatro operações:");
    console.log("Soma: " + (n1+n2));
    console.log("Substração: " + (n1-n2));
    console.log("Multiplicação: " + (n1*n2));
    console.log("Divisão: " + (n1/n2));
    rl.close();

});
});