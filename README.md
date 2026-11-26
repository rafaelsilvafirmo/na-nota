# 🧾 Na Nota

**Aplicação web para gerenciamento de vendas fiado, clientes e movimentações financeiras.**

O Na Nota é um projeto desenvolvido para digitalizar o controle de vendas fiado em pequenos estabelecimentos comerciais, permitindo acompanhar clientes, limites de crédito, compras, pagamentos e saldos individuais.

O nome faz referência à expressão popular "Bota na nota", utilizada em estabelecimentos comerciais para registrar compras que serão pagas posteriormente.

> Projeto em desenvolvimento, criado como iniciativa prática de aprendizagem em desenvolvimento de software e construção de soluções com apoio de inteligência artificial.

## 🎯 Objetivo

Desenvolver uma aplicação simples e intuitiva que ajude pequenos comerciantes a organizar suas vendas fiado, acompanhar valores pendentes e consultar o histórico financeiro de cada cliente.

## 📸 Demonstração

### Dashboard
![Dashboard](docs/screenshots/dashboard-desktop.png)

### Gestão de clientes
![Lista de clientes](docs/screenshots/clientes-desktop.png)

### Experiência mobile
![Lista de clientes mobile](docs/screenshots/clientes-mobile.png)
![Movimentação mobile](docs/screenshots/movimentacao-mobile.png)

## Funcionalidades implementadas

- **Listagem de clientes:** visualização dos clientes cadastrados e seus respectivos saldos.
- **Cadastro de clientes:** inclusão de novos clientes com nome, telefone opcional e limite de crédito.
- **Detalhes do cliente:** consulta e edição de informações cadastrais.
- **Controle de limite de crédito:** acompanhamento do limite, saldo atual e crédito disponível.
- **Registro de compras:** lançamento de novas compras vinculadas a um cliente.
- **Registro de pagamentos:** lançamento de pagamentos totais ou parciais.
- **Histórico financeiro:** consulta individual das compras e dos pagamentos registrados.
- **Validação de operações:** regras para impedir registros inválidos e pagamentos superiores ao saldo devedor.
- **Confirmação de compras acima do limite:** o comerciante pode confirmar uma compra que ultrapasse o crédito disponível.

## 🧠 Regras de negócio

### Cálculo do saldo

O saldo atual de cada cliente é calculado a partir do saldo inicial e das movimentações financeiras:

`Saldo atual = Saldo inicial + Compras - Pagamentos`

### Compras

- Cada compra deve estar vinculada a um cliente.
- O valor da compra deve ser positivo e válido.
- Compras dentro do limite disponível podem ser registradas normalmente.
- Compras que ultrapassem o limite disponível exigem confirmação do comerciante.

### Pagamentos

- O pagamento deve ter valor positivo e válido.
- Não é permitido registrar pagamentos superiores ao saldo devedor.
- Clientes sem saldo devedor não podem receber novos registros de pagamento.

### Identificação e valores monetários

- Cada cliente possui um identificador próprio, independente do nome.
- Cada movimentação possui um identificador único e uma referência ao cliente correspondente.
- Os valores monetários são armazenados em centavos inteiros, evitando imprecisões comuns em operações com números decimais.

## 🖥️ Tecnologias utilizadas

- **React** — construção da interface e gerenciamento dos componentes.
- **TypeScript** — tipagem estática e organização do código.
- **Vite** — ambiente de desenvolvimento e ferramenta de build.
- **Tailwind CSS** — estilização da interface.
- **Lucide React** — biblioteca de ícones.
- **Bolt** — ferramenta de IA utilizada como apoio à geração, análise e implementação de código.

## 🏗️ Estrutura do projeto

```text
na-nota/
├── src/
│   ├── components/
│   │   ├── ClientDetailsModal.tsx
│   │   ├── MovementFormModal.tsx
│   │   └── ClientHistoryModal.tsx
│   ├── lib/
│   │   ├── clients.ts
│   │   ├── movements.ts
│   │   ├── money.ts
│   │   └── formStyles.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── docs/
│   └── DIARIO_DE_DESENVOLVIMENTO.md
├── screenshots/
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
└── README.md
```

*Estrutura de referência, sujeita a ajustes conforme a evolução do projeto.*

## Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- npm instalado.

### Instalação

Clone o repositório:

```bash
git clone https://github.com/rafaelsilvafirmo/na-nota.git
```

Entre na pasta:

```bash
cd na-nota
```

Instale as dependências:

```bash
npm install
```

Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
```

## Estado atual e limitações

O projeto possui funcionalidades de cadastro, edição e gerenciamento de movimentações financeiras, mas ainda está em fase de desenvolvimento.

Limitações atuais:

- Os dados são mantidos em memória durante a execução da aplicação.
- Não existe integração com banco de dados.
- Ao atualizar a página, os dados modificados durante a sessão são perdidos.
- Ainda não há autenticação ou gerenciamento de múltiplos comerciantes.
- Não há implementação de juros, vencimentos ou fechamento de períodos de cobrança.
- Os indicadores e status do dashboard ainda não são atualizados automaticamente com base nas movimentações.

Esses pontos fazem parte das possibilidades de evolução do projeto.

## 🤖 Desenvolvimento com inteligência artificial

O Bolt foi utilizado como ferramenta de apoio ao desenvolvimento, especialmente na geração e modificação de componentes, organização de arquivos e implementação de funcionalidades.

O processo não se limita à geração automática de código. As funcionalidades são desenvolvidas a partir de requisitos e regras de negócio definidos, com análise das alterações, revisão das implementações e realização de testes.

O objetivo é utilizar IA para acelerar o desenvolvimento sem deixar de compreender as decisões técnicas e o funcionamento da aplicação.

## Próximos passos

- Revisar e aprimorar a arquitetura do código.
- Definir e implementar uma estratégia de persistência de dados.
- Melhorar a experiência de uso e a responsividade.
- Aprimorar os testes e as validações.
- Atualizar a documentação conforme novas funcionalidades forem implementadas.

## 🚧 Status do projeto

**Em desenvolvimento.**

O Na Nota é um projeto de portfólio desenvolvido no contexto dos estudos de Análise e Desenvolvimento de Sistemas, com foco em desenvolvimento de aplicações, regras de negócio e uso prático de ferramentas de inteligência artificial.

---

Desenvolvido como projeto de aprendizagem e experimentação tecnológica.