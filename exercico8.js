const readline= require('readline');

const rl= readline.createInterface({
    input :process.stdin,
    output:process.stdout
});

rl.question('Qual é o salário base ?', (valor1) => {
    let n1=Number(valor1);
    let bonus=(n1/10);
    let total= n1+bonus

    console.log("A salário mais o bonus é de : " + total);
rl.close();
});
