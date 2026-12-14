// Interfaz del chatbot: preguntas sugeridas, conversación e historial básico.
const preguntas = ["¿Qué es la Universidad Autónoma de Santo Domingo?", "¿Cuál es la misión de la UASD?", "¿Cuáles son los fines de la Universidad?", "¿Cuáles son las funciones fundamentales de la UASD?", "¿Qué establece el Estatuto sobre la autonomía universitaria?", "¿Cuáles son los principios que orientan a la Universidad?", "¿Cómo está organizada la Universidad?", "¿Cuáles son los organismos de gobierno de la UASD?", "¿Qué es el Claustro Mayor?", "¿Qué es el Claustro Menor?", "¿Qué es el Consejo Universitario?", "¿Quiénes integran el Consejo Universitario?", "¿Cuáles son las atribuciones del Consejo Universitario?", "¿Cuáles son las funciones del Rector?", "¿Cuáles son las funciones de los Vicerrectores?", "¿Qué son las Facultades?", "¿Cómo se organizan las Facultades?", "¿Qué son los Consejos Directivos de Facultad?", "¿Cuáles son las funciones de los Decanos?", "¿Qué son las Escuelas?", "¿Cuáles son las funciones de los Directores de Escuela?", "¿Qué establece el Estatuto sobre los Recintos, Centros y Subcentros Universitarios?", "¿Qué establece el Estatuto sobre el personal docente?", "¿Cuáles son los derechos del personal docente?", "¿Cuáles son los deberes del personal docente?", "¿Qué establece el Estatuto sobre los estudiantes?", "¿Cuáles son los derechos de los estudiantes?", "¿Cuáles son los deberes de los estudiantes?", "¿Qué establece el Estatuto sobre la representación estudiantil?", "¿Qué establece el Estatuto sobre la investigación?", "¿Qué establece el Estatuto sobre el postgrado?", "¿Qué establece el Estatuto sobre la extensión universitaria?", "¿Qué establece el Estatuto sobre el bienestar universitario?", "¿Qué establece el Estatuto sobre el régimen disciplinario?", "¿Qué establece el Estatuto sobre el patrimonio universitario?"];
const lista = document.getElementById("listaPreguntas");
const mensajes = document.getElementById("mensajes");
const formulario = document.getElementById("formulario");
const campo = document.getElementById("pregunta");
const botonEnviar = document.getElementById("enviar");
const estado = document.getElementById("estado");

preguntas.forEach(pregunta => {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "pregunta-sugerida";
  boton.textContent = pregunta;
  boton.addEventListener("click", () => enviarPregunta(pregunta));
  lista.appendChild(boton);
});

function agregarMensaje(tipo, texto, fuente = "") {
  const articulo = document.createElement("article");
  articulo.className = `mensaje ${tipo}`;
  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = tipo === "bot" ? "U" : "Tú";
  const burbuja = document.createElement("div");
  burbuja.className = "burbuja";
  const parrafo = document.createElement("p");
  parrafo.textContent = texto;
  burbuja.appendChild(parrafo);
  if (fuente) {
    const referencia = document.createElement("small");
    referencia.className = "fuente";
    referencia.textContent = fuente;
    burbuja.appendChild(referencia);
  }
  articulo.append(avatar, burbuja);
  mensajes.appendChild(articulo);
  mensajes.scrollTop = mensajes.scrollHeight;
}

async function enviarPregunta(texto) {
  const pregunta = String(texto || "").trim();
  if (!pregunta) return;
  agregarMensaje("usuario", pregunta);
  campo.value = "";
  botonEnviar.disabled = true;
  botonEnviar.textContent = "Consultando...";
  const esperando = document.createElement("article");
  esperando.className = "mensaje bot";
  esperando.innerHTML = '<div class="avatar">U</div><div class="burbuja"><p>Estoy consultando el Estatuto...</p></div>';
  mensajes.appendChild(esperando);
  mensajes.scrollTop = mensajes.scrollHeight;

  try {
    const respuesta = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pregunta })
    });
    const datos = await respuesta.json();
    esperando.remove();
    if (!respuesta.ok) throw new Error(datos.error || "No se pudo completar la consulta.");
    agregarMensaje("bot", datos.respuesta, datos.fuente || "Estatuto Orgánico de la UASD");
  } catch (error) {
    esperando.remove();
    agregarMensaje("bot", error.message || "No se pudo conectar con el servidor. Verifica que esté funcionando.");
  } finally {
    botonEnviar.disabled = false;
    botonEnviar.textContent = "Enviar";
    campo.focus();
  }
}

formulario.addEventListener("submit", event => {
  event.preventDefault();
  enviarPregunta(campo.value);
});

document.getElementById("limpiar").addEventListener("click", () => {
  mensajes.innerHTML = "";
  agregarMensaje("bot", "Conversación limpia. ¿Qué deseas consultar sobre el Estatuto Orgánico de la UASD?");
  campo.focus();
});

async function comprobarServidor() {
  try {
    const respuesta = await fetch("/api/estado");
    const datos = await respuesta.json();
    if (datos.servidor === "activo" && datos.estatuto === "cargado" && datos.inteligenciaArtificial) {
      estado.className = "estado ok";
      estado.innerHTML = "<i></i> Sistema conectado";
    } else {
      estado.className = "estado error";
      estado.innerHTML = "<i></i> Revisar configuración";
    }
  } catch {
    estado.className = "estado error";
    estado.innerHTML = "<i></i> Servidor desconectado";
  }
}
comprobarServidor();
