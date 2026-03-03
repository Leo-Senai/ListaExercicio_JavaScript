const readline= require('readline');

const rl= readline.createInterface({
    input :process.stdin,
    output:process.stdout
});
rl.question('Qual é o raio do círculo ?', (valor1) => {
    let n1=Number(valor1);
    let perimetro = 2*(3.14) *valor1;
    console.log("O perímetro é : " + perimetro);
rl.close();
});