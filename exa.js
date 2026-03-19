let tareas = [];
let seleccionada = -1;

function Mostrartareas() {
  let html = "";

  for (let i = 0; i < tareas.length; i++) {
    let clase = tareas[i].completada ? "completado" : "";
    let seleccion = i === seleccionada ? "seleccionada" : "";

    html += `
      <li class="${clase} ${seleccion}" onclick="Seleccionartarea(${i})">
        ${tareas[i].text}
      </li>
    `;
  }

  document.getElementById("lista").innerHTML = html;
}

function Agregartareas() {
  let input = document.getElementById("tareas");
  let texto = input.value.trim();

  if (texto === "") return;

  tareas.push({ text: texto, completada: false });

  input.value = "";
  Guardartareas();
  Mostrartareas();
}

function Seleccionartarea(i) {
  seleccionada = i;
  Mostrartareas();
}

function Eliminartareas() {
  if (seleccionada === -1) return;

  tareas.splice(seleccionada, 1);
  seleccionada = -1;

  Guardartareas();
  Mostrartareas();
}

function Marcarcompletada() {
  if (seleccionada === -1) return;

  tareas[seleccionada].completada = !tareas[seleccionada].completada;

  Guardartareas();
  Mostrartareas();
}

function Limpiartodo() {
  tareas = [];
  seleccionada = -1;

  Guardartareas();
  Mostrartareas();
}

function Guardartareas() {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function Cargartareas() {
  let guardado = localStorage.getItem("tareas");

  if (guardado !== null) {
    tareas = JSON.parse(guardado);
  }
}

Cargartareas();
Mostrartareas();