/* ==========================================================
   TRAVELA · app.js
   ========================================================== */

/* ---------- 1. DATOS*/

// Usuario ficticio: SOLO para la simulación educativa.
const USUARIO_DEMO = { correo: "demo@travela.com", contrasena: "Travela123!" };

const CLAVE_ALMACENAMIENTO = "travela_datos";

const CATEGORIAS = ["Playa", "Naturaleza", "Cultura e historia", "Aventura", "Ciudad", "Gastronomía"];

// Imagen genérica claramente identificada para destinos sin fotografía.
const IMAGEN_GENERICA = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="340">' +
  '<rect width="600" height="340" fill="#F3F6F1"/>' +
  '<text x="300" y="160" font-size="26" text-anchor="middle" fill="#14591D" font-family="sans-serif">Imagen genérica</text>' +
  '<text x="300" y="195" font-size="18" text-anchor="middle" fill="#00072D" font-family="sans-serif">Este destino aún no tiene fotografía</text>' +
  '</svg>'
);

// Destinos iniciales. Las fotos se guardan en la carpeta img/ (ver README).
// Si un archivo no existe, se muestra la imagen genérica.
const destinosIniciales = [
  {
    id: "cartagena", nombre: "Cartagena de Indias", pais: "Colombia", categoria: "Cultura e historia",
    imagen: "img/cartagena.jpg",
    lugares: [
      { nombre: "Ciudad Amurallada", descripcion: "Centro histórico colonial rodeado por murallas." },
      { nombre: "Castillo de San Felipe de Barajas", descripcion: "Fortaleza española construida para defender la ciudad." },
      { nombre: "Islas del Rosario", descripcion: "Archipiélago de aguas claras a poca distancia en lancha." }
    ],
    gastronomia: ["Arepa de huevo", "Cazuela de mariscos"]
  },
  {
    id: "cancun", nombre: "Cancún", pais: "México", categoria: "Playa",
    imagen: "img/cancun.jpg",
    lugares: [
      { nombre: "Playa Delfines", descripcion: "Playa pública con vista al mar Caribe." },
      { nombre: "Isla Mujeres", descripcion: "Isla cercana ideal para recorrer en carrito de golf." }
    ],
    gastronomia: ["Cochinita pibil", "Tikin xic"]
  },
  {
    id: "cusco", nombre: "Cusco", pais: "Perú", categoria: "Aventura",
    imagen: "img/cusco.jpg",
    lugares: [
      { nombre: "Machu Picchu", descripcion: "Ciudadela inca ubicada en lo alto de los Andes." },
      { nombre: "Valle Sagrado", descripcion: "Valle con ruinas incas y mercados tradicionales." },
      { nombre: "Montaña de Siete Colores", descripcion: "Caminata de altura con montañas de tonos llamativos." }
    ],
    gastronomia: ["Lomo saltado", "Chiri uchu"]
  },
  {
    id: "tokio", nombre: "Tokio", pais: "Japón", categoria: "Gastronomía",
    imagen: "img/tokio.jpg",
    lugares: [
      { nombre: "Templo Senso-ji", descripcion: "El templo budista más antiguo de la ciudad." },
      { nombre: "Cruce de Shibuya", descripcion: "Uno de los cruces peatonales más concurridos del mundo." },
      { nombre: "Mercado de Tsukiji", descripcion: "Zona famosa por sus puestos de comida y mariscos." }
    ],
    gastronomia: ["Sushi", "Ramen", "Tempura"]
  },
  {
    id: "torres-del-paine", nombre: "Torres del Paine", pais: "Chile", categoria: "Naturaleza",
    imagen: "img/torres-del-paine.jpg",
    lugares: [
      { nombre: "Mirador Base Torres", descripcion: "Sendero que termina frente a las torres de granito." },
      { nombre: "Lago Grey", descripcion: "Lago con icebergs desprendidos del glaciar Grey." }
    ],
    gastronomia: []   // Sin gastronomía: la sección no se mostrará.
  },
  {
    id: "roma", nombre: "Roma", pais: "Italia", categoria: "Ciudad",
    imagen: "img/roma.jpg",
    lugares: [
      { nombre: "Coliseo", descripcion: "Antiguo anfiteatro romano." },
      { nombre: "Fontana di Trevi", descripcion: "Fuente barroca famosa por la tradición de lanzar monedas." },
      { nombre: "Museos Vaticanos", descripcion: "Colección de arte que incluye la Capilla Sixtina." }
    ],
    gastronomia: ["Carbonara", "Cacio e pepe", "Supplì"]
  }
];

/* ---------- 2. ESTADO ---------- */

let destinosAgregados = [];   // Destinos creados por la persona usuaria
let destinos = [];            // Iniciales + agregados
let favoritos = [];           // Lista de ids
let pendientes = [];          // Lista de ids (independiente de favoritos)
let destinoActualId = null;   // Destino que se muestra en la ficha

/* ---------- 3. ELEMENTOS DEL DOM ---------- */

const pantallaLogin = document.getElementById("pantalla-login");
const formLogin = document.getElementById("form-login");
const errorLogin = document.getElementById("error-login");
const app = document.getElementById("app");
const menu = document.getElementById("menu");
const botonSalir = document.getElementById("boton-salir");

const buscador = document.getElementById("buscador");
const filtroCategoria = document.getElementById("filtro-categoria");
const filtroPais = document.getElementById("filtro-pais");
const contador = document.getElementById("contador");
const catalogo = document.getElementById("catalogo");
const listaFavoritos = document.getElementById("lista-favoritos");
const listaPendientes = document.getElementById("lista-pendientes");
const contenidoDetalle = document.getElementById("contenido-detalle");
const botonVolver = document.getElementById("boton-volver");

const formDestino = document.getElementById("form-destino");
const campoNombre = document.getElementById("nombre-destino");
const campoPais = document.getElementById("pais-destino");
const campoCategoria = document.getElementById("categoria-destino");
const campoLugares = document.getElementById("lugares-destino");
const mensajeDestino = document.getElementById("mensaje-destino");

/* ---------- 4. FUNCIONES AUXILIARES ---------- */

function crearElemento(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto) elemento.textContent = texto;
  return elemento;
}

function normalizar(texto) {
  return texto.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function mostrarMensaje(elemento, texto, esError) {
  elemento.textContent = texto;
  elemento.classList.toggle("mensaje--error", esError);
  elemento.hidden = false;
}

function buscarDestinoPorId(id) {
  return destinos.find(function (destino) { return destino.id === id; });
}

/* ---------- 5. ALMACENAMIENTO (localStorage) ---------- */

function guardarDatos() {
  const datos = { destinosAgregados: destinosAgregados, favoritos: favoritos, pendientes: pendientes };
  try {
    localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(datos));
  } catch (error) {
    console.error("No se pudo guardar en localStorage:", error);
  }
}

function cargarDatos() {
  try {
    const texto = localStorage.getItem(CLAVE_ALMACENAMIENTO);
    if (texto) {
      const datos = JSON.parse(texto);
      destinosAgregados = Array.isArray(datos.destinosAgregados) ? datos.destinosAgregados : [];
      favoritos = Array.isArray(datos.favoritos) ? datos.favoritos : [];
      pendientes = Array.isArray(datos.pendientes) ? datos.pendientes : [];
    }
  } catch (error) {
    console.error("Los datos guardados no se pudieron leer. Se usarán los iniciales.", error);
  }
  destinos = destinosIniciales.concat(destinosAgregados);
}

/* ---------- 6. INICIO DE SESIÓN SIMULADO ---------- */

function esCorreoValido(correo) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

function manejarLogin(evento) {
  evento.preventDefault();
  const correo = formLogin.correo.value.trim();
  const contrasena = formLogin.contrasena.value;

  if (correo === "" || contrasena === "") {
    mostrarMensaje(errorLogin, "Faltan datos: escribe tu correo y tu contraseña.", true);
    return;
  }
  if (!esCorreoValido(correo)) {
    mostrarMensaje(errorLogin, "El correo no tiene un formato válido. Revisa que incluya @ y un dominio, por ejemplo demo@travela.com.", true);
    return;
  }
  if (correo.toLowerCase() !== USUARIO_DEMO.correo || contrasena !== USUARIO_DEMO.contrasena) {
    mostrarMensaje(errorLogin, "Correo o contraseña incorrectos. Usa las credenciales de demostración que aparecen abajo.", true);
    return;
  }

  errorLogin.hidden = true;
  formLogin.reset();
  pantallaLogin.hidden = true;
  app.hidden = false;
  mostrarVista("explorar");
}

function cerrarSesion() {
  app.hidden = true;
  pantallaLogin.hidden = false;
}

/* ---------- 7. NAVEGACIÓN ENTRE VISTAS ---------- */

const NOMBRES_VISTAS = ["explorar", "detalle", "favoritos", "pendientes", "agregar"];

function mostrarVista(nombre) {
  NOMBRES_VISTAS.forEach(function (vista) {
    document.getElementById("vista-" + vista).hidden = (vista !== nombre);
  });

  // La ficha pertenece a "Explorar", así que mantenemos ese botón activo.
  const vistaDelMenu = (nombre === "detalle") ? "explorar" : nombre;
  menu.querySelectorAll("[data-vista]").forEach(function (boton) {
    boton.classList.toggle("activo", boton.dataset.vista === vistaDelMenu);
  });
  window.scrollTo(0, 0);
}

/* ---------- 8. CATÁLOGO ---------- */

function crearBotonAccion(texto, accion, id, activo) {
  const boton = crearElemento("button", "boton boton--secundario", texto);
  boton.type = "button";
  boton.dataset.accion = accion;
  boton.dataset.id = id;
  if (activo !== undefined) {
    boton.setAttribute("aria-pressed", String(activo));
    boton.classList.toggle("boton--activo", activo);
  }
  return boton;
}

function crearImagen(destino, clase) {
  const imagen = crearElemento("img", clase);
  imagen.src = destino.imagen || IMAGEN_GENERICA;
  imagen.alt = destino.imagen ? "Fotografía de " + destino.nombre : "Imagen genérica de " + destino.nombre;
  imagen.loading = "lazy";
  // Si la foto no existe, se usa la imagen genérica.
  imagen.addEventListener("error", function () {
    if (imagen.src !== IMAGEN_GENERICA) imagen.src = IMAGEN_GENERICA;
  });
  return imagen;
}

function crearTarjeta(destino) {
  const tarjeta = crearElemento("article", "tarjeta");
  tarjeta.appendChild(crearImagen(destino, "tarjeta__imagen"));

  const cuerpo = crearElemento("div", "tarjeta__cuerpo");
  cuerpo.appendChild(crearElemento("span", "etiqueta", destino.categoria));
  cuerpo.appendChild(crearElemento("h3", "tarjeta__nombre", destino.nombre));
  cuerpo.appendChild(crearElemento("p", "tarjeta__pais", destino.pais));

  const acciones = crearElemento("div", "tarjeta__acciones");
  const botonVer = crearElemento("button", "boton boton--primario", "Ver detalles");
  botonVer.type = "button";
  botonVer.dataset.accion = "ver";
  botonVer.dataset.id = destino.id;
  acciones.appendChild(botonVer);
  acciones.appendChild(crearBotonAccion("♥ Favorito", "favorito", destino.id, favoritos.includes(destino.id)));
  acciones.appendChild(crearBotonAccion("🕒 Pendiente", "pendiente", destino.id, pendientes.includes(destino.id)));
    // eliminar destinos agregados por el usuario.
  if (destinosAgregados.some(function (d) { return d.id === destino.id; })) {
    acciones.appendChild(crearBotonAccion("Eliminar", "eliminar", destino.id));
  }

  cuerpo.appendChild(acciones);
  tarjeta.appendChild(cuerpo);
  return tarjeta;
}

// Dibuja una lista de destinos 
function mostrarCatalogo(lista, contenedor, textoVacio) {
  contenedor.replaceChildren();
  if (lista.length === 0) {
    contenedor.appendChild(crearElemento("p", "catalogo__vacio", textoVacio));
    return;
  }
  lista.forEach(function (destino) {
    contenedor.appendChild(crearTarjeta(destino));
  });
}

// Aplica buscador y filtros
function obtenerDestinosFiltrados() {
  const texto = normalizar(buscador.value);
  const categoria = filtroCategoria.value;
  const pais = filtroPais.value;

  return destinos.filter(function (destino) {
    const coincideTexto = normalizar(destino.nombre).includes(texto) || normalizar(destino.pais).includes(texto);
    const coincideCategoria = categoria === "todas" || destino.categoria === categoria;
    const coincidePais = pais === "todos" || destino.pais === pais;
    return coincideTexto && coincideCategoria && coincidePais;
  });
}

function actualizarCatalogo() {
  const filtrados = obtenerDestinosFiltrados();
  mostrarCatalogo(filtrados, catalogo, "No encontramos destinos con esa búsqueda. Prueba con otro nombre o quita algún filtro.");
  contador.textContent = filtrados.length + " de " + destinos.length + " destinos";
}

function actualizarFavoritosYPendientes() {
  const listaF = destinos.filter(function (d) { return favoritos.includes(d.id); });
  const listaP = destinos.filter(function (d) { return pendientes.includes(d.id); });
  mostrarCatalogo(listaF, listaFavoritos, "Aún no tienes favoritos. Explora el catálogo y toca ♥ Favorito en los destinos que te gusten.");
  mostrarCatalogo(listaP, listaPendientes, "No tienes destinos pendientes. Toca 🕒 Pendiente en los lugares que quieras visitar.");
}

/* ---------- 9. FILTROS (opciones de los selects) ---------- */

function crearOpcion(valor, texto) {
  const opcion = crearElemento("option", "", texto);
  opcion.value = valor;
  return opcion;
}

function llenarFiltroCategorias() {
  filtroCategoria.replaceChildren(crearOpcion("todas", "Todas las categorías"));
  campoCategoria.replaceChildren(crearOpcion("", "Selecciona una categoría"));
  CATEGORIAS.forEach(function (categoria) {
    filtroCategoria.appendChild(crearOpcion(categoria, categoria));
    campoCategoria.appendChild(crearOpcion(categoria, categoria));
  });
}

// Los países se calculan a partir de los destinos, así los nuevos aparecen solos.
function llenarFiltroPaises() {
  const seleccionado = filtroPais.value || "todos";
  const paises = [];
  destinos.forEach(function (destino) {
    if (!paises.includes(destino.pais)) paises.push(destino.pais);
  });
  paises.sort();

  filtroPais.replaceChildren(crearOpcion("todos", "Todos los países"));
  paises.forEach(function (pais) {
    filtroPais.appendChild(crearOpcion(pais, pais));
  });
  filtroPais.value = paises.includes(seleccionado) ? seleccionado : "todos";
}

/* ---------- 10. FICHA DEL DESTINO ---------- */

function crearSeccionLista(titulo, elementos) {
  const seccion = crearElemento("section", "ficha__seccion");
  seccion.appendChild(crearElemento("h3", "", titulo));
  const lista = crearElemento("ul", "ficha__lista");
  elementos.forEach(function (elemento) { lista.appendChild(elemento); });
  seccion.appendChild(lista);
  return seccion;
}

function mostrarFicha(id) {
  const destino = buscarDestinoPorId(id);
  if (!destino) return;
  destinoActualId = id;

  contenidoDetalle.replaceChildren();
  contenidoDetalle.appendChild(crearImagen(destino, "ficha__imagen"));
  contenidoDetalle.appendChild(crearElemento("span", "etiqueta", destino.categoria));
  contenidoDetalle.appendChild(crearElemento("h2", "", destino.nombre));
  contenidoDetalle.appendChild(crearElemento("p", "", destino.pais));

  const acciones = crearElemento("div", "ficha__acciones");
  const esFavorito = favoritos.includes(id);
  const esPendiente = pendientes.includes(id);
  acciones.appendChild(crearBotonAccion(esFavorito ? "Quitar de favoritos" : "♥ Marcar como favorito", "favorito", id, esFavorito));
  acciones.appendChild(crearBotonAccion(esPendiente ? "Quitar de pendientes" : "🕒 Agregar a pendientes", "pendiente", id, esPendiente));
  contenidoDetalle.appendChild(acciones);

  // Lugares imprescindibles 
  const itemsLugares = destino.lugares.map(function (lugar) {
    const item = crearElemento("li");
    item.appendChild(crearElemento("strong", "", lugar.nombre));
    if (lugar.descripcion) item.appendChild(crearElemento("span", "", ": " + lugar.descripcion));
    return item;
  });
  contenidoDetalle.appendChild(crearSeccionLista("Lugares imprescindibles", itemsLugares));

  // Gastronomía: solo se muestra si hay datos.
  if (destino.gastronomia && destino.gastronomia.length > 0) {
    const itemsComida = destino.gastronomia.map(function (plato) { return crearElemento("li", "", plato); });
    contenidoDetalle.appendChild(crearSeccionLista("Gastronomía típica", itemsComida));
  }

  mostrarVista("detalle");
}

/* ---------- 11. FAVORITOS Y PENDIENTES ---------- */

function alternarEnLista(lista, id) {
  const posicion = lista.indexOf(id);
  if (posicion === -1) {
    lista.push(id);
  } else {
    lista.splice(posicion, 1);
  }
}

function actualizarTodo() {
  llenarFiltroPaises();
  actualizarCatalogo();
  actualizarFavoritosYPendientes();
  if (!document.getElementById("vista-detalle").hidden && destinoActualId) {
    mostrarFicha(destinoActualId);
  }
}

// DELEGACIÓN DE EVENTOS.
function manejarClicEnDestinos(evento) {
  const boton = evento.target.closest("button[data-accion]");
  if (!boton) return;
  const id = boton.dataset.id;

  if (boton.dataset.accion === "ver") {
    mostrarFicha(id);
    return;
  }
    if (boton.dataset.accion === "eliminar") {
    const confirmar = window.confirm("¿Estás segura de que deseas eliminar este destino?");

    if (!confirmar) return;

    destinosAgregados = destinosAgregados.filter(function (d) {
      return d.id !== id;
    });

    destinos = destinos.filter(function (d) {
      return d.id !== id;
    });

    favoritos = favoritos.filter(function (favorito) {
      return favorito !== id;
    });

    pendientes = pendientes.filter(function (pendiente) {
      return pendiente !== id;
    });

    if (destinoActualId === id) {
      destinoActualId = null;
      mostrarVista("explorar");
    }

    guardarDatos();
    actualizarTodo();
    return;
  }
  if (boton.dataset.accion === "favorito") alternarEnLista(favoritos, id);
  if (boton.dataset.accion === "pendiente") alternarEnLista(pendientes, id);

  guardarDatos();
  actualizarTodo();
}

/* ---------- 12. AGREGAR DESTINOS ---------- */

const PATRON_TEXTO = /^[\p{L}\p{N}\s.,'’()-]+$/u;   // letras, números y signos simples

function convertirLugares(texto) {
  return texto.split(",")
    .map(function (lugar) { return lugar.trim(); })
    .filter(function (lugar) { return lugar !== ""; });
}

function existeDestino(nombre, pais) {
  return destinos.some(function (destino) {
    return normalizar(destino.nombre) === normalizar(nombre) && normalizar(destino.pais) === normalizar(pais);
  });
}

// Devuelve un texto de error, o "" si todo está bien.
function validarDestino(nombre, pais, categoria, lugares) {
  if (nombre === "" || pais === "" || categoria === "" || lugares.length === 0) {
    return "Hay campos vacíos. Completa el nombre, el país, la categoría y al menos un lugar imprescindible.";
  }
  if (nombre.length < 2 || pais.length < 2) {
    return "El nombre y el país deben tener al menos 2 caracteres.";
  }
  if (!PATRON_TEXTO.test(nombre) || !PATRON_TEXTO.test(pais)) {
    return "El nombre o el país tienen caracteres no permitidos. Usa solo letras, números y signos simples.";
  }
  if (lugares.some(function (lugar) { return lugar.length > 60 || !PATRON_TEXTO.test(lugar); })) {
    return "Algún lugar tiene un formato inválido. Usa textos de hasta 60 caracteres separados por comas.";
  }
  if (existeDestino(nombre, pais)) {
    return "Ese destino ya existe en el catálogo. Cambia el nombre o el país.";
  }
  return "";
}

function manejarEnvioDestino(evento) {
  evento.preventDefault();

  const nombre = campoNombre.value.trim();
  const pais = campoPais.value.trim();
  const categoria = campoCategoria.value;
  const lugares = convertirLugares(campoLugares.value);

  const error = validarDestino(nombre, pais, categoria, lugares);
  if (error !== "") {
    mostrarMensaje(mensajeDestino, error, true);
    return;
  }

  const nuevoDestino = {
    id: "usuario-" + Date.now(),
    nombre: nombre,
    pais: pais,
    categoria: categoria,
    imagen: "",   // Sin foto: se usará la imagen genérica
    lugares: lugares.map(function (lugar) { return { nombre: lugar, descripcion: "" }; }),
    gastronomia: []
  };

  destinosAgregados.push(nuevoDestino);
  destinos.push(nuevoDestino);
  guardarDatos();
  actualizarTodo();

  formDestino.reset();
  mostrarMensaje(mensajeDestino, "¡Listo! \"" + nombre + "\" se agregó al catálogo.", false);
}

/* ---------- 13. EVENTOS E INICIO ---------- */

function iniciarEventos() {
  formLogin.addEventListener("submit", manejarLogin);
  botonSalir.addEventListener("click", cerrarSesion);

  // Delegación en el menú
  menu.addEventListener("click", function (evento) {
    const boton = evento.target.closest("[data-vista]");
    if (boton) mostrarVista(boton.dataset.vista);
  });

  // Delegación en catálogo, favoritos, pendientes y ficha
  [catalogo, listaFavoritos, listaPendientes, contenidoDetalle].forEach(function (contenedor) {
    contenedor.addEventListener("click", manejarClicEnDestinos);
  });

  botonVolver.addEventListener("click", function () { mostrarVista("explorar"); });

  buscador.addEventListener("input", actualizarCatalogo);
  filtroCategoria.addEventListener("change", actualizarCatalogo);
  filtroPais.addEventListener("change", actualizarCatalogo);

  formDestino.addEventListener("submit", manejarEnvioDestino);
}

function iniciarAplicacion() {
  cargarDatos();
  llenarFiltroCategorias();
  actualizarTodo();
  iniciarEventos();
}

iniciarAplicacion();