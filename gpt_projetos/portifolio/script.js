const botao = document.querySelector("#menu-toggle")
const menu = document.querySelector("#menu")

//Captura o evento do clique
botao.addEventListener("click", function() {
    //Alterna a classe "aberta" do menu
    menu.classList.toggle("aberta");
    //Verifica se o menu está aberto
    const aberto = menu.classList.contains("aberta");
    //Atualiza o estado de acessibilidade
    botao.setAttribute("aria-expanded", aberto);
});