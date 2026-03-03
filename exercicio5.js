const readline= require('readline');

const rl= readline.createInterface({
    input :process.stdin,
    output:process.stdout
});
rl.question('Qual é a base do Retângulo?', (valor1) => {
    rl.question('Qual é a altura do Retângulo?', (valor2) => {
        let base=Number(valor1);
        let altura=Number(valor2);
        let area=base*altura;

         console.log("A área do retângulo é : " + area );
rl.close();
});
});