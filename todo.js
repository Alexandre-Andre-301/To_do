lista_todo = []
function Adicionar(){
    let valor = document.querySelector('.enter_to_do').value
    let display = document.querySelector('.root')
    lista_todo.push(valor)
    Mostrar()
    limpar()
}
function limpar(){
    let valor = document.querySelector('.enter_to_do'). value = ''
}
function ver(key){
    if (key === 'Enter'){
        Adicionar()
    }
}
function Deletar(indexe){
    lista_todo.splice(indexe,1)
    Mostrar()
}  
function done(index){
    let elemento = document.getElementById(index)
    elemento.classList.add('feito')
}

       
function Mostrar(){
    let display = document.querySelector('.root')
    let html = ""
    let i = 0
        lista_todo.forEach( element => {

         html += `
         <div class="display_todo">

    <div class='display'>
    
    <h3 id = "${i}">${element}</h3> 
    
    <button class = 'delete' onclick= 'Deletar(${i})'>Delete</button>
    
    <button class = 'done' onclick= "done(${i})">Done</button>

    </div>
    </div>`
    i = i + 1
    })
     display.innerHTML = html
}