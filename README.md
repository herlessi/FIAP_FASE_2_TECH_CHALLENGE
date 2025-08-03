# FIAP_FASE_2_TECH_CHALLENGE

## Sobre o Projeto

Este repositório contém o Trabalho de Conclusão da Fase 2 do curso de Pós-Graduação de Arquitetura de Software da FIAP - 2025. 
O objetivo do projeto é aplicar os conhecimentos adquiridos durante o curso em um desafio prático, envolvendo análise, desenvolvimento e documentação de uma solução tecnológica.

## Estrutura

- Swagger: Documentação do projeto
- Código fonte em Arquitetura Limpa
- Banco de dados Postgres
- Foi criado um script de iniciação do banco de dados que roda automaticamente 10 segundo apos o deploy do backend.
- Docker para criação da imagem
- Kubernetes orquestrando os container dos serviços de Backend, Banco de Dados e Swagger.
- A aplicação demora cerca de 1 minuto para ficar completamente online devido ao banco de dados e up dos PODs
- Todos os componentes do projetos são iniciados usando Kubernetes e levarão cerca de 1 minuto para todos os itens estarem devidamente online
- Estrutura do Kubernetes para orquestração dos containers:
    - Arquivos de Deployments para construição dos Pods
    - Arquivos de Services para os Pods
    - Arquivos de ConfigMaps para gestão das variaveis de ambientes não sensiveis.
    - Arquivos de Secrets para gestão das variaveis sensiveis.
    - Arquivo de Volumes PV e PVC
    - Arquivo para criação do servico de Metrics
    - Arquivo HPA para Scaling Up e Scaling Down
- Mais instruções na seção "Como Executar"

## Tecnologias Utilizadas

- Typescript
- Node.js
- Express
- Postgres
- Knex
- Docker
- Swagger
- Kubernetes
- Arquitetura Limpa
- WebHook

## Videos
Vídeo de Apresentação do youtube
https://youtu.be/kWt2huRdhoY

## Desenho da Arquitetura para a Fase 2
### Desenho da Arquitetura - Fase 2
https://miro.com/app/board/uXjVJXzf-kI=/?share_link_id=566178651588

## Diagramas do Negócio Atualizado para a Fase 2
### Event Storming
https://miro.com/app/board/uXjVJXzJbJo=/?share_link_id=338168021210

### Storytelling
https://miro.com/app/board/uXjVJXzJbIc=/?share_link_id=842159243119




## Como Executar a aplicação:
1. Inicie o Docker Desktop Instalado na sua maquina e o permita a execução do kubernetes 
2. Inicie os serviços utilizando o kubectl
- kubectl apply -f kubernetes/hpa/
- kubectl apply -f kubernetes/database/
- kubectl apply -f kubernetes/backend/
- kubectl apply -f kubernetes/swagger/
2. Apos alguns segundos a aplicação já está disponivel nos endereços a seguir:.
- Swagger: http://localhost:31300/
- Backend: http://localhost:31200/
- Banco: localhost:31100

## Como executar o teste do HPA para autoscaling
1. Foi disponibilizado um arquito na raiz do projeto chmado testehpa.js para ser executado utilizando o k6
2. Com o K6 instalado basta executar o comando k6 run testehpa.js

## Serviços:
- Swagger: http://localhost:31300/
- Backend: http://localhost:31200/
- Banco: localhost:31100
fiap_loja (será criado automaticamente pela api 10 segundos apos a inicialização)


## Autores
- Nome: Herlessi Nogueira
- Email: herlessi@gmail.com
- Discord: herlessi
- Fone: 85 9 97822541

## Licença

Este projeto é apenas para fins acadêmicos.



só para usar como referencia para os designs
https://elogroup.com/wp-content/uploads/2023/06/kubernetes-case2-980x1024.png
https://www.alachisoft.com/resources/videos/ncache-azure-kubernetes-service/images/using-ncache-in-azure-kubernetes-service-aks.png
https://creately.com/pt/lp/ferramenta-de-diagrama-de-arquitetura-kubernetes/
https://ebasso.net/wp/wp-content/uploads/2020/06/Untitled-Diagram-3.png
https://svg.template.creately.com/i1XRWu0exvB