// Seleção de elementos
const input = document.querySelector('#todo-input');
const addBtn = document.querySelector('#add-btn');
const todoList = document.querySelector('#todo-list');

// Função para adicionar tarefa
function addTask() {
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Por favor, digite uma tarefa!");
        return;
    }

    // 1. Criar o elemento li (item da lista)
    const li = document.createElement('li');

    // 2. Criar o span para o texto e o botão de remover
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="remove-btn">Remover</button>
    `;

    // 3. Adicionar evento ao botão de remover que acabamos de criar
    const removeBtn = li.querySelector('.remove-btn');
    removeBtn.addEventListener('click', () => {
        li.remove(); // Remove o elemento li do DOM
    });

    // 4. Adicionar o li à nossa lista ul
    todoList.appendChild(li);

    // 5. Limpar o input e focar novamente
    input.value = "";
    input.focus();
}

// Evento de clique no botão Adicionar
addBtn.addEventListener('click', addTask);

// Evento de apertar "Enter" no teclado
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});