# 🛰️ OrbitAlert

### Plataforma Inteligente de Alertas de Risco com Dados Satelitais

> *"Dados espaciais podem salvar vidas quando são transformados em ação."*

O OrbitAlert é um protótipo de plataforma web que transforma imagens de satélite,
dados climáticos, registros históricos de risco e lógica de Inteligência Artificial
em **alertas de risco simples e acionáveis** para prefeituras, equipes da Defesa
Civil, gestores públicos e populações vulneráveis.

Desenvolvido para o desafio **FIAP Global Solution — Indústria Espacial**.

---

## 📚 Sumário
1. [Contexto do Desafio](#-contexto-do-desafio)
2. [Problema](#-problema)
3. [Solução](#-solução)
4. [Público-Alvo](#-público-alvo)
5. [Objetivos de Desenvolvimento Sustentável](#-objetivos-de-desenvolvimento-sustentável)
6. [Tecnologias Utilizadas](#-tecnologias-utilizadas)
7. [Como Executar o Projeto](#-como-executar-o-projeto)
8. [Exportar a Apresentação em PDF](#-exportar-a-apresentação-em-pdf)
9. [Fluxo do Protótipo](#-fluxo-do-protótipo)
10. [Estrutura do Projeto](#-estrutura-do-projeto)
11. [Dados Simulados](#-dados-simulados)
12. [Melhorias Futuras](#-melhorias-futuras)

---

## 🌍 Contexto do Desafio

O desafio trata de **conectar o ecossistema espacial a problemas reais na Terra**.
A solução utiliza tecnologia, infraestrutura orbital, dados, Inteligência Artificial
e tecnologias emergentes para gerar **impacto positivo, sustentabilidade, eficiência,
inclusão e qualidade de vida**.

Os satélites observam nosso planeta todos os dias — enchentes, incêndios, umidade do
solo e anomalias de calor. Mas esses dados são técnicos e distantes das pessoas que
precisam agir sobre eles. O OrbitAlert preenche essa lacuna.

---

## ❗ Problema

Muitas cidades reagem **tarde demais** a desastres climáticos e riscos ambientais.

- Dados de satélite e clima **já existem**, mas são técnicos, fragmentados e
  difíceis de interpretar.
- Essa informação está **distante da realidade de tomada de decisão** dos
  municípios de pequeno e médio porte.

**Problema principal:** a informação crítica chega **tarde demais**, em um
**formato complexo** e **sem recomendações de ação claras**.

---

## ✅ Solução

O OrbitAlert **centraliza dados satelitais e climáticos simulados** em um painel web
visual. Ele:

- Mostra os **níveis de risco por região** (Baixo, Moderado, Alto, Crítico)
- Gera **alertas**
- Recomenda **ações preventivas concretas** (lógica de IA)
- Fornece **relatórios simples** para a tomada de decisão
- Dispara alertas pelos canais **WhatsApp, SMS, E-mail e Painel Público**

A plataforma identifica e comunica o risco de **enchentes, queimadas, deslizamentos,
ondas de calor e emergências ambientais**.

---

## 👥 Público-Alvo

**Principal**
- Prefeituras de pequeno e médio porte
- Departamentos de Defesa Civil
- Gestores públicos
- Equipes de monitoramento ambiental

**Secundário**
- Comunidades rurais
- Escolas
- Produtores rurais
- ONGs
- Equipes de resposta a emergências

### Impacto Esperado
- Reduzir o tempo de resposta a desastres
- Apoiar a tomada de decisão preventiva
- Proteger comunidades vulneráveis
- Reduzir perdas ambientais e econômicas
- Melhorar a resiliência urbana
- Tornar os dados espaciais acessíveis aos tomadores de decisão locais

---

## 🎯 Objetivos de Desenvolvimento Sustentável

| ODS | Objetivo | Como o OrbitAlert contribui |
|-----|----------|-----------------------------|
| **9** | Indústria, Inovação e Infraestrutura | Aplica infraestrutura orbital + IA à gestão pública de risco |
| **11** | Cidades e Comunidades Sustentáveis | Ajuda as cidades a prevenir desastres e proteger moradores |
| **13** | Ação Contra a Mudança Global do Clima | Antecipa eventos climáticos e reduz seus impactos |

---

## 🧰 Tecnologias Utilizadas

- **HTML5** — estrutura semântica
- **CSS3** — variáveis (custom properties), layout responsivo com grid/flex, estilos de impressão
- **JavaScript (Vanilla)** — navegação entre páginas, interações simuladas, dados fictícios, renderização dinâmica
- **SVG inline** — ícones e o mapa simulado da cidade
- **Sem backend, sem frameworks, sem bibliotecas externas** — funciona totalmente offline

> A camada de API e o motor de IA são representados **conceitualmente**. Este é um
> protótipo com **dados simulados realistas** — nenhuma API real é integrada.

---

## ▶ Como Executar o Projeto

O protótipo funciona **totalmente offline**. Não é necessário instalação, build ou servidor.

1. Baixe / clone esta pasta.
2. Abra o arquivo **`index.html`** com um duplo clique (ou clique com o botão direito → *Abrir com* → seu navegador).
3. Na tela de login, as credenciais de demonstração já estão **preenchidas** — basta clicar em **Acessar Painel**.
   - E-mail: `gestor@cidade.gov`
   - Senha: `orbit2026`

Pronto — você está na central de controle do OrbitAlert. 🚀

> 💡 Dica: para a melhor experiência, use uma versão recente do Chrome, Edge ou Firefox.

---

## 📄 Exportar a Apresentação em PDF

A apresentação (pitch deck) está no arquivo **`presentation.html`** e está pronta para exportação.

1. Abra **`presentation.html`** no navegador.
2. Clique no botão **"⬇ Exportar como PDF"** (canto superior direito) ou pressione **`Ctrl + P`** (`Cmd + P` no Mac).
3. Na caixa de diálogo de impressão:
   - **Destino:** *Salvar como PDF*
   - **Layout:** *Paisagem*
   - **Margens:** *Nenhuma*
   - **Opções:** ative *Gráficos de plano de fundo*
4. Clique em **Salvar**. Você terá um PDF limpo, em paisagem, com 10 slides — um slide por página.

> Antes de exportar, ative *Gráficos de plano de fundo* na caixa de impressão.

---

## 🧭 Fluxo do Protótipo

1. **Login** — o gestor público faz login
2. **Painel** — visão geral do risco da cidade (KPIs, mapa simulado, lista de regiões)
3. **Selecionar uma região crítica** — pelo mapa ou pela lista
4. **Detalhes da Região** — indicadores climáticos, observação satelital, histórico de ocorrências, recomendação da IA
5. **Gerar Alerta** — mensagem pré-preenchida, canais (WhatsApp/SMS/E-mail/Painel), confirmação
6. **Relatórios** — resumo de risco, regiões afetadas, histórico de alertas, status da decisão, imprimir/exportar

---

## 🗂️ Estrutura do Projeto

```
OrbitAlert/
├── index.html         # Plataforma web (login, painel, região, alerta, relatórios, inovação)
├── styles.css         # Estilo da plataforma (identidade SaaS azul-marinho + azul elétrico / ciano)
├── script.js          # Navegação, interações simuladas e todos os dados fictícios
├── presentation.html  # Apresentação de 10 slides (exportar para PDF)
├── presentation.css   # Estilo da apresentação (paisagem, escura, pronta para impressão)
└── README.md          # Este arquivo
```

---

## 🧪 Dados Simulados

O protótipo vem com **5 regiões simuladas**, cada uma com nível de risco, tipo de
risco principal, chuva, temperatura, umidade, observação satelital, recomendação da
IA e uma mensagem de alerta pré-preenchida:

| Região | Nível de Risco | Risco Principal |
|--------|----------------|-----------------|
| Distrito Norte | 🔴 Crítico | Enchente |
| Vale Leste | 🟠 Alto | Deslizamento |
| Área Verde Florestal | 🟠 Alto | Queimada |
| Zona Urbana Central | 🟡 Moderado | Onda de Calor |
| Área Rural Sul | 🟢 Baixo | Estável |

Todos os dados estão definidos em `script.js` (a constante `REGIONS`) e podem ser
editados livremente.

### Exemplo de recomendação da IA
> "Recomenda-se monitoramento imediato. Acione as equipes locais da Defesa Civil,
> notifique moradores em áreas vulneráveis e prepare pontos temporários de apoio."

---

## 🚀 Melhorias Futuras

A versão real do OrbitAlert pode evoluir para um SaaS completo de inteligência climática:

- **Integração de dados ao vivo:** dados abertos de satélite da NASA e da ESA, APIs
  públicas de clima, conjuntos de dados geoespaciais e sistemas de monitoramento de desastres
- **Sensores IoT em campo:** pluviômetros, sondas de umidade do solo e sensores de nível de rios
- **Modelos preditivos de IA:** prever o risco com horas/dias de antecedência, em vez de descrever o presente
- **Modelo de negócio:** assinaturas SaaS para municípios, além de verticais para
  agricultura, seguros e logística
- **Alcance ao cidadão:** um aplicativo mobile e assinaturas de alerta diretas para cidadãos
- **Autenticação e perfis:** contas reais para gestores, operadores e equipes de campo

---

## 🏛️ Informações Acadêmicas

- **Projeto:** OrbitAlert — Plataforma Inteligente de Alertas de Risco com Dados Satelitais
- **Integrantes:** Jason Lopes Figueiredo (RM 559562) · João Victor Sabino Souto (RM 559949)
- **Curso:** Análise e Desenvolvimento de Sistemas
- **Desafio:** FIAP Global Solution — Indústria Espacial
- **Protótipo navegável:** https://offreflix.github.io/orbitalert/
- **Vídeo do pitch:** https://youtu.be/b7m0ycQ8rWk

---

<p align="center"><strong>OrbitAlert</strong> — transformando dados satelitais em decisões que salvam vidas. 🛰️</p>
