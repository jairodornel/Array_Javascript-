/* Crie um programa que leia o nome e a idade de 9 pessoas e guarde esses
valores em dois vetores, em posições relacionadas. No final, mostre uma listagem
contendo apenas os dados das pessoas menores de idade. */


function Calcular() {

    var res = document.getElementById('valor');

    var nome = new Array(9); 
    var idade = new Array(9); 


    for ( var i = 0 ; i < 9 ; i++) {

        var nome1 = prompt( 'Digite o nome :'); 
        var idade1 = prompt('Digite a idade :');
        var idade2= Number(idade1); 

        nome[i]= nome1 
        idade[i]= idade2 
    }

    for ( var i = 0 ; i < 9 ; i++) {

        if(idade[i]< 18) {

            res.innerHTML += " São menores de idade : " + nome[i] + " com idade " + idade[i] + "<br>" 
        }
    }
}