# Microserviços - Payment & Product APIs

Este projeto contém dois microserviços desenvolvidos em NestJS que trabalham em conjunto. Com intuito de simular uma operação assincrona no processo de compra de um produto e validação do pagamento.

## 📋 Pré-requisitos

Antes de executar as APIs, certifique-se de ter instalado:

- **Node.js** (versão 18 ou superior)
- **npm** ou **yarn**
- **PostgreSQL** (versão 12 ou superior)
- **Redis** (versão 6 ou superior)
- **RabbitMQ** (versão 3.8 ou superior)

## 🏗️ Arquitetura

![Arquitetura dos Microserviços](image/arquitetu-microservices.png)

- **API Product** (Porta 3000): Gerencia produtos, usuários e compras
- **API Payment** (Porta 4000): Processa pagamentos e gerencia cartões

## 🚀 Configuração do Ambiente

### 1. Configuração do Banco de Dados

Crie dois bancos de dados no PostgreSQL:

```sql
CREATE DATABASE product;
CREATE DATABASE payment;
```

### 2. Configuração do Redis

Inicie o Redis na porta padrão (6379):

```bash
redis-server
```

### 3. Configuração do RabbitMQ

Inicie o RabbitMQ com as configurações padrão:

```bash
rabbitmq-server
```

## 📦 Instalação e Execução

### API Product

```bash
# Navegue para o diretório da API Product
cd api-product

# Instale as dependências
npm install

# Execute em modo de desenvolvimento
npm run start:dev

# Ou execute em modo de produção
npm run build
npm run start:prod
```

A API Product estará disponível em: `http://localhost:3000`

### API Payment

```bash
# Navegue para o diretório da API Payment
cd api-payment

# Instale as dependências
npm install

# Execute em modo de desenvolvimento
npm run start:dev

# Ou execute em modo de produção
npm run build
npm run start:prod
```

A API Payment estará disponível em: `http://localhost:4000`

## ⚙️ Variáveis de Ambiente

### API Product (.env)

```env
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=sua_senha
POSTGRES_DATABASE=product
PORT=3000
MODE=DEV
SECRET_HASH=sua_hash_secreta
RABBIT_MQ_URL=amqp://guest:guest@localhost:5672
RABBIT_MQ_QUEUE=process_payment_queue
```

### API Payment (.env)

```env
BD_HOST=localhost
BD_PORT=5432
BD_USER=postgres
BD_PASSWORD=sua_senha
BD_DATABASE=payment
PORT=4000
MODE=DEV
SECRET_HASH=sua_hash_secreta
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu_email@gmail.com
SMTP_FROM=seu_email@gmail.com
SMTP_PASS=sua_senha_app
RABBIT_MQ_URL=amqp://guest:guest@localhost:5672
RABBIT_MQ_QUEUE=process_payment_queue
REDIS_HOST=localhost
REDIS_PORT=6379
```

## 🔧 Scripts Disponíveis

Para ambas as APIs:

- `npm run start` - Executa a aplicação
- `npm run start:dev` - Executa em modo de desenvolvimento com hot reload
- `npm run start:debug` - Executa em modo debug
- `npm run build` - Compila o projeto
- `npm run test` - Executa os testes
- `npm run lint` - Executa o linter

## 🌐 Endpoints Principais

### API Product (http://localhost:3000)

- `GET /products` - Lista produtos
- `POST /products` - Cria produto
- `POST /users` - Cria usuário
- `POST /buy-products` - Processa compra

### API Payment (http://localhost:4000)

- `POST /cards` - Cria cartão
- `GET /cards` - Lista cartões
- Processamento de pagamentos via RabbitMQ

## 🔄 Comunicação entre Microserviços

As APIs se comunicam através do **RabbitMQ** usando a fila `process_payment_queue`. Quando uma compra é realizada na API Product, uma mensagem é enviada para a API Payment processar o pagamento.

## 🚨 Solução de Problemas

### Erro de Conexão com Banco

- Verifique se o PostgreSQL está rodando
- Confirme as credenciais no arquivo .env
- Certifique-se de que os bancos `product` e `payment` existem

### Erro de Conexão com Redis

- Verifique se o Redis está rodando: `redis-cli ping`
- Confirme a porta no arquivo .env

### Erro de Conexão com RabbitMQ

- Verifique se o RabbitMQ está rodando
- Acesse o painel admin em: `http://localhost:15672` (guest/guest)

## 📝 Notas Importantes

- Execute primeiro a API Product, depois a API Payment
- As APIs devem rodar simultaneamente para funcionalidade completa
- Certifique-se de que todos os serviços externos (PostgreSQL, Redis, RabbitMQ) estejam rodando antes de iniciar as APIs
