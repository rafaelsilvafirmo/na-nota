# Diário de Desenvolvimento — Na Nota

## Dia 1 — 02/11/2026
### Criação do protótipo e primeiro contato com Vibe Coding

### 1. Objetivo

Criar a primeira versão de uma aplicação para gerenciamento de vendas fiado em pequenos estabelecimentos comerciais, utilizando uma ferramenta de inteligência artificial para acelerar o desenvolvimento.

O objetivo inicial era transformar uma ideia de solução em um protótipo funcional, explorando o desenvolvimento de aplicações por meio de instruções em linguagem natural.

### 2. Ferramenta utilizada

- Bolt — ferramenta de desenvolvimento assistido por inteligência artificial.

Inicialmente, houve uma tentativa de utilização do Replit, mas problemas técnicos impediram a continuidade. O desenvolvimento foi então transferido para o Bolt.

### 3. Atividades realizadas

- Criação do projeto inicial no Bolt.
- Definição da proposta de uma aplicação para controle de vendas fiado.
- Geração da primeira interface a partir de instruções em linguagem natural.
- Exploração da interface e das funcionalidades geradas.
- Renomeação do projeto para **Na Nota**.

O nome foi escolhido com referência à expressão popular "Bota na nota", utilizada em estabelecimentos comerciais do interior da Bahia para indicar que uma compra será registrada para pagamento posterior.

### 4. Resultado da implementação

O Bolt gerou uma interface inicial contendo:

- Menu lateral de navegação.
- Indicadores gerais.
- Tabela de clientes.
- Informações financeiras demonstrativas.
- Modal de cadastro e interações iniciais.

A primeira versão apresentou uma interface visual mais completa do que o esperado para um primeiro exercício.

### 5. Primeiras observações técnicas

Durante a exploração, foram identificadas algumas características importantes:

- A ferramenta gera e modifica arquivos do projeto.
- É possível solicitar alterações por linguagem natural e também editar o código manualmente.
- Os dados apresentados inicialmente eram fictícios.
- A aparência de uma funcionalidade não significa necessariamente que todas as suas operações estejam implementadas.
- O Bolt apresentou um plano de implementação sem aguardar uma aprovação explícita antes de iniciar a geração.

Essa última observação reforçou a importância de fornecer instruções claras e acompanhar as alterações realizadas pela IA.

### 6. Aprendizados

O primeiro dia permitiu compreender o conceito inicial de **Vibe Coding**: utilizar linguagem natural e ferramentas de IA para acelerar a criação e a modificação de aplicações.

Também ficou evidente que a IA pode reduzir o tempo necessário para construir uma primeira versão, mas não elimina a necessidade de compreender o código, definir requisitos e validar o comportamento do sistema.

### 7. Resultado do dia

Primeiro protótipo do Na Nota criado, com interface visual e estrutura inicial de uma aplicação de controle de fiado.

---

## Dia 2 — 03/11/2026
### Engenharia reversa e compreensão da aplicação gerada pela IA

### 1. Objetivo

Investigar como o Bolt construiu a primeira versão do Na Nota, identificando as tecnologias utilizadas, a organização dos arquivos, a estrutura dos dados e o funcionamento das principais interações.

A proposta foi evitar a implementação de novas funcionalidades nesse dia e priorizar a compreensão do código existente.

### 2. Tecnologias identificadas

Após análise do projeto, foram identificadas as seguintes tecnologias:

- React — construção da interface e gerenciamento de componentes.
- TypeScript — tipagem e organização do código.
- Vite — ambiente de desenvolvimento e ferramenta de build.
- Tailwind CSS — estilização da aplicação.
- Lucide React — biblioteca de ícones.

Também foram identificadas as fontes DM Sans e Manrope na interface.

### 3. Estrutura inicial analisada

Foram identificados os principais arquivos:

- `src/App.tsx` — componente principal, contendo grande parte da interface, indicadores, tabela e interações.
- `src/index.css` — estilos globais.
- `src/main.tsx` — inicialização da aplicação React.
- `index.html` — documento HTML de entrada.
- `package.json` — dependências e scripts do projeto.

### 4. Investigação do funcionamento

A análise foi direcionada principalmente para:

- Organização da lista de clientes.
- Uso do estado do React (`useState`).
- Atualização dos dados por meio de funções de estado (`setClients`).
- Utilização de métodos como `map` e `filter`.
- Funcionamento do botão de cadastro.
- Comunicação entre a interface principal e os modais.

Foi identificado que os clientes demonstrativos estavam definidos diretamente no código, dentro de `src/App.tsx`, e que as alterações realizadas eram mantidas no estado da aplicação.

### 5. Persistência dos dados

Um dos principais pontos investigados foi a diferença entre os dados iniciais, o estado da aplicação e o armazenamento permanente.

Foi constatado que:

- Os dados iniciais eram definidos no código.
- Os novos dados eram mantidos temporariamente na memória por meio do estado do React.
- Não havia banco de dados conectado.
- Não havia persistência em armazenamento local.
- Ao atualizar a página, as alterações realizadas durante a sessão eram perdidas.

Isso demonstrou que a aplicação possuía interações funcionais, mas ainda não contava com uma estrutura de armazenamento permanente.

### 6. Aprendizados

O segundo dia foi importante para compreender que uma aplicação gerada por IA precisa ser analisada além da interface visual.

Entre os principais aprendizados:

- O React utiliza estados para controlar informações e atualizar a interface.
- Os dados podem estar presentes na aplicação sem estarem armazenados permanentemente.
- A atualização da página pode eliminar informações mantidas apenas em memória.
- Métodos como `map` e `filter` permitem trabalhar com listas sem modificar diretamente os dados originais.
- A organização dos arquivos influencia a manutenção e a evolução do projeto.

### 7. Resultado do dia

Foi realizado um primeiro mapeamento técnico do Na Nota, identificando sua stack, os principais arquivos, a localização dos dados e as limitações da implementação inicial.

A partir dessa análise, ficou estabelecida uma diretriz para as próximas etapas: compreender a implementação proposta pela IA antes de solicitar novas funcionalidades.

---

## Dia 3 — 05/11/2026
### Cadastro de clientes e consulta de detalhes

### 1. Objetivo

Evoluir o protótipo inicial, tornando mais funcional o gerenciamento de clientes.

O trabalho foi direcionado para duas funcionalidades:

- Cadastro de novos clientes.
- Consulta dos detalhes de clientes já cadastrados.

A implementação deveria preservar o layout existente e manter a simplicidade da aplicação, sem introduzir regras financeiras ainda não previstas.

### 2. Decisões e requisitos definidos

Antes da implementação, foram estabelecidas as seguintes regras:

**Cadastro de clientes**

- Nome obrigatório.
- Telefone opcional.
- Novos clientes começam com saldo devedor igual a zero.
- Novos clientes começam com limite de crédito igual a zero.
- O cadastro deve validar os campos antes de confirmar a operação.
- Cancelar ou fechar o formulário não deve cadastrar o cliente.

**Consulta de detalhes**

A partir do botão de três pontos na tabela de clientes, deveria ser possível consultar:

- Nome.
- Telefone.
- Saldo devedor.
- Limite de crédito.
- Crédito disponível.

O crédito disponível seria apresentado a partir da diferença entre o limite e o saldo devedor.

### 3. Implementação

O Bolt foi orientado a implementar as funcionalidades respeitando a estrutura existente.

Foram considerados os seguintes aspectos:

- Utilização do identificador do cliente (`client.id`) para localizar e relacionar os registros.
- Inclusão do novo cliente na lista existente.
- Atualização da interface após o cadastro.
- Validação dos campos obrigatórios.
- Preservação do layout e das interações já existentes.

A implementação permaneceu baseada no estado do React, sem introduzir banco de dados ou `localStorage`.

### 4. Limites do escopo

Algumas funcionalidades foram deliberadamente deixadas de fora:

- Edição dos dados cadastrais.
- Alteração manual do saldo devedor.
- Regras automáticas de atualização de status.
- Cálculos financeiros mais complexos.
- Persistência permanente dos dados.

A edição das informações do cliente foi reservada para uma etapa posterior, evitando ampliar excessivamente o escopo da implementação.

### 5. Validação e acompanhamento da IA

O processo de desenvolvimento priorizou a análise das alterações solicitadas ao Bolt, observando:

- Quais arquivos foram modificados.
- Como o identificador do cliente era utilizado.
- Como o novo cadastro era incorporado à lista.
- Como a interface era atualizada.
- Quais validações impediam cadastros incompletos.
- Quais limitações permaneciam na aplicação.

A intenção foi compreender não apenas o resultado visual, mas também a lógica utilizada para implementar as funcionalidades.

### 6. Aprendizados

O terceiro dia permitiu aprofundar conceitos importantes:

- Identificação de registros por meio de IDs.
- Diferença entre nome de uma pessoa e identificador de um registro.
- Utilização do estado do React para manter e atualizar listas.
- Validação de formulários.
- Separação entre consulta e edição de informações.
- Importância de definir regras de negócio antes de solicitar uma implementação à IA.

Também foi reforçada a necessidade de delimitar o escopo de cada funcionalidade para evitar que a IA implemente comportamentos não solicitados.

### 7. Resultado do dia

O Na Nota avançou de um protótipo predominantemente visual para uma aplicação com funcionalidades de cadastro e consulta de clientes.

A estrutura ainda não possuía persistência permanente, mas já permitia trabalhar com registros de clientes e visualizar suas informações de maneira mais organizada.

---

## Considerações sobre os três primeiros dias

Os três primeiros dias estabeleceram a base do desenvolvimento do Na Nota.

| Dia | Etapa | Principal resultado |
|---|---|---|
| 1 | Criação do protótipo | Primeira interface gerada com IA |
| 2 | Engenharia reversa | Compreensão da stack, dos arquivos e dos dados |
| 3 | Cadastro e consulta | Primeiras funcionalidades de gerenciamento de clientes |

### Evolução do processo de desenvolvimento

O desenvolvimento começou com a utilização da IA para gerar uma primeira versão da aplicação. Em seguida, o foco passou para a compreensão do código produzido e, posteriormente, para a implementação de funcionalidades com requisitos e regras definidos.

Essa evolução representa uma mudança importante na forma de utilizar ferramentas de IA: em vez de apenas solicitar a criação de uma aplicação, passou-se a conduzir o desenvolvimento por meio de requisitos, análise técnica, decisões de escopo e validação das implementações.

**Princípio adotado no projeto:** a IA atua como ferramenta de apoio ao desenvolvimento, enquanto a definição dos requisitos, a avaliação das decisões e a validação do resultado fazem parte do processo de aprendizagem e responsabilidade do desenvolvedor.

## Dia 4 — 07/11/2026

### 1. Objetivo
Implementar a funcionalidade de visualização dos detalhes de cada cliente e permitir a edição de suas informações cadastrais e do limite de crédito.

A funcionalidade deveria permitir consultar:

Nome;
Telefone;
Saldo devedor;
Limite de crédito;
Crédito disponível.

Também deveria permitir editar nome, telefone e limite de crédito, preservando o saldo devedor.

### 2. Problemas identificados
Os IDs dos clientes iniciais eram gerados com base nos nomes, o que poderia ocasionar duplicidade em situações de homônimos.
O sistema não permitia consultar informações financeiras individuais dos clientes, como saldo devedor, limite de crédito e crédito disponível.
Não existia funcionalidade para editar as informações dos clientes após o cadastro.

### 3. Utilização da IA
Ferramenta utilizada: Bolt.

Prompt ou instrução principal: Solicitei a análise da estrutura existente e a implementação de uma funcionalidade de detalhes e edição dos clientes, com validações e preservação das regras de negócio já estabelecidas.

O que a IA sugeriu ou implementou?
O Bolt analisou a estrutura do projeto e apresentou um plano de implementação antes de modificar os arquivos. Após minha aprovação e os esclarecimentos sobre as regras de negócio, implementou:

Visualização dos detalhes do cliente;
Edição de nome, telefone e limite de crédito;
Validação de campos obrigatórios e valores negativos;
Cálculo automático do crédito disponível;
Atualização dos dados somente do cliente selecionado;
Descarte das alterações não salvas ao cancelar ou fechar a janela.

A ferramenta também reorganizou parte do código, criando arquivos para compartilhar o tipo de cliente, a formatação monetária e os estilos dos campos de formulário.

### 4. Minha análise e decisões
Durante o planejamento e a implementação, defini algumas regras:

Padronizar os IDs dos clientes iniciais de c0001 a c0005;
Utilizar c-${crypto.randomUUID()} para identificar novos clientes;
Manter o saldo devedor sem possibilidade de edição direta;
Permitir que o limite de crédito seja zero ou um valor positivo, inteiro ou decimal;
Aceitar vírgula ou ponto como separador decimal;
Não permitir nome vazio, limite vazio ou valores negativos;
Calcular o crédito disponível pela diferença entre limite de crédito e saldo devedor, sem impedir que o resultado seja negativo;
Descartar alterações não salvas ao cancelar ou fechar a janela;
Não implementar banco de dados, armazenamento local ou integrações externas nesta etapa.

Também estabeleci que o Bolt deveria primeiro apresentar seu plano de implementação, explicando as alterações necessárias, e aguardar minha aprovação antes de modificar os arquivos. 

### 5. Resultado e testes
A implementação foi concluída e todos os testes funcionais executados apresentaram os resultados esperados.

Visualização dos detalhes:

Abertura dos detalhes do cliente correto;
Exibição das informações cadastrais e financeiras;
Cálculo correto do crédito disponível;
Exibição do crédito disponível negativo em vermelho quando o saldo devedor supera o limite.

Edição das informações:

Alteração de nome e telefone;
Aceitação de limites de R$ 500, R$ 500,50, R$ 500.50 e R$ 0;
Rejeição de valores negativos;
Rejeição de nome e limite vazios;
Atualização restrita ao cliente selecionado.

Controle das alterações:

Os botões X, Cancelar e Cancelar alterações descartaram as modificações não salvas;
Os demais clientes permaneceram inalterados;
Ao atualizar a página, as alterações realizadas foram descartadas, conforme esperado, pois os dados ainda estão armazenados somente no estado da aplicação.

Resultado: funcionalidade implementada e validada nos cenários testados.

### 6. Aprendizados técnicos
Durante esta etapa, aprofundei os seguintes conceitos:

Identificação única de registros: compreendi por que utilizar o nome do cliente como identificador é inadequado e a importância de utilizar IDs únicos, independentes dos dados cadastrais.
Estado no React (useState): compreendi melhor como o estado mantém os dados utilizados pela interface e como sua atualização provoca uma nova renderização.
Atualização imutável de estado: compreendi a diferença entre modificar diretamente um array e criar uma nova estrutura com os dados atualizados. A implementação utilizou map() para localizar o cliente pelo ID e atualizar somente seu registro.
Dados temporários em formulários: entendi a importância de manter os valores editados em um estado separado, permitindo cancelar a operação sem modificar os dados originais.
Validação de formulários: observei a aplicação de regras para campos obrigatórios, valores numéricos e limites de crédito não negativos.
Cálculos derivados: compreendi que o crédito disponível não precisa ser armazenado como um atributo independente, pois pode ser calculado a partir do limite de crédito e do saldo devedor
Organização do código: tive contato com a separação de responsabilidades em arquivos distintos, como componentes, tipos e funções auxiliares.

Também reforcei a diferença entre o estado da aplicação e a persistência de dados: atualizar a interface não significa salvar informações permanentemente. Para isso, será necessário implementar uma solução de armazenamento.

### 7. Próximos passos
Para a próxima sessão:

Planejar a funcionalidade de registro de compras e pagamentos;
Definir as regras para aumentar e reduzir o saldo devedor;
Estabelecer como o sistema deverá registrar e apresentar o histórico de movimentações;
Avaliar como essas operações afetarão os indicadores e as informações exibidas nos detalhes do cliente.

A implementação deverá continuar utilizando dados em memória nesta primeira etapa, sem antecipar a integração com banco de dados.

### 8. Evidências

Arquivos modificados:
src/App.tsx
src/components/ClientDetailsModal.tsx
src/lib/clients.ts
src/lib/formStyles.ts


## Dia 5 — 10/11/2026

### 1. Objetivo

Implementar a modelagem financeira do sistema, permitindo calcular o saldo devedor a partir do saldo inicial e das movimentações, além de registrar compras, pagamentos e consultar o histórico financeiro individual dos clientes.

### 2. Situação inicial

Antes desta etapa, o saldo devedor era armazenado diretamente no objeto do cliente.

Não existia registro de compras ou pagamentos, e nenhuma funcionalidade permitia alterar o saldo durante o uso da aplicação.

Foi necessário modificar a modelagem para que o saldo atual passasse a ser calculado a partir do saldo inicial e do histórico de movimentações.

### 3. Modelagem financeira

O campo `balance` foi substituído por `openingBalanceCents`, representando o saldo inicial do cliente em centavos.

O campo `creditLimit` foi substituído por `creditLimitCents`, também armazenado em centavos.

Foi criado um modelo independente de movimentações financeiras, contendo:

- `id`: identificador único.
- `clientId`: identificação do cliente relacionado.
- `type`: tipo da movimentação (`purchase` ou `payment`).
- `amountCents`: valor em centavos.
- `description`: descrição opcional.
- `date`: data e hora do registro.

O saldo atual passou a ser calculado pela fórmula:

`SaldoAtual = SaldoInicial + Compras - Pagamentos`

Os cinco saldos de demonstração foram preservados, sem criação de movimentações fictícias.

### 4. Funcionalidades implementadas

**Registro de compras**
- Registro de compras vinculadas ao cliente.
- Identificação individual de cada movimentação.
- Atualização automática do saldo devedor.
- Descrição opcional, limitada a 120 caracteres.
- Confirmação adicional quando a compra ultrapassa o crédito disponível.

**Registro de pagamentos**
- Registro de pagamentos parciais e integrais.
- Atualização automática do saldo devedor.
- Bloqueio de pagamentos superiores ao saldo atual.
- Bloqueio de pagamentos com saldo zerado ou negativo.

**Histórico financeiro**
- Consulta individual das movimentações.
- Identificação de compras e pagamentos.
- Exibição de valores e datas.
- Ordenação da movimentação mais recente para a mais antiga.

### 5. Decisões de negócio

- Compras acima do limite de crédito são permitidas mediante confirmação do vendedor.
- O sistema informa o excedente e o novo saldo devedor antes de registrar a operação.
- Cancelar a confirmação não cria movimentação.
- O limite de crédito não funciona como bloqueio automático de vendas.
- O status do cliente permanece sem atualização automática.
- Não foram implementados juros, vencimentos ou fechamento de períodos.
- Os dados continuam armazenados somente na memória da aplicação.

### 6. Arquivos criados e modificados

**Criados:**
- `src/lib/money.ts`
- `src/lib/movements.ts`
- `src/components/MovementFormModal.tsx`
- `src/components/ClientHistoryModal.tsx`

**Modificados:**
- `src/lib/clients.ts`
- `src/App.tsx`
- `src/components/ClientDetailsModal.tsx`

### 7. Testes e validação

- Build aprovado.
- Lint sem problemas.
- Testes automatizados temporários das funções de conversão e cálculo.
- Validação manual da interface no navegador.
- Compra dentro do limite.
- Compra acima do limite.
- Cancelamento da confirmação.
- Confirmação de compra acima do limite.
- Pagamento parcial.
- Quitação integral.
- Rejeição de pagamentos inválidos.
- Consulta e ordenação do histórico.
- Verificação do vínculo entre movimentações e clientes.
- Verificação de consistência entre tabela e detalhes.

Os testes manuais foram concluídos e validados.

### 8. Aprendizados

- Diferença entre saldo inicial e saldo atual.
- Modelagem de movimentações financeiras.
- Relacionamento entre entidades por identificadores únicos.
- Utilização de centavos para representar valores monetários.
- Cálculo de valores derivados.
- Atualização imutável de estados no React.
- Validação de operações financeiras.
- Separação de responsabilidades entre componentes e módulos.
- Utilização de IA para analisar, planejar, implementar e testar funcionalidades.

### 9. Próximos desafios

- Revisar a arquitetura e a organização do código.
- Implementar persistência dos dados.
- Avaliar a necessidade de um banco de dados.
- Melhorar a experiência de uso.
- Documentar a arquitetura e as regras de negócio.
- Consolidar o repositório e preparar uma demonstração do projeto.

### 10. Conclusão

O Na Nota evoluiu de uma interface demonstrativa para um protótipo funcional de controle de fiado.

A aplicação já permite cadastrar clientes, administrar limites de crédito, registrar compras e pagamentos e consultar o histórico financeiro individual.

A principal evolução técnica foi deixar de armazenar o saldo atual diretamente no cliente e passar a calculá-lo a partir do saldo inicial e das movimentações.

A implementação foi realizada com apoio de ferramentas de IA, mas as decisões de modelagem, regras de negócio, validações e testes foram analisadas e acompanhadas durante o desenvolvimento.