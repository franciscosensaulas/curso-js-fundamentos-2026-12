function exemploVetor01(){
    // CRUD
    // Create
    // Read
    // Update
    // Delete

    // Criar uma lista com um elemento
    let carros = ["Jetta"]; // Jeta está na posição 0

    // Adicionar outro elemento na lista
    carros.push("Uno com duas escadas"); // 1
    carros.push("Fusca azul bebê"); // 2
    carros.push("Palio"); // 3
    carros.push("Quiwdi"); // 4, Carro escrito da forma incorreta, para depois alterarmos
    
    // Alterar o nome do carro que está na posição 4
    carros[4] = "Kwid";


    // 4 é o indice que quero apagar, 1 é quantidade de elementos que vamos apagar
    carros.splice(4, 1);

    // Apresentar a quantidade de carros (tamanho do vetor)
    let quantidadeCarros = carros.length;

    alert("Quantidade de carros: " + quantidadeCarros);
    alert("Carros: " + 
        "\n" + carros[0] + 
        "\n" + carros[1] + 
        "\n" + carros[2] + 
        "\n" + carros[3]
    );
}

function exemploVetor02(){
    let numeros = [];

    numeros.push(parseInt(prompt("Digite o primeiro número")));
    numeros.push(parseInt(prompt("Digite o segundo número")));
    numeros.push(parseInt(prompt("Digite o terceiro número")));
    numeros.push(parseInt(prompt("Digite o quarto número")));
    numeros.push(parseInt(prompt("Digite o quinto número")));

    let soma = numeros[0] + numeros[1] + numeros[2] + numeros[3] + numeros[4];

    alert("Soma: " + soma);
}

function exemploVetor02ComFor(){
    let numeros = [];

    // for(<declaracao variavel>; <condicao repeticao>; <incremento/decremento>) {
    for (let i = 0; i < 5; i = i + 1) {
        numeros.push(parseInt(prompt("Digite o número")));
    }

    let soma = 0;
    for (let i = 0; i < 5; i = i + 1){
        soma = soma + numeros[i]
    }

    alert("Soma: " + soma);
}

function exemploDados(){
    let carros = [];
    let anos = [];
    let consumos = [];

    let quantidadeCarrosGaragem = parseInt(prompt("Digite a quantidade de carros que você tem na garagem"));

    for (let i = 0; i < quantidadeCarrosGaragem; i += 1){
        carros.push(prompt("Digite o modelo do carro"));
        anos.push(parseInt(prompt("Digite o ano de fabricação")));
        consumos.push(parseFloat(prompt("Digite o consumo em Litros")));
    }

    // Maior Consumo
    let maiorConsumo = 0;
    for (let i = 0; i < carros.length; i += 1){
        let consumoCarro = consumos[i];

        if(consumoCarro > maiorConsumo){
            maiorConsumo = consumoCarro;
        }
    }



    // Menor Ano
    let menorAno = 999999;
    for (let i = 0; i < carros.length; i += 1){
        let ano = anos[i];
        if(ano < menorAno){
            menorAno = ano;
        }
    }

    // Média Anos na garagem
    let somaAnos = 0;
    for (let i = 0; i < carros.length; i += 1){
        let ano = anos[i];
        somaAnos = somaAnos + ano;
    }
    let media = somaAnos / carros.length;

    // Nome carro com menor consumo
    let nomeCarroMenorConsumo = "";
    let menorConsumo = 99999;
    for (let i = 0; i < carros.length; i += 1){
        let consumo = consumos[i];
        let modelo = carros[i];
        
        if(consumo < menorConsumo) {
            menorConsumo = consumo;
            nomeCarroMenorConsumo = modelo;
        }
    }
    
    // Quantidade de carros década de 90
    let quantidadeAnos90 = 0;
    for (let i = 0; i < carros.length; i += 1){
        let ano = anos[i];

        if (ano >= 1990 && ano <= 1999){
            quantidadeAnos90 += 1;
        }
    }

    alert(
        "Maior consumo: " + maiorConsumo +
        "\nMenor ano: " + menorAno + 
        "\nMédia dos anos de fabricação: " + media +
        "\n" + nomeCarroMenorConsumo + " tem o menor consumo de " + menorConsumo + 
        "\nQuantidade de carros década de 90: " + quantidadeAnos90
    )
}