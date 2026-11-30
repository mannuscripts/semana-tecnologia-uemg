// Funcionalidade 1 – Boas-vindas
let nome = prompt("Qual é o seu nome?");

if (nome === null || nome.trim() === "") {
    nome = "Visitante";
}

alert("Bem-vindo à Semana de Tecnologia, " + nome + "!");

// Funcionalidade 2 – Alteração da cor de fundo
const desejaAlterar = confirm("Deseja alterar a cor de fundo da página?");

if (desejaAlterar) {
    const cor = prompt("Escolha uma cor de fundo (blue, red ou green):");

    if (cor !== null) {
        const corFormatada = cor.trim().toLowerCase();
        const coresClaras = {
            blue: "lightblue",
            red: "lightcoral",
            green: "lightgreen"
        };

        if (coresClaras[corFormatada]) {
            document.body.style.backgroundColor = coresClaras[corFormatada];
        } else {
            alert("Opção inválida! A cor padrão será mantida.");
        }
    }
}
