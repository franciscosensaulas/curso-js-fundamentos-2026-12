const campoEstado = document.getElementById("estado");
const campoCidade = document.getElementById("cidade");
const campoBairro = document.getElementById("bairro");
const campoLogradouro = document.getElementById("logradouro");
const campoNumero = document.getElementById("numero");
const campoCep = document.getElementById("cep");
const campoComplemento = document.getElementById("complemento");

let botaoPesquisar = document.getElementById("pesquisar");
// adicionar o evento de click chamando a função responsável por pesquisar com o cep
botaoPesquisar.addEventListener("click", pesquisarCep);

document.getElementById("cadastrar").addEventListener("click", cadastrar);

function pesquisarCep() {
    let cep = document.getElementById("cep").value;

    // realizar uma consulta na API do ViaCEP
    fetch("https://viacep.com.br/ws/" + cep + "/json/")
        .then(response => response.json())
        .then(endereco => preencherEndereco(endereco))
        .catch(erro => {
            alert("Ocorreu um erro ao consultar o cep");
            console.error("Erro ao consultar: " + erro);
        });
}

// Função que recebe como parâmetro o endereço do cep que o usuário preencheu
function preencherEndereco(endereco) {
    const uf = endereco["uf"];
    const cidade = endereco["localidade"];
    const bairro = endereco["bairro"];
    const logradouro = endereco["logradouro"];

    campoEstado.value = uf;
    campoCidade.value = cidade;
    campoBairro.value = bairro;
    campoLogradouro.value = logradouro;
    // colocar o foco no campo do número
    campoNumero.focus();
}

function cadastrar() {
    let uf = campoEstado.value;
    let cidade = campoCidade.value;
    let bairro = campoBairro.value;
    let cep = campoCep.value;
    let numero = campoNumero.value;
    let logradouro = campoLogradouro.value;

    let texto = "Endereço cadastrado com sucesso:" + 
        "\nEstado: " + uf + 
        "\nCidade: " + cidade + 
        "\nBairro: " + bairro + 
        "\nCEP: " + cep + 
        "\nLogradouro: " + logradouro + 
        "\nNúmero: " + numero;
    alert(texto);

    // Limpar campos
    campoEstado.value = "";
    campoCidade.value = "";
    campoBairro.value = "";
    campoCep.value = "";
    campoNumero.value = "";
    campoLogradouro.value = "";
    campoComplemento.value = "";
}
