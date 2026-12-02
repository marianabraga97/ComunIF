lucide.createIcons();

// --- MODO ESCURO COM LOCALSTORAGE ---
const btnTema = document.querySelector("#btn-tema");

function aplicarTema(escuro) {
    document.body.classList.toggle("modo-escuro", escuro);
    if (btnTema) {
        btnTema.innerHTML = `<i data-lucide="${escuro ? "sun" : "moon"}"></i>`;
        lucide.createIcons();
    }
}

const temaSalvo = localStorage.getItem("temaComunIF") === "escuro";
aplicarTema(temaSalvo);

btnTema?.addEventListener("click", (e) => {
    e.preventDefault();
    const vaiFicarEscuro = !document.body.classList.contains("modo-escuro");
    localStorage.setItem("temaComunIF", vaiFicarEscuro ? "escuro" : "claro");
    aplicarTema(vaiFicarEscuro);
});

// --- MENU MOBILE (#btn-menu) ---
const btnMenu = document.querySelector("#btn-menu");
const menuNav = document.querySelector("#menu") || document.querySelector(".menu");

btnMenu?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!menuNav) return;
    const aberto = menuNav.classList.toggle("aberto");
    btnMenu.setAttribute("aria-expanded", String(aberto));
});

const frm = document.querySelector("form");

frm?.addEventListener("submit", (e) => {
    const inputNome = document.querySelector("#inNome");
    if (!inputNome) return;

    e.preventDefault();

    const nome = inputNome.value;
    const curso = document.querySelector("#inCurso")?.value || "";
    const opcoes = document.querySelector("#inOpcoes")?.value || "";
    const sugestao = document.querySelector("#inSugestao")?.value || "";

    function salvarCampo(chave, valor) {
        const anterior = localStorage.getItem(chave);
        localStorage.setItem(chave, anterior ? anterior + ";" + valor : valor);
    }

    salvarCampo("Nome", nome);
    salvarCampo("Curso", curso);
    salvarCampo("Opcoes", opcoes);
    salvarCampo("Sugestao", sugestao);

    alert("Sugestão enviada com sucesso!");

    frm.reset();
    inputNome.focus();
});

// --- FILTROS DE AVISOS E BUSCA ---
const botoesFiltro = document.querySelectorAll(".filtro-btn");
const cardAvisos = document.querySelectorAll(".aviso-card");
const campoPesquisa = document.querySelector("#Pesquisar");
const campoPesquisaTopo = document.querySelector("#PesquisarTopo");
const msgSemResultado = document.querySelector("#sem-resultado");

function normalizar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

function obterTermoBusca() {
    return normalizar((campoPesquisa?.value || campoPesquisaTopo?.value || ""));
}

function aplicarFiltros() {
    if (cardAvisos.length === 0) return;

    const botaoAtivo = document.querySelector(".filtro-btn.ativo");
    const categoria = normalizar(botaoAtivo ? botaoAtivo.textContent : "todos");
    const termo = obterTermoBusca();
    let visiveis = 0;

    cardAvisos.forEach((card) => {
        const selo = card.querySelector(".selo2");
        const textoSelo = normalizar(selo ? selo.textContent : "");
        const textoCard = normalizar(card.textContent);

        const passaCategoria = categoria === "todos" || textoSelo === categoria;
        const passaPesquisa = textoCard.includes(termo);

        const mostrar = passaCategoria && passaPesquisa;
        card.style.display = mostrar ? "" : "none";
        if (mostrar) visiveis++;
    });

    if (msgSemResultado) {
        msgSemResultado.hidden = visiveis > 0;
    }
}

botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
        botoesFiltro.forEach(b => b.classList.remove("ativo"));
        botao.classList.add("ativo");
        aplicarFiltros();
    });
});

campoPesquisa?.addEventListener("input", () => {
    if (campoPesquisaTopo) campoPesquisaTopo.value = campoPesquisa.value;
    aplicarFiltros();
});

campoPesquisaTopo?.addEventListener("input", () => {
    if (campoPesquisa) campoPesquisa.value = campoPesquisaTopo.value;

    const ehCalendario = Boolean(document.querySelector("#grade-compromissos"));
    const ehGrupos = document.querySelectorAll(".grupo-card").length > 0;

    if (cardAvisos.length === 0 && !ehCalendario && !ehGrupos && campoPesquisaTopo.value.trim() !== "") {
        window.location.href = `inicio.html?q=${encodeURIComponent(campoPesquisaTopo.value.trim())}#avisos`;
        return;
    }
    aplicarFiltros();
});

const paramsBusca = new URLSearchParams(window.location.search);
const termoInicial = paramsBusca.get("q");
if (termoInicial) {
    if (campoPesquisa) campoPesquisa.value = termoInicial;
    if (campoPesquisaTopo) campoPesquisaTopo.value = termoInicial;
    aplicarFiltros();
}

localStorage.setItem("comunif.usuario.email", emailDigitado);
