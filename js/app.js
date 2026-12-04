"use strict";

const campoTarea = document.querySelector("#nueva-tarea");
const botonAgregar = document.querySelector("#boton-agregar");
const listaTareas = document.querySelector("#lista-tareas");
const mensajeError = document.querySelector("#mensaje-error");
const mensajeVacio = document.querySelector("#mensaje-vacio");

const totalElemento = document.querySelector("#total");
const completadasElemento = document.querySelector("#completadas");
const pendientesElemento = document.querySelector("#pendientes");
const porcentajeElemento = document.querySelector("#porcentaje");
const barraProgreso = document.querySelector(".barra-progreso");
const progresoElemento = document.querySelector("#progreso");

function crearBoton(texto, accion, claseModificadora) {
  const boton = document.createElement("button");

  boton.type = "button";
  boton.textContent = texto;
  boton.dataset.accion = accion;
  boton.classList.add("tarea__boton", claseModificadora);

  return boton;
}

function crearTarea(texto) {
  const tarea = document.createElement("li");
  tarea.classList.add("tarea");

  const textoTarea = document.createElement("span");
  textoTarea.classList.add("tarea__texto");

  // Se utiliza textContent para evitar interpretar HTML escrito por el usuario.
  textoTarea.textContent = texto;

  const acciones = document.createElement("div");
  acciones.classList.add("tarea__acciones");

  const botonCompletar = crearBoton(
    "Completar",
    "alternar",
    "tarea__boton--completar"
  );

  const botonEliminar = crearBoton(
    "Eliminar",
    "eliminar",
    "tarea__boton--eliminar"
  );

  acciones.append(botonCompletar, botonEliminar);
  tarea.append(textoTarea, acciones);

  return tarea;
}

function agregarTarea() {
  const texto = campoTarea.value.trim();

  if (texto === "") {
    mensajeError.textContent = "Debes escribir una tarea válida.";
    campoTarea.focus();
    return;
  }

  const nuevaTarea = crearTarea(texto);
  listaTareas.append(nuevaTarea);

  campoTarea.value = "";
  mensajeError.textContent = "";
  campoTarea.focus();

  actualizarResumen();
}

