# 🛒 Shopee Cart Simulator

Um simulador de carrinho de compras desenvolvido em Node.js com foco em aprendizado de backend, modularização e lógica de sistemas de e-commerce.

O projeto reproduz funcionalidades básicas presentes em plataformas como a Shopee, permitindo adicionar produtos, remover itens, calcular subtotais e gerar o valor total do carrinho.

---

# 📖 Visão Geral

Este projeto foi desenvolvido com o objetivo de praticar conceitos fundamentais do ecossistema Node.js e JavaScript moderno.

Apesar de simples, ele trabalha conceitos extremamente importantes para qualquer desenvolvedor backend:

* Estruturação de projeto
* Modularização
* Manipulação de objetos
* Arrays
* Funções assíncronas
* Separação de responsabilidades
* Lógica de negócios
* Simulação de regras de e-commerce

O sistema foi construído de maneira modular para facilitar manutenção, leitura e futuras expansões.

---

# 🎯 Objetivos do Projeto

O foco principal não foi criar um e-commerce completo, mas sim entender como sistemas de carrinho funcionam internamente.

Este projeto busca praticar:

✅ Estrutura backend com Node.js
✅ Organização de código em módulos
✅ Manipulação de listas e objetos
✅ Regras de negócio de carrinho
✅ Operações CRUD básicas
✅ Métodos dinâmicos com `this`
✅ Fluxo de execução assíncrono
✅ Simulação de subtotal e total de compras

---

# 🛠️ Tecnologias Utilizadas

| Tecnologia           | Função                          |
| -------------------- | ------------------------------- |
| Node.js              | Ambiente de execução JavaScript |
| JavaScript ESModules | Estrutura moderna do projeto    |
| npm                  | Gerenciamento de dependências   |

---

# 📂 Estrutura Completa do Projeto

```bash
carrinho-da-shopee-main/
│
├── src/
│   │
│   ├── index.js
│   │
│   └── services/
│       │
│       ├── cart.js
│       └── item.js
│
├── package.json
├── package-lock.json
└── README.md
```

---

# 📁 Explicação da Estrutura

## `src/index.js`

Arquivo principal da aplicação.

Responsável por:

* Inicializar o carrinho
* Criar produtos
* Adicionar itens
* Remover itens
* Exibir informações
* Calcular total final

É o ponto de entrada da aplicação.

---

## `src/services/cart.js`

Responsável pelas regras de negócio do carrinho.

Funções:

* adicionar item
* remover item
* calcular total
* listar produtos

Essa separação evita código desorganizado.

---

## `src/services/item.js`

Responsável pela criação dos produtos.

Cada item possui:

* nome
* preço
* quantidade
* subtotal dinâmico

---

# ⚙️ Como Funciona o Sistema

O sistema cria objetos representando produtos.

Exemplo:

```js
{
  name: "Hotwheels Ferrari",
  price: 20.99,
  quantity: 1
}
```

Esses objetos são armazenados dentro de um array chamado:

```js
const myCart = [];
```

O carrinho então executa operações sobre esses itens.

---

# 🚀 Como Executar o Projeto

# 1. Instalar Node.js

Baixe e instale:

https://nodejs.org/

---

# 2. Verificar instalação

Abra o terminal:

```bash
node -v
npm -v
```

Resultado esperado:

```bash
v22.x.x
10.x.x
```

---

# 3. Clonar o repositório

```bash
git clone https://github.com/seu-usuario/seu-repositorio.git
```

---

# 4. Entrar na pasta do projeto

```bash
cd carrinho-da-shopee-main
```

---

# 5. Instalar dependências

```bash
npm install
```

---

# 6. Executar aplicação

```bash
node src/index.js
```

---

# 🖥️ Resultado Esperado

```bash
🛒 Welcome to your Shopee Cart!

Shopee cart list:
1. Hotwheels Ferrari - R$ 20.99 | 1x | Subtotal = 20.99

Shopee Cart TOTAL IS:
🎁Total: 20.99
```

---

# 📦 Funcionalidades

# ➕ Adicionar Produtos

Produtos podem ser adicionados dinamicamente ao carrinho.

Exemplo:

```js
await cartService.addItem(myCart, item1);
```

---

# ➖ Remover Produtos

O sistema consegue remover unidades de um produto.

Se a quantidade chegar a zero, o item pode ser removido completamente.

---

# 📋 Exibir Carrinho

Mostra:

* nome do produto
* preço
* quantidade
* subtotal

---

# 💰 Calcular Total

O sistema percorre todos os itens do carrinho e soma os subtotais.

---

# 🧠 Conceitos Técnicos Trabalhados

# Modularização

O projeto separa responsabilidades em arquivos diferentes.

Isso melhora:

* manutenção
* escalabilidade
* legibilidade

---

# Métodos Dinâmicos com `this`

Um dos pontos mais importantes do projeto.

## ❌ Problema Inicial

```js
subtotal: () => price * quantity
```

Esse código parecia correto, mas continha um erro lógico.

Os valores ficavam presos no momento da criação do objeto.

---

## ✅ Solução Correta

```js
subtotal() {
  return this.price * this.quantity;
}
```

Agora o subtotal sempre usa os valores atuais do objeto.

---

# Separação de Responsabilidades

Cada arquivo possui uma função específica.

Isso evita:

* acoplamento excessivo
* repetição de código
* arquivos gigantes

---

# 📌 Fluxo da Aplicação

```text
Criar item
   ↓
Adicionar no carrinho
   ↓
Remover unidades
   ↓
Exibir itens
   ↓
Calcular total
```

---

# ⚠️ Problemas Corrigidos Durante o Desenvolvimento

# 1. Erro de Subtotal

## Problema

```js
subtotal: () => price * quantity
```

## Solução

```js
subtotal() {
  return this.price * this.quantity;
}
```

---

# 2. Problema com ESModules

Foi necessário configurar:

```json
"type": "module"
```

no `package.json`.

---

# 3. Problemas de Ambiente

Durante a execução ocorreram problemas relacionados a:

* Node.js não instalado
* PATH do Windows
* execução de scripts PowerShell
* diretório incorreto

Todos corrigidos posteriormente.

---

# 🔥 Melhorias Futuras

O projeto ainda pode evoluir bastante.

---

# 🛒 Backend

## Melhorias possíveis:

* Banco de dados
* API REST
* Controle de estoque
* Sistema de usuários
* Persistência de carrinho
* Integração com pagamentos
* Sistema de cupons
* Histórico de pedidos

---

# 🎨 Frontend

## Melhorias possíveis:

* Interface gráfica
* Dashboard
* Responsividade
* Dark mode
* React
* Integração com API

---

# ☁️ Deploy

## Futuramente:

* Render
* Railway
* Vercel
* Docker

---

# 📚 Objetivo Educacional

Este projeto foi criado para fins educacionais e prática de backend com Node.js.

Não foi projetado para uso em produção.

---

# 👨‍💻 Autor

Desenvolvido por Mayckon.

---

# 📄 Licença

Projeto livre para estudos e aprendizado.
