# IFFinance

O **IFFinance** é uma aplicação web front-end para acompanhamento e gerenciamento de carteira de ações, desenvolvida como **atividade prática em aula** para introduzir os fundamentos do **Desenvolvimento Web** (HTML5, CSS3 e JavaScript).

## Contexto Acadêmico

- **Disciplina:** Desenvolvimento Web 1
- **Professor:** Renan Cavichi
- **Curso:** Tecnologia em Análise e Desenvolvimento de Sistemas (ADS) — 2º semestre
- **Instituição:** Instituto Federal de São Paulo (IFSP) — Campus Caraguatatuba

## Funcionalidades

- **Cadastro de ativos (`Cadastrar`):** modal para adicionar novas ações com ticker, bolsa (`Nasdaq`, `NYSE`, `B3`), valor unitário e quantidade.
- **Edição de ativos (`Editar`):** ao passar o mouse sobre um card, é possível abrir o modal de edição com os dados preenchidos e atualizar os valores em tempo real.
- **Exclusão de ativos (`Excluir`):** remoção direta de qualquer card da carteira.
- **Resumo da carteira:** cálculo automático do total de ativos e do patrimônio acumulado.
- **Persistência local:** os ativos cadastrados são salvos automaticamente no `localStorage` do navegador.
- **Páginas institucionais:**
  - `Quem Somos`: apresentação do projeto e tabela de bolsas por país.
  - `Contato`: formulário interativo com campos de texto, senha, checkbox, mensagem, seleção de bolsa preferida e confirmação de envio.

## Estrutura do Projeto

```text
iffinance/
├── index.html          # Página principal com cards de ações e modais
├── quem-somos.html     # Informações do projeto e tabela de bolsas por país
├── contato.html        # Formulário de contato
├── css/
│   └── styles.css      # Estilização responsiva (paleta roxo escuro e lilás)
├── js/
│   └── main.js         # Manipulação do DOM, CRUD de cards e localStorage
└── img/
    └── logo.svg        # Logotipo vetorial
```

## Tecnologias Utilizadas

- **HTML5** — estrutura semântica, tabelas e formulários
- **CSS3** — Flexbox, Grid, estilização responsiva e modais
- **JavaScript (Vanilla JS)** — manipulação do DOM, eventos, cálculos e `localStorage`

## Como Executar

1. Clone o repositório:
   ```bash
   git clone https://github.com/kellysdb/iffinance.git
   ```
2. Abra a pasta no **VS Code** e inicie com a extensão **Live Server** (ou abra o arquivo `index.html` diretamente no navegador).
