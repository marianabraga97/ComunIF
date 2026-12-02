# ComunIF · Campus Bragança Paulista

Portal web estudantil desenvolvido para centralizar comunicados, grupos de estudo, calendário acadêmico, organização de tarefas e configurações de perfil dos alunos do **Instituto Federal de São Paulo (IFSP) – Câmpus Bragança Paulista**. Projeto desenvolvido como atividade de curricularização de extensão, buscando aplicar os conhecimentos adquiridos no curso.

## Funcionalidades

- **Acesso ao Portal (`index.html`):** tela de login com campos de e-mail e senha, alternância de visualização de senha e gravação do e-mail de acesso no `localStorage` para integração com o perfil do usuário.
- **Início e Avisos (`inicio.html`):** visão geral do campus, mural de avisos com busca e filtro por categoria, envio de avaliação/sugestão e integração com a agenda.
- **Grupos de Estudo (`grupos.html`):** busca por nome, filtro por curso/área, entrada e saída em grupos ("Meus Grupos") com atualização de membros e fórum de discussão (criação de tópicos e respostas).
- **Calendário Acadêmico 2026 (`calendario.html`):** navegação por mês e filtro por categoria (feriados/recessos, férias, dias letivos, prazos acadêmicos e eventos), com base na Portaria nº 132/2026 – DRG-BRA/IFSP.
- **Minha Agenda (`agenda.html`):** cadastro de tarefas com título, matéria e prazo, contagem de itens por status, filtros e persistência no `localStorage`.
- **Meu Perfil (`conta.html`):** gerenciamento de foto de perfil (upload e pré-visualização com fallback para `img/user.png`), nome de exibição, curso, visualização do e-mail vinculado ao login, aviso de visibilidade no campus e painel expansível para alteração de senha.
- **Tema Claro/Escuro e Responsividade:** alternância de tema e adaptação do layout para diferentes resoluções de tela.

### Detalhes Técnicos por Camada

- **HTML5:** marcação semântica (`header`, `nav`, `main`, `section`, `article`, `footer`), atributos de acessibilidade (`aria-label`, `aria-expanded`, `aria-live`), `<label>` vinculados e formulários variados (`input`, `select`, `textarea`, `type="file"`, `type="date"`, `type="search"`).
- **CSS3:** folha global (`css/global.css`) combinada com estilos específicos de cada tela, variáveis/paleta da identidade visual, **Flexbox** e **CSS Grid**, `border-radius`, `object-fit: cover`, estados visuais, regras de modo escuro (`body.modo-escuro`) e `@media` queries para responsividade.
- **JavaScript (Vanilla JS):** manipulação do DOM, escuta de eventos (`submit`, `change`, `click`, `input`), filtros e buscas dinâmicas, validação de formulários e arquivos, renderização de ícones com **Lucide Icons** (`lucide.createIcons()`) e persistência de dados em JSON no `localStorage`.

## Tecnologias Utilizadas

* **HTML5**

* **CSS3** (variáveis de tema, Flexbox, Grid e estilos responsivos)

* **JavaScript (Vanilla JS)** (manipulação do DOM, validações e interatividade)

* **Web Storage (`localStorage`)** (persistência local de dados de perfil, e-mail de sessão, tema e agenda)

* **Google Fonts (`DM Sans`)** e **Lucide Icons**

## Estrutura do Projeto

```
trabalhoextensao/
├── css/
│   ├── agenda.css
│   ├── calendario.css
│   ├── conta.css
│   ├── global.css
│   ├── grupo.css
│   ├── inicio.css
│   ├── salvar-agenda.css
│   └── style.css
├── img/
│   ├── calendario.png
│   ├── estudo.png
│   ├── ifsp.favicon.png
│   ├── ifsp.png
│   ├── login.png
│   └── user.png
├── js/
│   ├── agenda.js
│   ├── avisos-agenda.js
│   ├── calendario.js
│   ├── comunif.js
│   ├── conta.js
│   ├── grupo.js
│   ├── login.js
│   └── main.js
├── agenda.html
├── calendario.html
├── conta.html
├── grupos.html
├── index.html
└── inicio.html

```

## Como Executar

1. Clone ou baixe este repositório para o seu computador:

   ```
   git clone <url-do-repositorio>
   
   ```

2. Abra a pasta do projeto no **VS Code** (ou outro editor de código).

3. Abra `index.html` ou `inicio.html` no navegador — ou utilize a extensão **Live Server** para rodar localmente.

## Integrantes

* **[Atylla Swyanne de Araujo Teofilo]** – *[Graduando do Curso Superior em Tecnologia em Análise e Desenvolvimento de Sistemas]*
* **[Gabriel Fernandes dos Santos]** – *[Graduando do Curso Superior em Tecnologia em Análise e Desenvolvimento de Sistemas]*
* **[Mariana Janaina Braga Silva]** – *[Graduando do Curso Superior em Tecnologia em Análise e Desenvolvimento de Sistemas]*
* **[Simão Marcos Apocalypse]** – *[Graduando do Curso Superior em Tecnologia em Análise e Desenvolvimento de Sistemas]*
