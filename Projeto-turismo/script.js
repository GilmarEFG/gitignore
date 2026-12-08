AOS.init({duration:800, once:true})

const menu = document.getElementById("menu")

window.addEventListener("scroll", function(){
    if (window.scrollY > 50){
        menu.classList.add("menu-rolou")
    }else{
        menu.classList.remove("menu-rolou")
    }
})

const botao = document.getElementById ("enviar")

const campo = document.getElementById ("email")

const mensagem = document.getElementById ("mensagem")

botao.addEventListener("click", function(){
    if (campo.ariaValueMax.includes("@"))
        {mensagem.textContent = "Ok, Você vai receber nossas ofertas."
}else{
    mensagem.textContent = "E-mail inválido"
}
})
