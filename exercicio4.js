const readline= require('readline');

const rl= readline.createInterface({
    input :process.stdin,
    output:process.stdout
});
rl.question('Qual é seu peso em Kg ?', (valor1) => {
    rl.question('Qual é sua altura em metros ?', (valor2) => {
    let peso=Number(valor1);
    let altura=Number(valor2);
    let imc=peso/(altura*altura);

    console.log("O IMC é : " + imc );
rl.close();
});
});
