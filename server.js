const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

const usuarios = {};

io.on("connection", (socket) => {
  console.log("Usuário conectado:", socket.id);

  socket.on("entrar", (nome) => {
    usuarios[socket.id] = nome;

    io.emit("mensagemSistema", `${nome} entrou no chat`);
    io.emit("usuariosOnline", Object.values(usuarios));
  });

  socket.on("enviarMensagem", (dados) => {
    io.emit("receberMensagem", {
      nome: usuarios[socket.id],
      mensagem: dados.mensagem,
      horario: new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    });
  });

  socket.on("disconnect", () => {
    const nome = usuarios[socket.id];

    if (nome) {
      delete usuarios[socket.id];
      io.emit("mensagemSistema", `${nome} saiu do chat`);
      io.emit("usuariosOnline", Object.values(usuarios));
    }

    console.log("Usuário desconectado:", socket.id);
  });
});
app.get("/api/status", (req, res) => {
  res.json({
    sistema: "Chat Distribuído",
    tecnologia: "Node.js, Express e Socket.IO",
    usuariosOnline: Object.keys(usuarios).length,
    usuarios: Object.values(usuarios),
    status: "online"
  });
  
});
server.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});