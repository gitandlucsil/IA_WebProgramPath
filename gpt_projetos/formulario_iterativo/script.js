const formulario = document.querySelector("#form-cadastro");
const mensagem = document.querySelector("#mensagem");
const listaContatos = document.querySelector("#listaContatos");

const contatos = [];

formulario.addEventListener("submit", function(event) {
    // Impede o envio automático do formulário
    event.preventDefault();
    const nome = document.querySelector("#nome").value.trim();
    const email = document.querySelector("#email").value.trim();
    const confirmarEmail = document.querySelector("#confirmar-email").value.trim();
    // Verifica se os campos estão preenchidos
    if (nome === "" || email === "") {
        mensagem.textContent = "Preencha todos os campos!";
        return;
    }
    // Verifica se o e-mail possui um formato válido
    if (!email.includes("@") || !email.includes(".")) {
        mensagem.textContent = "Digite um e-mail válido!";
        return;
    }
    if (!confirmarEmail.includes("@") || !confirmarEmail.includes(".")) {
        mensagem.textContent = "Digite um e-mail de confirmação válido!";
        return;
    }
    if (confirmarEmail !== email) {
        mensagem.textContent = "Email fornecido e email de confirmação não são iguais!";
        return;
    }
    // Se chegou até aqui, passou pelas validações
    mensagem.textContent = "Formulário enviado com sucesso!";
    //Armazena o contato
    const contato = {
        nome: nome,
        email: email
    }
    contatos.push(contato);
    //Cria um elemento HTML
    const item = document.createElement("article");
    const titulo = document.createElement("h3");
    titulo.textContent = contato.nome;
    const texto = document.createElement("p");
    texto.textContent = contato.email;
    item.appendChild(titulo);
    item.appendChild(texto);
    listaContatos.appendChild(item);
    formulario.reset();
});

