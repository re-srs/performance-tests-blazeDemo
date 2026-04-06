#  Performance Tests - BlazeDemo

## Sobre o projeto

Este projeto contém testes de performance desenvolvidos com k6 para avaliar o comportamento da aplicação BlazeDemo sob carga.

O objetivo foi simular um cenário de compra de passagem aérea, focando na etapa de busca de voos, e analisar a capacidade do sistema em lidar com alta demanda.

---

## Tecnologias utilizadas

* k6
* JavaScript

---

## Cenário testado

Simulação do fluxo de busca de passagens:

GET /reserve.php?fromPort=Paris&toPort=London

Este endpoint representa a etapa de seleção de voos dentro do fluxo de compra.

---

## Critério de aceitação

* 250 requisições por segundo
* Tempo de resposta (p90) menor que 2 segundos

---

## Como executar

1. Instalar o k6
2. Executar o comando:

k6 run performance-test.js

---

## Configuração do teste

* Taxa: 250 requisições por segundo
* Duração: 30 segundos
* Executor: constant-arrival-rate

---

## Resultado do teste de carga

* Vazão atingida: ~171 req/s
* Tempo de resposta (p90): 2.06s
* Taxa de erro: 0%

---

## Análise

O critério de aceitação **não foi atendido**, pois o tempo de resposta no percentil 90 ultrapassou o limite de 2 segundos.

Além disso, a aplicação não conseguiu sustentar a taxa de 250 requisições por segundo, indicando limitações de capacidade.

Foram observadas dropped iterations, evidenciando que o sistema não conseguiu processar todas as requisições planejadas sob alta carga.

---

## Conclusão

O sistema apresentou degradação de performance sob carga elevada.

Apesar de não apresentar falhas nas requisições, houve aumento significativo no tempo de resposta e limitação na sustentação da taxa desejada.

Melhorias de infraestrutura ou otimizações na aplicação podem ser necessárias para atender aos critérios estabelecidos.

---

## Observações

Para simplificação, foi utilizado o endpoint de busca de voos, representando parte do fluxo de compra de passagem aérea.

---

## Autor

Renata Lobato
