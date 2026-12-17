// Lista de Tarefas: cadastro, conclusão, exclusão e armazenamento local.
const formulario = document.querySelector("#form-tarefa");
const campoTarefa = document.querySelector("#campo-tarefa");
const listaTarefas = document.querySelector("#lista-tarefas");
const contador = document.querySelector("#contador");
const listaVazia = document.querySelector("#lista-vazia");
const mensagem = document.querySelector("#mensagem");
const botaoLimpar = document.querySelector("#limpar-concluidas");

// Cada tarefa é um objeto com identificador, descrição e estado.
let tarefas = JSON.parse(localStorage.getItem("minhasTarefas")) || [];

function salvarTarefas() {
  localStorage.setItem("minhasTarefas", JSON.stringify(tarefas));
}

function atualizarContador() {
  const pendentes = tarefas.filter((tarefa) => !tarefa.concluida).length;
  contador.textContent = `${pendentes} ${pendentes === 1 ? "pendente" : "pendentes"}`;
}

function mostrarTarefas() {
  listaTarefas.innerHTML = "";

  tarefas.forEach((tarefa) => {
    const item = document.createElement("li");
    item.className = tarefa.concluida ? "item-tarefa concluida" : "item-tarefa";

    const marcar = document.createElement("input");
    marcar.type = "checkbox";
    marcar.checked = tarefa.concluida;
    marcar.setAttribute("aria-label", `Marcar ${tarefa.texto} como concluída`);
    marcar.addEventListener("change", () => alternarTarefa(tarefa.id));

    const texto = document.createElement("span");
    texto.textContent = tarefa.texto;

    const excluir = document.createElement("button");
    excluir.type = "button";
    excluir.className = "botao-excluir";
    excluir.textContent = "Excluir";
    excluir.addEventListener("click", () => excluirTarefa(tarefa.id));

    item.append(marcar, texto, excluir);
    listaTarefas.appendChild(item);
  });

  listaVazia.hidden = tarefas.length > 0;
  atualizarContador();
}

function adicionarTarefa(texto) {
  const novaTarefa = {
    id: Date.now(),
    texto: texto,
    concluida: false
  };

  tarefas.push(novaTarefa);
  salvarTarefas();
  mostrarTarefas();
}

function alternarTarefa(id) {
  tarefas = tarefas.map((tarefa) =>
    tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
  );
  salvarTarefas();
  mostrarTarefas();
}

function excluirTarefa(id) {
  tarefas = tarefas.filter((tarefa) => tarefa.id !== id);
  salvarTarefas();
  mostrarTarefas();
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const texto = campoTarefa.value.trim();

  if (!texto) {
    mensagem.textContent = "Digite uma tarefa antes de adicionar.";
    campoTarefa.focus();
    return;
  }

  adicionarTarefa(texto);
  campoTarefa.value = "";
  mensagem.textContent = "Tarefa adicionada com sucesso!";
  campoTarefa.focus();
});

campoTarefa.addEventListener("input", () => {
  mensagem.textContent = "";
});

botaoLimpar.addEventListener("click", () => {
  tarefas = tarefas.filter((tarefa) => !tarefa.concluida);
  salvarTarefas();
  mostrarTarefas();
  mensagem.textContent = "Tarefas concluídas removidas.";
});

// Mostra os dados salvos assim que a página é aberta.
mostrarTarefas();
