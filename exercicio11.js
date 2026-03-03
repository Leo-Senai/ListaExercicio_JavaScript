const readline= require('readline');

const rl= readline.createInterface({
    input :process.stdin,
     output:process.stdout
});
rl.question('Qual é o consumo em sua casa em kWH ?', (valor1) => {
    rl.question('Qual é o valor do KWH ?', (valor2) => {
          let n1=Number(valor1);
            let n2= Number(valor2);
            let total=n1*n2;
            
    console.log("O consumo é igual : " + total);
rl.close();
});
});