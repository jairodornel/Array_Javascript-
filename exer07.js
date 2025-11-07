/* Escreva um programa que leia 15 números e guarde-os em um vetor. No final,
mostre o vetor inteiro na tela e em seguida mostre em que posições foram
digitados valores que são múltiplos de 10.
 */ 


function Calcular() {

    var res = document.getElementById('valor');

    var num = new Array (15) 

    for (var i= 0 ; i< 15 ; i++) {

        var nume = prompt(' Digite um número : ');
        var conve = Number(nume)

        num[i] = conve  

        if (num[i] % 10==0) {
             
            res.innerHTML += " É multiplo de 10 : " + num[i] + "<br>"
        }
    }

    for (var i= 0 ; i< 15 ; i++) {

        res.innerHTML += num[i] + "<br>" 
    }
}