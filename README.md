# Chat Distribuído em Tempo Real

## Descrição

Este projeto foi desenvolvido para a disciplina de Sistemas Distribuídos com o objetivo de demonstrar conceitos de comunicação em rede, troca de mensagens em tempo real e integração entre diferentes componentes de software.

O sistema consiste em um chat em tempo real onde múltiplos usuários podem se conectar simultaneamente e trocar mensagens através de um servidor central.

Além do chat, o sistema disponibiliza uma API REST para consulta do estado da aplicação e monitoramento dos usuários conectados.

---

## Informações do Projeto

**Disciplina:** Sistemas Distribuídos

**Projeto:** Chat Distribuído em Tempo Real

**Desenvolvedor:** Marcelo Augusto Pereira Barreto

---

## Objetivos do Projeto

* Implementar comunicação em tempo real utilizando WebSockets.
* Aplicar conceitos de Sistemas Distribuídos.
* Permitir a conexão simultânea de múltiplos clientes.
* Disponibilizar informações do sistema através de uma API REST.
* Demonstrar a integração entre cliente, servidor e serviços de rede.

---

## Tecnologias Utilizadas

* Node.js
* Express
* Socket.IO
* HTML5
* CSS3
* JavaScript

---

## Arquitetura do Sistema

```text
Cliente A (Navegador)
          │
          ▼
Frontend Web
(HTML/CSS/JavaScript)
          │
          ▼
Servidor Node.js
 + Express
 + Socket.IO
          │
          ├── API REST (/api/status)
          │
          ▼
Cliente B (Navegador)
```

---

## Funcionamento

1. O usuário acessa o sistema através do navegador.
2. O cliente estabelece conexão com o servidor utilizando Socket.IO.
3. As mensagens são enviadas ao servidor.
4. O servidor distribui as mensagens para todos os clientes conectados.
5. A lista de usuários online é atualizada automaticamente.
6. A API REST permite consultar informações sobre o sistema.

---

## Demonstração

O sistema permite:

* Conexão simultânea de múltiplos usuários;
* Troca de mensagens em tempo real;
* Atualização automática da lista de usuários online;
* Consulta do status do sistema através da API REST.

Durante os testes realizados, dois usuários ("Marcelin" e "Jessica") foram conectados simultaneamente ao sistema para validação da troca de mensagens em tempo real e do funcionamento da API REST.

---

## Demonstração em Vídeo

Caso ocorra algum problema durante a apresentação, uma demonstração completa do sistema pode ser visualizada através do vídeo abaixo:

[ https://youtu.be/eL0nZWiuM50 ]

O vídeo apresenta:

* Conexão simultânea de múltiplos usuários;
* Troca de mensagens em tempo real;
* Atualização automática da lista de usuários online;
* Funcionamento da API REST `/api/status`.

---

## API REST

### Endpoint

```http
GET /api/status
```

### Exemplo de retorno

```json
{
  "sistema": "Chat Distribuído",
  "tecnologia": "Node.js, Express e Socket.IO",
  "usuariosOnline": 2,
  "usuarios": [
    "Jessica",
    "Marcelin"
  ],
  "status": "online"
}
```

---

## Características de Sistema Distribuído

O projeto apresenta características de sistemas distribuídos porque:

* Possui múltiplos clientes conectados simultaneamente;
* Os clientes se comunicam através da rede;
* Existe um servidor central responsável pela coordenação das mensagens;
* A comunicação ocorre em tempo real utilizando Socket.IO;
* O sistema disponibiliza uma API REST para compartilhamento de informações;
* Os componentes trabalham de forma integrada para fornecer um único serviço ao usuário;
* A comunicação ocorre por meio de protocolos de rede, permitindo que diferentes dispositivos utilizem o sistema simultaneamente.

---

## Como Executar

### Instalar dependências

```bash
npm install
```

### Executar o servidor

```bash
node server.js
```

### Acessar o sistema

```text
http://localhost:3000
```

### Acessar a API

```text
http://localhost:3000/api/status
```

---

## Considerações Finais

Este projeto demonstra na prática conceitos fundamentais de Sistemas Distribuídos, incluindo comunicação em rede, sincronização de informações entre clientes e gerenciamento centralizado de conexões.

A utilização de Node.js, Express e Socket.IO possibilita uma solução simples, eficiente e adequada para aplicações de comunicação em tempo real.

---

## Autor

Marcelo Augusto Pereira Barreto

Projeto desenvolvido para a disciplina de Sistemas Distribuídos.
