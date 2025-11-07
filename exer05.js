/* Crie um programa que preencha automaticamente um vetor numérico com 7
números gerados aleatoriamente pelo computador e depois mostre os valores
gerados na tela.
 */ 

function Calcular() {

    var res = document.getElementById('valor');

    var min = 0 

    var max = 1000 

    //var aleat = Math.floor(Math.random() * (max - min + 1)) + min

     var num = new Array (7) 

     for (var i=0 ; i< num.length; i++) {
        var aleat = Math.floor(Math.random() * (max - min + 1)) + min
        num[i]= aleat 
     }

     for (var i=0; i< num.length; i++) {

        res.innerHTML += num[i] + "<br>" 
     }
}