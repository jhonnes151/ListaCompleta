let tarefas = []; // Array para armazenar as tarefas


function adicionarTarefa() {


      const inputTarefa = document.getElementById("inputTarefa");
      let tarefa = inputTarefa.value.trim();//trim : remove espaços em branco no início e no final,exceto entre palavras

      
      //Se o valor do input for vazio, mostre a mensagem de erro
      if (tarefa === "") {
        //mensagem de erro
      let mensagemErro = "Por favor, insira uma tarefa válida." ;
        mensagem.textContent = mensagemErro;
        return;
      } else {
          let mensagemSucesso =" Tarefa adicionada com sucesso!" ;
          mensagem.textContent = mensagemSucesso;
          tarefas.push(tarefa); // Adiciona a tarefa ao array de tarefas
          redenerizarTarefas(); // Chama a função para renderizar as tarefas

            }
      inputTarefa.value = ""; // Limpa o campo de entrada

      inputTarefa.focus(); // Coloca o foco de volta no campo de entrada

      

    }

    function redenerizarTarefas() {
     const listaTarefas = document.getElementById("listaTarefas");
      listaTarefas.innerHTML = ""; // Limpa a lista antes de renderizar novamente
        const btnLimpar = document.getElementById("btnLimpar"); // pega o botão
        // Se não tiver tarefas, esconde o botão
  if (tarefas.length === 0) {
    btnLimpar.style.display = "none";//esconde obotão
  } else {
    btnLimpar.style.display = "inline-block"; // mostra o botão
  }



      //for itens na lita
      // 1 item inicial (iterador)
      /// 2 item final (condição)
      // 3 Se vai de 1 em 1 elemento ou de pula(frequência)

      //FOR (iterador, condição, frequencia)
      //for (let i = 0; i < tarefas.length; i++) 

       // Inicializa o contador
      for (let i = 0; i < tarefas.length; i++) {// Enquanto i for menor que o tamanho do array tarefas
        //é ; e não ,
      let novaTarefa = document.createElement("li");
      novaTarefa.textContent = tarefas[i];// Define o texto da nova tarefa
      
      let botaoRemover = document.createElement("button");// Cria um botão para remover a tarefa
      botaoRemover.className = "remover"; // Adiciona uma classe para estilização css
      botaoRemover.textContent = "Remover"; // Define o texto do botão
      botaoRemover.onclick = () => removerTarefa(i); // Define a ação do botão ao ser clicado
      //() => removerTarefa(); é o mesmo que function() {removerTarefa}
      
      let botaoEditar = document.createElement("button");
      botaoEditar.className = "editar";
      botaoEditar.textContent = "Editar";
      botaoEditar.onclick = () => editarTarefa(i);
      
      novaTarefa.appendChild(botaoRemover); // Adiciona o botão de remover à nova tarefa
      //appendChild: adiciona um elemento filho ao elemento pai
      novaTarefa.appendChild(botaoEditar);
      listaTarefas.appendChild(novaTarefa);// Adiciona a nova tarefa à lista
    }
}

function removerTarefa(i) {
  tarefas.splice(i, 1); // Remove a tarefa do array de tarefas
  //splice: remove elementos de um array
  redenerizarTarefas(); // Chama a função para renderizar as tarefas novamente
  //splice(i, 1) remove o elemento na posição i do array tarefas
    }

function editarTarefa(i) {
  let tarefaEditada = prompt("Edite a tarefa:"); // Solicita ao usuário a nova tarefa
  if (tarefaEditada.trim() !== "") {
    tarefas[i] = tarefaEditada; // Atualiza a tarefa no array de tarefas
  redenerizarTarefas(); 
  }
}

function limparLista() {
  tarefas.length = 0; // Limpa o array de tarefas
  //length: propriedade que retorna o número de elementos em um array
  redenerizarTarefas();
  const mensagem = document.getElementById("mensagem");//
  mensagem.textContent = "Lista limpa com sucesso!"; // Exibe mensagem de sucesso
  

}