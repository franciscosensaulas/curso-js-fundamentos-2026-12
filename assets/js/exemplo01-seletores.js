// string é utilizado para armazenar texto, ex.: "Minha casa é amarela"
// int é utilizado para armazenar números inteiros, ex.: 8
// float é utilizado para armazenar números reais, ex.: 8.94
// boolean é utilizado para armazenar valor lógico, ex.: true (verdadeiro) / false (falso)

// conversões
// parseInt é uma função para converter string para inteiro, necessário para realizar operações matemáticas
// parseFloat é uma função para converter string para float, necessário para realizar operações matemáticas

function calcularSeletorId() {
    // let campoNumero1 = document.querySelector("'#numero1");
    let campoNumero1 = document.getElementById("numero1");

    // campoNumero1.value => é uma string, precisamos converter para int
    let numero1 = parseInt(campoNumero1.value);

    let campoNumero2 = document.getElementById("numero2");
    let numero2 = parseInt(campoNumero2.value);

    let soma = numero1 + numero2;
    alert("Resultado: " + soma);
}

function calcularSeletorClasse() {
    // Depurar é uma etapa em que é possível analisar linha a linha durante a execução
    // para verificar valores de variáveis, comportamentos do sistema.....
    debugger;
    // Atalhos para depuração
    // F10 Step Over vai para a próxima linha
    // F11 Step Into entra na função
    // F8  Resume vai até o próximo debugger/break point ou executa até o final no caso de não ter mais debugger/break point

    // Ao consultar filtrando por classe é retornado um vetor(lista) de elementos
    let campos = document.getElementsByClassName("campos");

    // Primeira posição equivale ao campo 1
    let campoNumero1 = campos[0];
    // Segunda posição equivale ao campo 2
    let campoNumero2 = campos[1];

    let numero1 = parseInt(campoNumero1.value);
    let numero2 = parseInt(campoNumero2.value);
    alert("Resultado: " + (numero1 + numero2));
}

let quantidadeVezesProibida = 0;
// incrementar
// <variavel> = <variavel> + 1;
// <variavel> += 1;
// <variavel>++;

function modificarSpanProibidaSeletorTag() {
    // const não pode ser alterada
    // consultar todas as tags span
    const tagsSpan = document.getElementsByTagName("span");
    // pegar a segunda tag span do vetor
    const tagSpan = tagsSpan[1];

    // verificar se o conteúdo da tag span é o texto default
    if (tagSpan.innerHTML === "Span que não será modificada"){
        // Alterar o texto da span
        tagSpan.innerHTML = "Brincadeira";
    } else { 
        tagSpan.innerHTML = "Span que não será modificada";
    }

    if (quantidadeVezesProibida < 15){
        let botao = document.querySelector("#botao-proibido");
        botao.setAttribute("disabled", "disabled");
        
        // incrementar a variável pois foi executada mais uma vez
        // incrementar ela recebe ela mais 1
        quantidadeVezesProibida++;
        
        // Delay de 100 milisegundos e reexecutando a função
        setTimeout(() => {
            modificarSpanProibidaSeletorTag();
        }, 100);
    } else {
        let botao = document.querySelector("#botao-proibido");
        botao.removeAttribute("disabled");
        quantidadeVezesProibida = 0;
    }
}

function exemploQuerySelector() {
    // filtrar elemento por tag querySelector("span")
    // filtrar elemento por id querySelector("#nome")
    // filtrar elemento por classe querySelector(".campos") pega somente o primeiro elemento
    const tagSpan = document.querySelector("span");

    // GTA V, BF, Baldurs Gate 3, CS 2
    tagSpan.innerHTML = "Jogos: GTA V, Baldurs Gate, CS 2";
}

function exemploQuerySelectorAll() {
    // Mesmo comportamento de cima, porém ele pega todos os elementos de acordo com 
    // o filtro aplicado, retornando uma collection (lista) 
    const tagsSpan = document.querySelectorAll("span");

    // GTA V, BF, Baldurs Gate 3, CS 2
    tagsSpan[0].innerHTML = "Jogos:";
}