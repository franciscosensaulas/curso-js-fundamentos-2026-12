const tarefas = [];

const campoTarefa = document.querySelector("#campo-tafera");
const botaoAdicionar = document.querySelector("#botao-adicionar");
const campoTarefas = document.querySelector("#campo-tarefas");
const botaoLimparTarefas = document.querySelector("#botao-limpar-tarefas");

botaoAdicionar.addEventListener("click", salvarTarefa);
botaoLimparTarefas.addEventListener("click", limparTarefas);
campoTarefa.addEventListener("keydown", gerenciarTeclaCampoTarefa);

function gerenciarTeclaCampoTarefa(evento){
    if(evento.key === "Enter"){
        salvarTarefa();
    }
}

function salvarTarefa(){
    let nomeTarefa = campoTarefa.value;

    tarefas.push(nomeTarefa);

    campoTarefa.value = "";
    campoTarefa.focus();

    campoTarefas.value = campoTarefas.value + nomeTarefa + "\n";
}

function limparTarefas(){
    // remover todas as tarefas
    tarefas.splice(0, tarefas.length);

    campoTarefas.value = "";
}
