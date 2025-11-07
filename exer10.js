/* Faça um algoritmo que leia a nota de 10 alunos de uma turma e guarde-as em
um vetor. No final, mostre:
a) Qual é a média da turma
b) Quantos alunos estão acima da média da turma
c) Qual foi a maior nota digitada
d) Em que posições a maior nota aparece */  


function Calcular() {

    var res = document.getElementById ('valor'); 
    var res1 = document.getElementById ('valor1'); 
    var res2 = document.getElementById ('valor2');  


    var num = new Array (10); 

    var soma = 0 
    var soma1 =0 
    var maior = 0 

    for (var i = 0 ; i<10 ; i ++) {

        var nota = prompt('Digite a nota :');
        var nota1 = Number(nota); 

        num[i]= nota1 

        soma= soma + nota1  
      //var media = soma / 10  

      
      
      
    } 
      
      var media = soma / 10
      
    
       for (var i = 0 ; i<10 ; i ++) {
      
      if( num[i] > media ) {
          soma1 = soma1 + 1 

          res1.innerHTML= " A quantidade de alunos acima da media da turma é " + soma1 

      }

      if (num[i] > maior ) {

        maior= num[i] 

        res2.innerHTML = " A maior nota digitada foi " + maior + " na posição " + i ; 
      }

     }

     
     res.innerHTML= " A media da turma é " + media ; 
}