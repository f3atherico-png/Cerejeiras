const botao = document.querySelector("#botao-tema");

botao.addEventListener("click", function () {
    document.body.classList.toggle("escuro");
});