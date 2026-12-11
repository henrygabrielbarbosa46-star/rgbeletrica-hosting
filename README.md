# RGB Instalações e Manutenções Elétricas

Website institucional da **RGB Instalações e Manutenções Elétricas**, desenvolvido como **Trabalho de Conclusão de Curso (TCC)** do **Programa Transforme-se** (iniciativa da Serasa Experian em parceria com o SENAC e a Gerando Falcões), sob orientação do **Prof. Matheus Vaz**.

O site apresenta os serviços elétricos residenciais e comerciais da empresa, sua história e um canal direto para solicitação de orçamentos. Além do front-end, o projeto inclui toda a **hospedagem na AWS**, com domínio próprio, HTTPS, entrega por CDN, **deploy automático** e um **formulário de orçamento serverless**.

**Site no ar:** [rgbelétrica.com.br](https://xn--rgbeltrica-f7a.com.br)

**Status do projeto:** concluído (dezembro de 2026).

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Mapa de navegação](#mapa-de-navegação)
- [Tecnologias](#tecnologias)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Como rodar localmente](#como-rodar-localmente)
- [Arquitetura na AWS](#arquitetura-na-aws)
- [Automação comercial e pós-venda](#automação-comercial-e-pós-venda)
- [Segurança](#segurança)
- [Custos](#custos)
- [Otimização do site](#otimização-do-site)
- [Testes realizados](#testes-realizados)
- [Desafios enfrentados](#desafios-enfrentados)
- [Próximos passos](#próximos-passos)
- [Equipe](#equipe)

---

## Sobre o projeto

O objetivo é oferecer uma presença digital moderna, clara e confiável para a empresa e, ao mesmo tempo, aplicar na prática conceitos de computação em nuvem: hospedagem estática segura, automação de deploy sem credenciais fixas, arquitetura serverless, controle de custos e documentação.

### Páginas do site

| Página | Conteúdo |
|---|---|
| **Home** | Apresentação da empresa, destaque de valor, chamada para orçamento e resumo das seções do site. |
| **Quem Somos** | História, visão (tecnologia, manutenção preventiva e capacitação) e valores (eficiência, qualidade, precisão e confiança). |
| **Nossos Serviços** | Cartões com o detalhamento dos 8 serviços oferecidos (listados abaixo). |
| **Solicitar Orçamento** | Formulário de orçamento, canais diretos (e-mail, WhatsApp e horário de atendimento) e mapa da área de atendimento. |

### Serviços oferecidos

1. Instalações e manutenções elétricas
2. Instalações de iluminação
3. Automação residencial
4. Instalação de sistemas e monitoramento
5. Aterramento elétrico
6. Montagem e manutenção de quadros elétricos
7. Instalação de caixa Allbox
8. Instalações de fechaduras eletrônicas

## Mapa de navegação

```mermaid
flowchart TD
    Home[Home] --> QuemSomos[Quem Somos]
    Home --> Servicos[Nossos Serviços]
    Home --> Orcamento[Solicitar Orçamento]

    Servicos --> S[8 serviços, um cartão para cada]
```

O menu de navegação e o rodapé estão presentes em todas as páginas.

## Tecnologias

**Front-end**
- [HTML5](https://developer.mozilla.org/pt-BR/docs/Web/HTML): estrutura semântica das páginas
- [CSS3](https://developer.mozilla.org/pt-BR/docs/Web/CSS): estilo, layout responsivo e identidade visual
- [JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript): interatividade, navegação e envio do formulário

**Nuvem (AWS)**
- Amazon S3, Amazon CloudFront, AWS Certificate Manager e Amazon Route 53 (hospedagem)
- Amazon API Gateway (HTTP API), AWS Lambda (Python 3.12) e Amazon SES (formulário)
- IAM com OIDC, CloudWatch, SNS e AWS Budgets (acesso, observabilidade e custos)

**Automação comercial (fora da AWS)**
- Activepieces (fluxos de automação), Google Sheets (CRM), Gmail, Tally (pesquisa de satisfação) e links `wa.me` do WhatsApp

**Ferramentas**
- [Git](https://git-scm.com/) e [GitHub](https://github.com/): versionamento, pull requests e colaboração
- GitHub Actions: deploy contínuo
- Registro.br: registro do domínio

## Estrutura do repositório

```text
.
├── index.html            # Página inicial
├── HTML/                 # Demais páginas (Quem Somos, Serviços e Orçamento)
├── CSS/                  # Estilos
├── JS/                   # Scripts (navegação, vídeo, serviços, formulário...)
├── Imagens/              # Imagens (otimizadas)
├── Videos/               # Vídeo de fundo (comprimido)
└── .github/
    ├── workflows/        # Pipeline de deploy (GitHub Actions)
    └── docs/             # Diagrama da arquitetura (imagem e arquivo editável)
```

## Como rodar localmente

Por ser um site estático, não há banco de dados nem servidor local complexo. Requisitos:

- Navegador atualizado (Chrome, Firefox, Edge ou Safari)
- [Git](https://git-scm.com/) 2.x
- Opcional: [Visual Studio Code](https://code.visualstudio.com/) com a extensão **Live Server**

1. Clone o repositório:

   ```bash
   git clone https://github.com/henrygabrielbarbosa46-star/rgbeletrica-hosting.git
   cd rgbeletrica-hosting
   ```

2. Abra o `index.html` no navegador, ou, no VS Code, clique com o botão direito no arquivo e escolha **Open with Live Server**.

> **Atenção:** o formulário de orçamento **não envia no ambiente local**. A API aceita apenas requisições vindas do domínio oficial (política de CORS), então o envio só funciona no site publicado. Localmente é possível testar a validação, o bloqueio de duplo clique e as mensagens de erro.

---

## Arquitetura na AWS

![Arquitetura na AWS](.github/docs/arquitetura-aws.drawio.png)

O diagrama editável está em [`.github/docs/arquitetura-aws.drawio`](.github/docs/arquitetura-aws.drawio) e pode ser aberto em [app.diagrams.net](https://app.diagrams.net).

### Hospedagem do site

| Componente | Papel |
|---|---|
| **Registro.br** | Registro do domínio, com os name servers apontando para o Route 53. |
| **Amazon Route 53** | DNS. Registros Alias para o domínio raiz e o `www`, apontando para o CloudFront. |
| **AWS Certificate Manager** | Certificado público gratuito (HTTPS), emitido em **us-east-1**, região exigida pelo CloudFront. |
| **Amazon CloudFront** | CDN com plano Free. Entrega o site com HTTPS e redireciona HTTP para HTTPS. |
| **Amazon S3** | Bucket **privado** (Block Public Access ligado), acessado apenas pelo CloudFront via **OAC**. Versionamento e criptografia ativos. |

O domínio `rgbelétrica.com.br` é convertido para Punycode (`xn--rgbeltrica-f7a.com.br`) no DNS, no certificado e na política de CORS. Os dois endereços abrem o mesmo site.

### Deploy automático (CI/CD)

A cada push na branch `main`, o **GitHub Actions** sincroniza os arquivos com o bucket e invalida o cache do CloudFront, em cerca de 20 segundos.

- **Sem chaves de acesso no GitHub:** a autenticação usa **OIDC**. O GitHub emite um token a cada execução, e a AWS o troca por credenciais temporárias.
- A role só pode ser assumida pelo **repositório e pela branch `main`**, identificados por IDs numéricos imutáveis (proteção contra *repo jacking*).
- Permissões mínimas: ler e gravar apenas no bucket do site e criar invalidação apenas na distribuição do site.
- Arquivos de controle (`.git`, `.github`, `.vscode`) e de documentação (`.md`) **não são publicados**.
- Fluxo de trabalho: alterar em uma branch, abrir pull request e fazer o merge na `main`.

### Formulário de orçamento (serverless)

1. O JavaScript envia os dados em JSON para uma **HTTP API** do API Gateway (rota `POST /orcamento`).
2. A **Lambda** valida e trata os dados e chama o **SES**.
3. O **SES** envia o e-mail de orçamento ao administrador, a partir de um remetente do domínio da empresa, com o e-mail do visitante em *Reply-To*.

O site mostra o estado do envio (enviando, sucesso ou erro), bloqueia cliques duplicados, tem tempo limite de 12 segundos e mantém o botão bloqueado por 10 segundos depois de um envio bem-sucedido. Um aviso de finalidade (LGPD) informa que os dados são usados para responder ao orçamento, por e-mail ou WhatsApp, e para enviar uma pesquisa de satisfação depois da conclusão do serviço.

**Entrega de e-mail (autenticação do domínio):** o SES usa uma **identidade de domínio** verificada, com:

- **DKIM** (Easy DKIM de 2048 bits), com 3 registros CNAME no Route 53;
- **SPF** por meio de um domínio **MAIL FROM personalizado** (registros MX e TXT em um subdomínio);
- **DMARC** em modo de monitoramento (`p=none`).

O resultado foi validado com um envio real pelo site publicado: o e-mail chegou na **caixa de entrada principal**, autenticado pelo domínio, sem cair em spam.

**SES em modo sandbox (decisão intencional):** o formulário envia apenas para o endereço verificado do administrador. Manter o sandbox preserva o custo zero e protege a reputação da conta contra envios indevidos ou rejeições causadas por robôs.

---

## Automação comercial e pós-venda

Além da hospedagem, uma camada de automação **fora da AWS** organiza os contatos recebidos pelo formulário e a pesquisa de satisfação, sem servidor dedicado.

```mermaid
flowchart TD
    F[Formulário do site] --> L[Lambda e SES]
    L --> G[Gmail da empresa]
    G --> A1[Activepieces: Fluxo 1<br/>captura e registro]
    A1 --> S[(Google Sheets<br/>CRM de orçamentos)]
    S --> W[Link wa.me<br/>WhatsApp em 1 clique]
    S -->|Status = Fechado| A2[Activepieces: Fluxo 2<br/>pesquisa de satisfação]
    A2 --> M[E-mail com a pesquisa no Tally]
    A2 -->|Pós-venda = Sim| S
```

### Fluxo 1: captura e registro de orçamentos
1. **Gatilho:** chegada de um novo e-mail de orçamento na caixa de entrada comercial (Gmail).
2. **Tratamento:** um passo de código extrai nome, e-mail, telefone (somente dígitos) e mensagem, e converte a data de recebimento para o fuso horário local.
3. **Registro:** uma nova linha é gravada na planilha do CRM, com status inicial **Novo** e pós-venda **Não**.

![Fluxo 1 no Activepieces: Gmail (novo e-mail), código e Google Sheets (adicionar linha)](.github/docs/fluxo-1-captura-orcamentos.png)

### Fluxo 2: pesquisa de satisfação pós-venda
1. **Gatilho:** linha nova ou atualizada na planilha.
2. **Filtro:** só segue se o **Status** for exatamente `Fechado` **e** o **Pós-venda enviado** for `Não`.
3. **Disparo:** e-mail ao cliente, com agradecimento personalizado e o link do formulário de avaliação (Tally).
4. **Trava de idempotência:** atualiza a linha para **Pós-venda enviado = Sim**, para que a pesquisa nunca seja enviada duas vezes.

![Fluxo 2 no Activepieces: Google Sheets (linha nova ou atualizada), roteador, Gmail (enviar e-mail) e Google Sheets (atualizar linha)](.github/docs/fluxo-2-pos-venda.png)

### Planilha do CRM
| Coluna | Conteúdo | Origem |
|---|---|---|
| A a E | Data e hora, nome, e-mail, telefone e mensagem | Automático (Fluxo 1) |
| F | Status (`Novo` ou `Fechado`) | Fluxo 1 e atualização manual |
| G | Link do WhatsApp, com saudação personalizada | Fórmula da planilha |
| H | Pós-venda enviado (`Sim` ou `Não`) | Fluxos 1 e 2 |

### Rotina diária
1. O cliente preenche o formulário e a linha aparece na planilha com status **Novo**.
2. A equipe clica em **Abrir WhatsApp** na coluna G para iniciar o atendimento com a mensagem pré-preenchida.
3. Depois de concluir o serviço, a equipe altera o status para **Fechado**, e o Fluxo 2 envia a pesquisa e marca a coluna H.

A única ação manual da rotina é atualizar o status comercial depois do serviço.

---

## Segurança

| Camada | Medida |
|---|---|
| Conta | Usuário IAM de trabalho com **menor privilégio por serviço**, MFA ativo e sem chave de acesso. |
| Site | S3 privado com OAC, HTTPS (TLS 1.2 ou superior) e redirecionamento de HTTP para HTTPS. WAF básico incluso no plano Free do CloudFront. |
| Deploy | OIDC sem credenciais fixas, role restrita ao repositório e à branch `main`, permissões limitadas ao bucket e à distribuição do site. |
| API | CORS restrito às origens do domínio oficial (em Punycode), **throttling** (2 requisições por segundo, burst de 5) e uma única rota `POST`. |
| Lambda | Validação no servidor de tamanho, tipo e formato de todos os campos; limite de 5 KB no corpo; e-mail em texto simples com assunto fixo e proteção contra injeção de cabeçalhos; respostas de erro genéricas. |
| Anti-robôs | Campo isca (*honeypot*) com nome que os navegadores não preenchem sozinhos; se vier preenchido, a Lambda responde sucesso e **não envia** e-mail. |
| SES | Role da Lambda limitada a `ses:SendEmail`, apenas para as identidades verificadas (remetente do domínio e destinatário) e com a condição de endereço de origem (`ses:FromAddress`). |
| E-mail | Identidade de domínio com DKIM, SPF (MAIL FROM personalizado) e DMARC. |
| Dados pessoais | Aviso de finalidade (LGPD) no formulário, citando o atendimento e a pesquisa de satisfação; o conteúdo das mensagens **não é registrado** nos logs, que têm retenção de 14 dias; acesso ao CRM restrito ao administrador. |
| Acesso administrativo | Permissões de manutenção concedidas por um grupo temporário, que fica **sem usuários** na operação normal. |
| Observabilidade | Alarmes do CloudWatch para erros da Lambda e para **falhas de envio do SES**, com aviso por e-mail (SNS). |
| Custos | AWS Budgets (mensal da conta e diário do CloudFront) com alerta por e-mail. |

## Custos

Estimativas feitas no **AWS Pricing Calculator** (região de São Paulo, sem descontar o free tier):

| Cenário | Premissa de tráfego | Total mensal | 12 meses |
|---|---|---|---|
| Baixo | 500 visitas por mês (1,5 GB) | US$ 1,11 | US$ 13,32 |
| Esperado | 5.000 visitas por mês (15 GB) | US$ 2,99 | US$ 35,88 |

- O maior custo fixo é a **hosted zone do Route 53** (cerca de US$ 0,90 por mês, com as consultas DNS estimadas).
- O CloudFront no modelo pay-as-you-go tem 1 TB de transferência e 10 milhões de requisições gratuitas por mês. Por isso o custo real tende a ficar perto do valor do Route 53.
- O **formulário** (API Gateway, Lambda, SES e CloudWatch) custa centavos por mês para centenas de envios. Os registros DNS de autenticação ficam na hosted zone existente, e a métrica e os alarmes do CloudWatch cabem no free tier.
- A **automação comercial** não adiciona custo de infraestrutura, desde que o consumo fique dentro dos limites do plano gratuito do Activepieces (conferir o consumo mensal no painel).
- O **domínio** (registro.br) é cobrado em reais e fica fora das estimativas. A renovação anual é acompanhada por um lembrete no calendário.

## Otimização do site

Antes de publicar, o site foi otimizado para reduzir o tráfego e o custo:

| Métrica | Antes | Depois |
|---|---|---|
| Tamanho a publicar | ~33,7 MB | 4,92 MB |
| Vídeo de fundo | 23,3 MB | 2,72 MB |
| Maior imagem | 3,09 MB | 1,18 MB |
| Links quebrados | 5 | 0 |
| Lighthouse, Performance (mobile) | 91 | 96 |

Também foram padronizados os nomes de arquivos (o S3 diferencia maiúsculas de minúsculas) e as imagens foram otimizadas.

## Testes realizados

**Lambda (console):** 9 cenários aprovados: envio válido, campo isca novo e antigo, telefone com quebra de linha, origem não permitida, requisição sem origem, campo faltando, `Content-Type` incorreto e método `GET`.

**API (por `curl`):**

| Teste | Resultado |
|---|---|
| Campo faltando | 400 |
| Corpo acima de 5 KB | 413 |
| `GET` na rota | 404 |
| Origem não permitida | 403 |
| Preflight (`OPTIONS`) | 204, com cabeçalhos de CORS |
| Rajada de requisições em paralelo | 200 e depois 429 (*throttling* ativo) |

**Site publicado:** envio ponta a ponta com e-mail recebido na caixa de entrada principal (sem cair em spam), bloqueio de duplo clique e validação dos campos.

**Falha controlada do envio (alarme):** o remetente da função foi trocado temporariamente por um endereço não verificado e uma requisição válida foi simulada. O SES recusou o envio (`AccessDenied`), a Lambda registrou o erro, o filtro de métrica contou a falha, o alarme entrou em **In alarm** e o aviso do SNS chegou por e-mail. Depois do teste, o remetente original foi restaurado e o alarme voltou para **OK**. Os alarmes usam o tratamento de dados ausentes como *não violando*, para evitar falsos positivos em períodos sem tráfego.

## Desafios enfrentados

| Problema | Causa | Solução |
|---|---|---|
| Criação do CloudFront bloqueada ("account must be verified") | Verificação de conta nova e autorização do cartão recusada | Correção do método de pagamento e da moeda, liberação de compras online no banco e um único chamado no suporte da AWS |
| Domínio com acento | O DNS só usa ASCII | Uso do Punycode no Route 53, no ACM e na política de CORS |
| Nome de bucket rejeitado | Letras maiúsculas não são permitidas | Nome em minúsculas |
| Erro "Please enter a valid subdomain" | Protocolo (`https://`) digitado no campo de domínios | Informar apenas o domínio e o `www` |
| Alarme de erros da Lambda não detectava falhas do SES | A função captura a exceção e responde 500 normalmente, então a métrica de erros não aumenta | Filtro de métrica nos logs (mensagem de falha do SES) com alarme e aviso por e-mail via SNS, com o disparo comprovado em teste de falha controlada |
| Envio recusado pelo SES com a política de menor privilégio original | No modo sandbox, o IAM precisa autorizar também a identidade do destinatário | Política com as duas identidades verificadas e a condição de endereço de origem |
| Layout do formulário quebrado | `div` com a classe de grid duplicada ao colar o HTML | Remoção da `div` duplicada |

## Próximos passos

Melhorias possíveis para futuras evoluções do projeto:

- **Evolução:** migrar a infraestrutura para **código** (Infraestrutura como Código).

---

## Equipe

| Integrante | Atuação |
|---|---|
| **Renan** | Desenvolvimento do site (HTML, CSS e JavaScript) |
| **Guilherme** | Desenvolvimento do site (HTML, CSS e JavaScript) |
| **Pedro André** | Desenvolvimento do site (HTML, CSS e JavaScript) |
| **Henry** | Arquitetura e implantação na AWS: hospedagem, domínio e DNS, certificado, CDN, deploy automático (CI/CD), formulário serverless, segurança e controle de custos |

**Orientação:** Prof. Matheus Vaz, SENAC / Programa Transforme-se (Serasa Experian). São Paulo, 2026.
