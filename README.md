# API Hono

Uma API simples construída com Hono, TypeScript e Node.js. Esta API utiliza OpenAPI para documentação e inclui um endpoint de saúde para verificação de status.

## Descrição

Esta é uma API RESTful desenvolvida utilizando o framework Hono para Node.js, com suporte a TypeScript. A API está configurada para gerar documentação OpenAPI automaticamente e inclui uma interface visual para explorar a documentação via Scalar.

Atualmente, a API possui:
- Endpoint de saúde (`/health`)
- Documentação OpenAPI disponível em `/docs`

## Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn

## Instalação

1. Clone o repositório:
   ```bash
   git clone https://github.com/Kass204/Hono-Api.git
   cd hono-api
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

## Como executar

### Desenvolvimento
Para executar em modo de desenvolvimento com recarregamento automático:
```bash
npm run dev
```

O servidor será iniciado em `http://localhost:3000`.

### Produção
Para construir e executar em produção:
```bash
npm run build
npm start
```

## Endpoints

### Saúde da API
- **GET** `/health`
  - Descrição: Verifica o status da API
  - Resposta: `{ "status": "ok" }`

## Documentação

A documentação completa da API está disponível em:
- **OpenAPI JSON**: `http://localhost:3000/docs.json`
- **Interface Visual**: `http://localhost:3000/docs` (usando Scalar)

## Estrutura do Projeto

```
src/
├── app.ts          # Configuração principal da aplicação
├── server.ts       # Inicialização do servidor
└── features/
    └── health/
        └── health.routes.ts  # Rotas de saúde
```

## Tecnologias Utilizadas

- **Hono**: Framework web para Node.js
- **TypeScript**: Superset do JavaScript com tipagem estática
- **Zod**: Validação de esquemas
- **@hono/zod-openapi**: Integração OpenAPI com Hono
- **@scalar/hono-api-reference**: Interface visual para documentação OpenAPI

## Scripts Disponíveis

- `npm run dev`: Executa o servidor em modo de desenvolvimento
- `npm run build`: Compila o TypeScript
- `npm start`: Executa o servidor em produção

## Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## Licença

Este projeto está sob a licença ISC.