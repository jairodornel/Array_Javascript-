/* Faça um algoritmo que leia o nome, o sexo e o salário de 5 funcionários e
guarde esses dados em três vetores. No final, mostre uma listagem contendo
apenas os dados das funcionárias mulheres que ganham mais de R$5 mil. */  


function Calcular() {

    var res = document.getElementById('valor') 

    var nome = new Array(5);
    var sexo = new Array(5); 
    var salario= new Array(5); 

    for (var i=0 ; i<5; i++){

        var nome1 = prompt('Digite o nome :'); 
        var sexo1 = prompt('Digite o sexo Masculino/Feminino');
        var salario1 = prompt('Digite o salario:'); 
        var salario2= Number(salario1); 

        nome[i]=nome1 
        sexo[i]= sexo1 
        salario[i]= salario2 


    } 

    for (var i=0 ; i<5; i++) {

        if ( salario[i] > 5000 && sexo[i] == 'Feminino') {

            res.innerHTML +=  "O nome é : " + nome[i] + " com salario de R$ " + salario[i] + " do sexo :" + sexo[i] + "<br>"
        }
    }
}