let proyectos = JSON.parse(localStorage.getItem("proyectos")) || [];

let filtroActivo = "todos";
let textoBusqueda = "";

// GUARDAR EN LOCALSTORAGE
function guardar() {
  localStorage.setItem("proyectos", JSON.stringify(proyectos));
}

// AGREGAR PROYECTO
function agregarProyecto() {

  let proyecto = {
    id: Date.now(),
    nombre: nombre.value,
    integrantes: integrantes.value,
    especialidad: especialidad.value,
    categoria: categoria.value.toLowerCase(),
    descripcion: descripcion.value,
    estado: estado.value,
    puntaje: Number(puntaje.value)
  };

  if (!proyecto.nombre || !proyecto.integrantes) {
    alert("Completa los campos obligatorios");
    return;
  }

  proyectos.push(proyecto);
  guardar();
  mostrar();
}

// MOSTRAR TODO (CON FILTROS)
function mostrar() {

  let data = [...proyectos];

  // FILTRO CATEGORÍA
  if (filtroActivo !== "todos") {
    data = data.filter(p => p.categoria === filtroActivo);
  }

  // BUSCADOR
  if (textoBusqueda) {
    data = data.filter(p =>
      p.nombre.toLowerCase().includes(textoBusqueda)
    );
  }

  renderTabla(data);
}

// RENDER TABLA
function renderTabla(data) {

  let tabla = document.getElementById("tabla");
  tabla.innerHTML = "";

  let total = data.length;
  let suma = 0;

  data.forEach(p => {

    suma += p.puntaje;

    tabla.innerHTML += `
      <tr>
        <td>${p.nombre}</td>
        <td>${p.especialidad}</td>
        <td>${p.categoria}</td>
        <td>${p.puntaje} (${nivel(p.puntaje)})</td>
        <td>${p.estado}</td>
        <td>
          <button onclick="ver(${p.id})">Ver</button>
          <button onclick="eliminar(${p.id})">Eliminar</button>
        </td>
      </tr>
    `;
  });

  document.getElementById("total").textContent = total;
  document.getElementById("promedio").textContent =
    total ? (suma / total).toFixed(1) : 0;
}

// NIVEL
function nivel(p) {
  if (p >= 90) return "Excelente";
  if (p >= 80) return "Muy bueno";
  if (p >= 70) return "Bueno";
  return "En proceso";
}

// ELIMINAR
function eliminar(id) {
  proyectos = proyectos.filter(p => p.id !== id);
  guardar();
  mostrar();
}

// VER DETALLE
function ver(id) {
  let p = proyectos.find(x => x.id === id);

  document.getElementById("detalle").innerHTML = `
    <h2>${p.nombre}</h2>
    <p><b>Integrantes:</b> ${p.integrantes}</p>
    <p><b>Descripción:</b> ${p.descripcion}</p>
    <p><b>Puntaje:</b> ${p.puntaje}</p>
  `;

  document.getElementById("modal").style.display = "block";
}

// CERRAR MODAL
function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}

// BUSCADOR
document.getElementById("buscar").addEventListener("input", function () {
  textoBusqueda = this.value.toLowerCase();
  mostrar();
});

// FILTRO
document.getElementById("filtro").addEventListener("change", function () {
  filtroActivo = this.value;
  mostrar();
});

// INICIAL
mostrar();