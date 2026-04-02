let candidatos = [
    { nome: "Ana Silva", idade: 32, horasVoo: 1500, notaPsico: 8.5 },
    { nome: "Bruno Costa", idade: 28, horasVoo: 800, notaPsico: 9.0 },
    { nome: "Carlos Souza", idade: 35, horasVoo: 2000, notaPsico: 7.5 },
    { nome: "Diana Santos", idade: 29, horasVoo: 1200, notaPsico: 8.2 },
    { nome: "Eduardo Oliveira", idade: 41, horasVoo: 2500, notaPsico: 8.8 },
    { nome: "Fernanda Lima", idade: 26, horasVoo: 950, notaPsico: 7.8 },
    { nome: "Gabriel Martins", idade: 38, horasVoo: 1800, notaPsico: 8.6 },
    { nome: "Helena Rocha", idade: 31, horasVoo: 1400, notaPsico: 9.1 },
    { nome: "Igor Ferreira", idade: 27, horasVoo: 1100, notaPsico: 8.3 },
    { nome: "Julia Alves", idade: 34, horasVoo: 2200, notaPsico: 8.9 },
    { nome: "Kevin Gomes", idade: 25, horasVoo: 700, notaPsico: 7.9 },
    { nome: "Larissa Pereira", idade: 33, horasVoo: 1600, notaPsico: 8.4 },
    { nome: "Marcelo Ribeiro", idade: 42, horasVoo: 2800, notaPsico: 8.7 },
    { nome: "Natalia Cardoso", idade: 30, horasVoo: 1350, notaPsico: 8.1 },
    { nome: "Otavio Mendes", idade: 36, horasVoo: 1950, notaPsico: 8.5 }
];

// Critérios
const CRITERIOS = {
    idadeMinima: 25,
    idadeMaxima: 45,
    horasVooMinima: 1000,
    notaPsicoMinima: 8
};

function avaliarCandidato(candidato) {
    return candidato.idade >= CRITERIOS.idadeMinima &&
           candidato.idade <= CRITERIOS.idadeMaxima &&
           candidato.horasVoo >= CRITERIOS.horasVooMinima &&
           candidato.notaPsico >= CRITERIOS.notaPsicoMinima;
}

// ✅ ADICIONAR CANDIDATO
function adicionarCandidato() {
    const nome = document.getElementById("nome").value.trim();
    const idade = Number(document.getElementById("idade").value);
    const horasVoo = Number(document.getElementById("horasVoo").value);
    const notaPsico = Number(document.getElementById("notaPsico").value);

    if (!nome || !idade || !horasVoo || !notaPsico) {
        alert("Preencha todos os campos!");
        return;
    }

    const novoCandidato = {
        nome: nome,
        idade: idade,
        horasVoo: horasVoo,
        notaPsico: notaPsico
    };

    // 🔹 adiciona no array
    candidatos.push(novoCandidato);

    const isApto = avaliarCandidato(novoCandidato);
    const resultado = document.getElementById("resultado");

    if (isApto) {
        resultado.innerHTML = `${nome} foi <strong>APROVADO</strong>!`;
        resultado.className = "apto";
    } else {
        resultado.innerHTML = `${nome} foi <strong>REPROVADO</strong>.`;
        resultado.className = "inapto";
    }

    resultado.style.display = "block";

    // 🔹 limpar formulário
    document.getElementById("nome").value = "";
    document.getElementById("idade").value = "";
    document.getElementById("horasVoo").value = "";
    document.getElementById("notaPsico").value = "";
}

// ✅ EXIBIR RESULTADOS
function exibirResultados() {
    document.getElementById("resultsContainer").style.display = "block";

    const aptos = candidatos.filter(c => avaliarCandidato(c));
    const inaptos = candidatos.filter(c => !avaliarCandidato(c));

    const maiorIdade = candidatos.filter(c => c.idade > 30);
    const maiorVoo = candidatos.filter(c => c.horasVoo > 2000);
    const maiorPsico = candidatos.filter(c => c.notaPsico > 8);

    // 🔹 APTOS
    document.getElementById("aptosColumn").innerHTML =
        aptos.length > 0
            ? aptos.map(c => gerarCard(c)).join("")
            : mensagemVazia("Nenhum apto");

    // 🔹 INAPTOS
    document.getElementById("inaptosColumn").innerHTML =
        inaptos.length > 0
            ? inaptos.map(c => gerarCard(c)).join("")
            : mensagemVazia("Nenhum inapto");

    // 🔹 +30 ANOS
    document.getElementById("maiorIdadeColumn").innerHTML =
        maiorIdade.length > 0
            ? maiorIdade.map(c => gerarCard(c)).join("")
            : mensagemVazia("Nenhum candidato");

    // 🔹 +2000 HORAS
    document.getElementById("maiorVooColumn").innerHTML =
        maiorVoo.length > 0
            ? maiorVoo.map(c => gerarCard(c)).join("")
            : mensagemVazia("Nenhum candidato");

    // 🔹 PSICO > 8
    document.getElementById("maiorPsicoColumn").innerHTML =
        maiorPsico.length > 0
            ? maiorPsico.map(c => gerarCard(c)).join("")
            : mensagemVazia("Nenhum candidato");

    // 🔹 ESTATÍSTICAS
    const total = candidatos.length;

    let somaIdade = 0;
    let somaHoras = 0;

    for (let c of candidatos) {
        somaIdade += c.idade;
        somaHoras += c.horasVoo;
    }

    const taxa = total > 0 ? (aptos.length / total) * 100 : 0;
    const mediaIdade = total > 0 ? somaIdade / total : 0;
    const mediaVoo = total > 0 ? somaHoras / total : 0;

    document.getElementById("totalCandidatos").innerHTML = total;
    document.getElementById("taxaAprovacao").innerHTML = taxa.toFixed(1) + "%";
    document.getElementById("idadeMedia").innerHTML = mediaIdade.toFixed(1);
    document.getElementById("vooMedia").innerHTML = mediaVoo.toFixed(0);
}

// 🔧 FUNÇÃO AUXILIAR (melhora organização)
function gerarCard(c) {
    return `<div class="candidate-item">
                <strong>${c.nome}</strong>
                <small>Idade: ${c.idade} | Voo: ${c.horasVoo}h | Psico: ${c.notaPsico}</small>
            </div>`;
}

function mensagemVazia(msg) {
    return `<div class="empty-message">${msg}</div>`;
}