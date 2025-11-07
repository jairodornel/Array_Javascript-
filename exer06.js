/* Faça um programa que leia 7 nomes de pessoas e guarde-os em um vetor. No
final, mostre uma listagem com todos os nomes informados, na ordem inversa
daquela em que eles foram informados. */ 


function Calcular() {

    var res = document.getElementById('valor'); 

    var num = new Array (7) 

    for (var i = 0 ; i <= 6; i++) {

        let nome = prompt("Qual é o seu nome?");
        num[i] = nome 
    }

    for (var i = 6 ; i >= 0; i--) {
     
        res.innerHTML += num[i] + "<br>" 
        
    }
}