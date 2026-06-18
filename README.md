# Chat Distribuído em Tempo Real

## Descrição

Este projeto foi desenvolvido para a disciplina de Sistemas Distribuídos com o objetivo de demonstrar conceitos de comunicação em rede, troca de mensagens em tempo real e integração entre diferentes componentes de software.

O sistema consiste em um chat em tempo real onde múltiplos usuários podem se conectar simultaneamente e trocar mensagens através de um servidor central.

Além do chat, o sistema disponibiliza uma API REST para consulta do estado da aplicação e monitoramento dos usuários conectados.

---

## Informações do Aluno

**Nome:** Marcelo Augusto Pereira Barreto
**RA:** 1282423073
**Disciplina:** Sistemas Distribuídos
**Projeto:** Chat Distribuído em Tempo Real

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
* HTML
* CSS
* JavaScript

---

## Arquitetura do Sistema

```text
Cliente A
    │
    ▼
Servidor Node.js
    ▲
    │
Cliente B

+
API REST
/api/status
```

---

## Funcionamento

1. O usuário acessa o sistema pelo navegador.
2. O cliente se conecta ao servidor utilizando Socket.IO.
3. As mensagens são enviadas para o servidor.
4. O servidor distribui as mensagens para todos os clientes conectados.
5. A API REST permite consultar informações sobre o sistema.
6. Os usuários conectados podem visualizar mensagens em tempo real sem necessidade de atualizar a página.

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

* Possui múltiplos clientes conectados simultaneamente.
* Os componentes se comunicam através da rede.
* Existe um servidor responsável pela coordenação da comunicação.
* As mensagens são distribuídas em tempo real para todos os clientes conectados.
* Possui uma API REST para disponibilização de informações do sistema.
* Permite compartilhamento de informações entre diferentes nós da aplicação.
* Utiliza comunicação cliente-servidor através de protocolos de rede.

---

## Demonstração

O sistema permite:

* Conexão simultânea de múltiplos usuários.
* Envio de mensagens em tempo real.
* Recebimento instantâneo de mensagens.
* Visualização de usuários online.
* Consulta de status através da API REST.
* Atualização dinâmica da interface sem recarregamento da página.

---

## Como Executar

Instalar dependências:

```bash
npm install
```

Executar servidor:

```bash
node server.js
```

Acessar:

```text
http://localhost:3000
```

API:

```text
http://localhost:3000/api/status
```

---

## Considerações Finais

Este projeto demonstra na prática conceitos fundamentais de Sistemas Distribuídos, incluindo comunicação em rede, sincronização de informações entre clientes e gerenciamento centralizado de conexões. A utilização de Node.js, Express e Socket.IO possibilita uma solução simples, eficiente e adequada para aplicações de comunicação em tempo real.
