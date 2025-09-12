let input = document.getElementById('task-input')
let addBtn = document.getElementById('add-btn')
let list = document.getElementById('task-list')

function addTask() {
    let text = input.value.trim()
    if (text === '') return
    let li = document.createElement('li')
    li.className = 'item'
    let toggle = document.createElement('button')
    toggle.className = 'toggle'
    let title = document.createElement('span')
    title.className = 'title'
    title.textContent = text
    let actions = document.createElement('div')
    actions.className = 'actions'
    let del = document.createElement('button')
    del.className = 'delete'
    del.textContent = 'Видалити'
    toggle.onclick = function () {
        if (li.classList.contains('done')) {
            li.classList.remove('done')
        } else {
            li.classList.add('done')
        }
    }
    del.onclick = function () {
        list.removeChild(li)
    }
    actions.appendChild(del)
    li.appendChild(toggle)
    li.appendChild(title)
    li.appendChild(actions)
    list.prepend(li)
    input.value = ''
}

addBtn.onclick = addTask
input.onkeydown = function (e) {
    if (e.key === 'Enter') addTask()
}
