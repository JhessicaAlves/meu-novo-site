alert("Bem vindo ao nosso site!")

document.getElementById("validar").addEventListener("click",Formulario)

function Formulario(){
    if(document.getElementById("nome").value!= "" && 
    document.getElementById("e-mail").value!= "" && document.getElementById("telefone").value !=""){
    alert("Obrigada pelas respostas! Você receberá as novidades por e-mail.")
    }else{
     alert("Favor preencher os dados corretamente.") 
    }
    
}


