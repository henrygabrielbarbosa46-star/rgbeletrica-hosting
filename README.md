# RGB Instalações e Manutenções Elétricas

Website institucional da **RGB Instalações e Manutenções Elétricas**, desenvolvido como **Trabalho de Conclusão de Curso (TCC)** do **Programa Transforme-se** (iniciativa da Serasa Experian em parceria com o SENAC e a Gerando Falcões), sob orientação do **Prof. Matheus Vaz**.

O site apresenta os serviços elétricos residenciais e comerciais da empresa, sua história e um canal direto para solicitação de orçamentos. Além do front-end, o projeto inclui toda a **hospedagem na AWS**, com domínio próprio, HTTPS, entrega por CDN, **deploy automático** e um **formulário de orçamento serverless**.

**Site no ar:** [rgbelétrica.com.br](https://xn--rgbeltrica-f7a.com.br)

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Mapa de navegação](#mapa-de-navegação)
- [Tecnologias](#tecnologias)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Como rodar localmente](#como-rodar-localmente)
- [Arquitetura na AWS](#arquitetura-na-aws)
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
3. O **SES** envia o e-mail para a empresa, com o e-mail do visitante em *Reply-To*.

O site mostra o estado do envio (enviando, sucesso ou erro), bloqueia cliques duplicados, tem tempo limite de 12 segundos e mantém o botão bloqueado por 10 segundos depois de um envio bem-sucedido.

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
| SES | Role da Lambda limitada a `ses:SendEmail` para o remetente configurado. |
| Dados pessoais | Aviso de finalidade (LGPD) no formulário; o conteúdo das mensagens **não é registrado** nos logs, que têm retenção de 14 dias. |
| Custos | AWS Budgets (mensal da conta e diário do CloudFront) com alerta por e-mail. |

## Custos

Estimativas feitas no **AWS Pricing Calculator** (região de São Paulo, sem descontar o free tier):

| Cenário | Premissa de tráfego | Total mensal | 12 meses |
|---|---|---|---|
| Baixo | 500 visitas por mês (1,5 GB) | US$ 1,11 | US$ 13,32 |
| Esperado | 5.000 visitas por mês (15 GB) | US$ 2,99 | US$ 35,88 |

- O maior custo fixo é a **hosted zone do Route 53** (cerca de US$ 0,90 por mês, com as consultas DNS estimadas).
- O CloudFront no modelo pay-as-you-go tem 1 TB de transferência e 10 milhões de requisições gratuitas por mês. Por isso o custo real tende a ficar perto do valor do Route 53.
- O **formulário** (API Gateway, Lambda, SES e CloudWatch) custa centavos por mês para centenas de envios.
- O **domínio** (registro.br) é cobrado em reais e fica fora das estimativas.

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

**Site publicado:** envio ponta a ponta com e-mail recebido, bloqueio de duplo clique e validação dos campos.

## Desafios enfrentados

| Problema | Causa | Solução |
|---|---|---|
| Criação do CloudFront bloqueada ("account must be verified") | Verificação de conta nova e autorização do cartão recusada | Correção do método de pagamento e da moeda, liberação de compras online no banco e um único chamado no suporte da AWS |
| Domínio com acento | O DNS só usa ASCII | Uso do Punycode no Route 53, no ACM e na política de CORS |
| Nome de bucket rejeitado | Letras maiúsculas não são permitidas | Nome em minúsculas |
| Erro "Please enter a valid subdomain" | Protocolo (`https://`) digitado no campo de domínios | Informar apenas o domínio e o `www` |
| Alarme de erros da Lambda não detectava falhas do SES | A função captura a exceção e responde 500 normalmente | Análise do comportamento e adoção de verificação manual diária |
| Layout do formulário quebrado | `div` com a classe de grid duplicada ao colar o HTML | Remoção da `div` duplicada |

## Próximos passos

**E-mail**
- Trocar o remetente Gmail por uma **identidade de domínio** no SES, com DKIM e SPF, para melhorar a entrega e evitar que os e-mails caiam em spam.
- Solicitar a **saída do modo sandbox** do SES, para poder enviar também para endereços não verificados (por exemplo, uma resposta automática ao cliente).

**Monitoramento**
- Criar um alarme de **falha no envio do SES** (filtro de métrica nos logs da Lambda). Hoje a verificação é manual, feita todos os dias.
- Adicionar um monitor de **disponibilidade** do site, com aviso por e-mail.

**Operação**
- Acompanhar a **renovação anual do domínio** no Registro.br.
- Registrar a estimativa de custo do cenário de pico.

**Evolução**
- Ajustes visuais finais do formulário (estilo do aviso de privacidade).
- Migrar a infraestrutura para **código** (Infraestrutura como Código).

---

## Equipe

| Integrante | Atuação |
|---|---|
| **Renan** | Desenvolvimento do site (HTML, CSS e JavaScript) |
| **Guilherme** | Desenvolvimento do site (HTML, CSS e JavaScript) |
| **Pedro André** | Desenvolvimento do site (HTML, CSS e JavaScript) |
| **Henry** | Arquitetura e implantação na AWS: hospedagem, domínio e DNS, certificado, CDN, deploy automático (CI/CD), formulário serverless, segurança e controle de custos |

**Orientação:** Prof. Matheus Vaz, SENAC / Programa Transforme-se (Serasa Experian). São Paulo, 2026.