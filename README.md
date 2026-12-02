# ComunIF · Campus Bragança Paulista

Portal web estudantil desenvolvido para centralizar comunicados, grupos de estudo, calendário acadêmico, organização de tarefas e configurações de perfil dos alunos do **Instituto Federal de São Paulo (IFSP) – Câmpus Bragança Paulista**. Projeto desenvolvido como atividade de curricularização de extensão, buscando aplicar os conhecimentos adquiridos no curso.

## Funcionalidades

* **Acesso ao Portal (`index.html`):** tela de login com armazenamento do e-mail de acesso em `localStorage` para integração com o perfil do usuário.

* **Início e Avisos (`inicio.html`):** mural de avisos do campus com filtragem por categoria e busca.

* **Grupos de Estudo (`grupos.html`):** listagem e filtragem de grupos por curso/área, gerenciamento de grupos participados e fórum de discussão entre alunos.

* **Calendário Acadêmico 2026 (`calendario.html`):** visualização mensal e por categoria (feriados/recessos, férias, dias letivos, prazos acadêmicos e eventos), com base na Portaria nº 132/2026 – DRG-BRA/IFSP.

* **Minha Agenda (`agenda.html`):** cadastro e acompanhamento de tarefas e prazos com persistência em `localStorage`.

* **Meu Perfil (`conta.html`):** gerenciamento de foto de perfil (com upload e imagem padrão `img/user.png`), nome de exibição, curso, visualização do e-mail vinculado ao login, aviso de visibilidade pública no campus e painel opcional para alteração de senha.

* **Tema Claro/Escuro e Responsividade:** alternância de tema e adaptação para diferentes tamanhos de tela.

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
