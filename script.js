let sld = 500;
let totsacado = 0;
function verificarSaldo(){
    let saldo1=(document.getElementById("saldo"));
    saldo1.innerHTML=("Seu saldo atual é de R$" + sld)
}
function sacar(){
    let qtd=parseFloat(document.getElementById("saque").value);
    let resultadosaque1=document.getElementById("resultadosaque");
    let monetarios1=document.getElementById("monetarios");
    if (qtd>sld){
        alert("Saldo insuficiente");
    }
    else{
        totsacado = qtd + totsacado;
        sld = sld - qtd;
        resultadosaque1.innerHTML = "Saque realizado"; 
        monetarios1.innerHTML=("O valor total que você sacou é de: R$" + totsacado);
        verificarSaldo();
    }
    
}
