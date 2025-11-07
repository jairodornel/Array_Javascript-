/* Crie um programa que preencha automaticamente (usando lógica, não apenas
atribuindo diretamente) um vetor numérico com 10 posições, conforme abaixo:
5 3 5 3 5 3 5 3 5 3 */

function Calcular() {

    var res = document.getElementById('valor');

    var num = new Array (10) 

    for (var i=0 ; i < num.length; i++) {
           if( i %2 ==0) {
              num[i] = 5 
              
           } else {
            num[i]=3
           }
    }

    for ( var i=0 ; i< num.length; i++) {

        res.innerHTML += num[i] + "<br>" 
    }
}