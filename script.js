document.addEventListener("DOMContentLoaded", () => {
    
    const botaoBoasVindas = document.getElementById("botao-boasvindas");
    const campoMensagem = document.getElementById("mensagem-dinamica");

    if (botaoBoasVindas && campoMensagem) {
        
        function exibirMensagemInterativa() {
            campoMensagem.textContent = "Seja bem-vindo(a) ao meu portifólio digital!. Veja mais na página 'SOBRE' e confira meus projetos na página 'PROJETOS'.";
            
            campoMensagem.classList.add("mensagem-visivel");
            
            botaoBoasVindas.textContent = "Obrigado pelo clique!";
            botaoBoasVindas.style.cursor = "default";
            botaoBoasVindas.disabled = true;
        }

        botaoBoasVindas.addEventListener("click", exibirMensagemInterativa);
    }

    function saudarUsuario() {
        const textoDestaque = document.querySelector(".texto-destaque");
        
        if (textoDestaque) {
            const hora = new Date().getHours();
            let saudacao = "";

            if (hora < 12) {
                saudacao = "Bom dia! Eu sou ";
            } else if (hora < 18) {
                saudacao = "Boa tarde! Eu sou ";
            } else {
                saudacao = "Boa noite! Eu sou ";
            }

            textoDestaque.parentElement.innerHTML = `${saudacao} <span class="texto-destaque">Rafael Vioto</span>`;
        }
    }

    saudarUsuario();
});