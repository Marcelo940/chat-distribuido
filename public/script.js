const socket = io();

const login = document.getElementById("login");
const areaChat = document.getElementById("areaChat");
const nomeInput = document.getElementById("nome");
const mensagemInput = document.getElementById("mensagem");
const mensagens = document.getElementById("mensagens");
const usuariosLista = document.getElementById("usuarios");

let nomeUsuario = "";

function entrarNoChat() {
  const nome = nomeInput.value.trim();

  if (nome === "") {
    alert("Digite seu nome para entrar no chat.");
    return;
  }

  nomeUsuario = nome;
  socket.emit("entrar", nome);

  login.classList.add("oculto");
  areaChat.classList.remove("oculto");
}

function enviarMensagem() {
  const mensagem = mensagemInput.value.trim();

  if (mensagem === "") return;

  socket.emit("enviarMensagem", { mensagem });
  mensagemInput.value = "";
}

mensagemInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    enviarMensagem();
  }
});

socket.on("receberMensagem", (dados) => {
  const div = document.createElement("div");
  div.classList.add("mensagem");

  div.innerHTML = `
    <strong>${dados.nome}</strong>
    <small> ${dados.horario}</small>
    <p>${dados.mensagem}</p>
  `;

  mensagens.appendChild(div);
  mensagens.scrollTop = mensagens.scrollHeight;
});

socket.on("mensagemSistema", (texto) => {
  const div = document.createElement("div");
  div.classList.add("sistema");
  div.textContent = texto;

  mensagens.appendChild(div);
  mensagens.scrollTop = mensagens.scrollHeight;
});

socket.on("usuariosOnline", (usuarios) => {
  usuariosLista.innerHTML = "";

  usuarios.forEach((usuario) => {
    const li = document.createElement("li");
    li.textContent = usuario;
    usuariosLista.appendChild(li);
  });
});