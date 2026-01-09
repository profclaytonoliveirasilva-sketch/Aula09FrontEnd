function leitura() {
    nome = document.getElementById("nome").value
    idade = parseInt(document.getElementById("idade").value)
    altura = parseFloat(document.getElementById("altura").value)
    //document.write("Ola " + nome + ", você tem " + idade + " anos e " + altura + " metros de altura.")
    if(idade >=18){
       document.getElementById("resultado").innerHTML = "Ola " + nome + ", você tem " + idade + " anos e " + altura + " metros de altura - Maior de Idade."
    }else{
        document.getElementById("resultado").innerHTML = "Ola " + nome + ", você tem " + idade + " anos e " + altura + " metros de altura - Menor de Idade."
    }    
}

function compara() {
    valor1 = parseInt(document.getElementById("valor1").value)
    valor2 = parseInt(document.getElementById("valor2").value)
    if(valor1 > valor2){
        document.getElementById("resultado").innerHTML = "O 1º valor (" + valor1 + ") é maior que o 2º valor (" + valor2 + ")."
    }else if(valor1 < valor2){
        document.getElementById("resultado").innerHTML = "O 2º valor (" + valor2 + ") é maior que o 1º valor (" + valor1 + ")."
    }else{
        document.getElementById("resultado").innerHTML = "Os dois valores são iguais."
    }
}


