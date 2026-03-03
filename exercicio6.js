const readline= require('readline');

const rl= readline.createInterface({
    input :process.stdin,
    output:process.stdout
});
rl.question('Qual é a primeira nota ?', (valor1) => {
    rl.question('Qual é a segunda nota ?', (valor2) => {
        rl.question('Qual é a terceira nota ?', (valor3) => {

            let n1=Number(valor1);
            let n2= Number(valor2);
            let n3=Number(valor3);
            let mediaAritmetica=(n1+n2+n3)/3;
             
            
console.log("A Média Aritmética é : " + mediaAritmetica);
rl.close();
});
});
});