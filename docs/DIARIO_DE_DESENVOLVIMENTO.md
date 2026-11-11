# Diário de Desenvolvimento — Na Nota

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