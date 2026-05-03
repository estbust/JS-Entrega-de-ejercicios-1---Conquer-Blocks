const nuevaTarea = document.getElementById('nueva-tarea');
const btnAgregar = document.getElementById('btn-agregar');
const listaTareas = document.getElementById('lista-tareas');

function cargarTareas() {
    const tareasGuardadas = JSON.parse(localStorage.getItem('tareas')) || [];
    tareasGuardadas.forEach(tarea => {
        crearTarea(tarea.texto, tarea.completada);
    });
}

function guardarTareas() {
    const tareas = [];
    listaTareas.querySelectorAll('li').forEach(li => {
        const checkbox = li.querySelector('.checkbox-tarea');
        const textoTarea = li.querySelector('.texto-tarea').textContent.trim();
        tareas.push({
            texto: textoTarea,
            completada: checkbox.checked
        });
    });
    localStorage.setItem('tareas', JSON.stringify(tareas));
}

function crearTarea(tarea, completada = false) {
    const li = document.createElement('li');
    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.classList.add('btn-eliminar');
    btnEliminar.addEventListener('click', () => {
        li.remove();
        guardarTareas();
    });
    const spanTexto = document.createElement('span');
    spanTexto.classList.add('texto-tarea');
    spanTexto.textContent = tarea;
    const checkbox = document.createElement('input');
    checkbox.classList.add('checkbox-tarea');
    checkbox.type = 'checkbox';
    checkbox.checked = completada;
    if (completada) {
        li.style.textDecoration = 'line-through';
    }
    li.appendChild(btnEliminar);
    li.appendChild(checkbox);
    li.appendChild(spanTexto);
    listaTareas.appendChild(li);
}

btnAgregar.addEventListener('click', () => {
    const tarea = nuevaTarea.value.trim();
    if (tarea !== '') {
        crearTarea(tarea);
        guardarTareas();
        nuevaTarea.value = '';
    }
});

listaTareas.addEventListener('change', (event) => {
    if (event.target.type === 'checkbox') {
        const li = event.target.closest('li');
        if (event.target.checked) {
            li.style.textDecoration = 'line-through';
        } else {
            li.style.textDecoration = 'none';
        }
        guardarTareas();
    }
});

nuevaTarea.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        btnAgregar.click();
    }
});

cargarTareas();