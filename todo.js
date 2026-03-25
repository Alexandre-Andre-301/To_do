// Agora cada item é um objeto: { texto: "Estudar", concluido: false }
let lista_todo = [];

function Adicionar() {
    let input = document.querySelector('.enter_to_do');
    let valor = input.value.trim();

    if (valor === "") return; // Não adiciona se estiver vazio

    lista_todo.push({
        texto: valor,
        concluido: false
    });

    input.value = '';
    Mostrar();
}

// Atalho para o Enter
function ver(key) {
    if (key === 'Enter') Adicionar();
}

function Deletar(index) {
    lista_todo.splice(index, 1);
    Mostrar();
}

function done(index) {
    // Alterna entre concluído e não concluído
    lista_todo[index].concluido = !lista_todo[index].concluido;
    Mostrar();
}

function Mostrar() {
    let display = document.querySelector('.root');
    let html = "";

    lista_todo.forEach((element, i) => {
        html += `
        <div class="display_todo">
            <div class="display">
                <h3 class="${element.concluido ? 'feito' : ''}">${element.texto}</h3> 
                <button class="done" onclick="done(${i})">
                    ${element.concluido ? 'Undo' : 'Done'}
                </button>
                <button class="delete" onclick="Deletar(${i})">Delete</button>
            </div>
        </div>`;
    });

    display.innerHTML = html;
}
