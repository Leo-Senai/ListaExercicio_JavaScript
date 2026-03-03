const readline= require('readline');

const rl= readline.createInterface({
    input :process.stdin,
     output:process.stdout
});
rl.question('Qual é o comprimento ?', (valor1) => {
    rl.question('Qual é a largura ?', (valor2) => {
        rl.question('Qual é a altura ?', (valor3) => {

            let n1=Number(valor1);
            let n2= Number(valor2);
            let n3=Number(valor3);
            let volume=(n1*n2*n3);
             console.log("A volume é de : " + volume);
rl.close();
});
});
});