/* Desenvolva um programa que leia 10 números inteiros e guarde-os em um vetor.
No final, mostre quais são os números pares que foram digitados e em que
posições eles estão armazenados */


function Calcular() {

    var res = document.getElementById('valor'); 

    var num = new Array (10);

    for ( var i=0 ; i< 10 ; i++) {

        var numb= prompt('Digite um número :');
        var numbe = Number(numb) 

        num[i] = numbe 

        if ( num[i] % 2==0) {

            res.innerHTML += " É par " + num[i] + " e está na posição " + i + " <br>" 
        } else {

            res.innerHTML += num[i] + "<br>" 
        }
    }
}