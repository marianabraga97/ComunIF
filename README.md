# ComunIF · Campus Bragança Paulista

Portal web estudantil desenvolvido para centralizar comunicados, grupos de estudo, calendário acadêmico, organização de tarefas e configurações de perfil dos alunos do **Instituto Federal de São Paulo (IFSP) – Câmpus Bragança Paulista**. Projeto desenvolvido como atividade de curricularização de extensão, buscando aplicar os conhecimentos adquiridos no curso.

## Funcionalidades

- **Acesso ao Portal (`index.html` / `js/login.js`):** validação de credenciais e campos no acesso, controle de visibilidade da senha e persistência de sessão/e-mail no navegador (`localStorage`) para integração com o perfil do usuário.
- **Início e Avisos (`inicio.html` / `js/avisos-agenda.js`):** mural de avisos do campus com filtragem e busca de avisos, oportunidades e eventos, envio de feedback da plataforma e envio de itens/eventos para a agenda.
- **Grupos de Estudo e Fórum (`grupos.html` / `js/grupo.js`):** busca por nome e filtro por curso/área, entrada e saída em grupos ("Meus Grupos") com atualização de membros, além de criação de tópicos, leitura e envio de respostas no fórum.
- **Calendário Acadêmico 2026 (`calendario.html` / `js/calendario.js`):** troca de mês (pelas abas ou setas anterior/próximo), filtragem por categoria (feriados, férias, dias letivos, prazos, eventos) e atualização dinâmica do título e dos compromissos exibidos, com base na Portaria nº 132/2026 – DRG-BRA/IFSP.
- **Minha Agenda (`agenda.html` / `js/agenda.js`):** cadastro de novas tarefas (título, matéria e prazo), contagem de itens por status (pendentes, em andamento, concluídas), filtros, sugestões personalizadas e persistência no `localStorage`.
- **Meu Perfil (`conta.html` / `js/conta.js`):** leitura e escrita dos dados do usuário no `localStorage`, exibição do e-mail de login, upload e pré-visualização de imagem de perfil (com fallback para `img/user.png` e remoção), validação de campos e painel expansível para troca de senha.
- **Comportamento Global, Tema e Responsividade (`js/main.js`, `js/comunif.js`, HTML5 e CSS3):**
  - **JavaScript:** alternância entre modo claro e escuro, menu responsivo, integração com ícones (Lucide Icons), apoio a dados compartilhados entre telas e manipulação do DOM/eventos.
  - **HTML5:** marcação semântica (`header`, `nav`, `main`, `section`, `article`, `footer`), atributos de acessibilidade (`aria-label`, `aria-expanded`, `aria-live`), `<label>` associados aos campos e formulários variados (`input`, `select`, `textarea`, `type="file"`, `type="date"`, `type="search"`).
  - **CSS3:** folha global (`css/global.css`) combinada com estilos específicos de cada tela, variáveis/paleta da identidade visual, **Flexbox** e **CSS Grid**, `border-radius`, `object-fit: cover`, estados visuais, modo escuro (`body.modo-escuro`) e `@media` queries para responsividade.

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
