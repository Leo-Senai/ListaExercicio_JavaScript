const readline= require('readline');

const rl= readline.createInterface({
    input :process.stdin,
    output:process.stdout
});

rl.question('Qual é a temperatura?', (valor1) => {
let temperatura = Number(valor1);
let resultadoFahrenheit= temperatura*9/5+32;

console.log("A conversão de Celsius para Fahrenheit é : "+ resultadoFahrenheit );
rl.close();
});