/* Crie um programa que leia a idade de 8 pessoas e guarde-as em um vetor. No
final, mostre:
a) Qual é a média de idade das pessoas cadastradas
b) Em quais posições temos pessoas com mais de 25 anos
c) Qual foi a maior idade digitada (podem haver repetições)
d) Em que posições digitamos a maior idade */


function Calcular() {

    var res = document.getElementById ('valor');
    var res1 = document.getElementById ('valor1');
    var res2 = document.getElementById ('valor2');



    var num = new Array (8);  

    var soma = 0
    var maior = 0

    for ( var  i = 0 ; i< 8 ; i++) {

        var idade = prompt ('Digite a idade:');
        var idade1 = Number(idade); 

        num[i] = idade1 

        soma = soma + idade1 

        if (idade1 > 25 ) {
           res1.innerHTML += " Idade maior que 25 anos na posição "+ i + "<br>"

        }

        if ( idade1 > maior ) {

            maior = idade1  

          res2.innerHTML = " A maior idade digitada foi " + maior + " na posição " + i + "<br>"
        }


    }

    var media = soma / 8 

    res.innerHTML = " A media das idades é " + media 

     //res2.innerHTML += " A maior idade digitada foi " + maior + " na posição " + i + "<br>"

}