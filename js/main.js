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

btnTema?.addEventListener("click", () => {
    const vaiFicarEscuro = !document.body.classList.contains("modo-escuro");
    localStorage.setItem("temaComunIF", vaiFicarEscuro ? "escuro" : "claro");
    aplicarTema(vaiFicarEscuro);
});

const frm = document.querySelector("form");

frm?.addEventListener("submit", (e) => {
    e.preventDefault();

//essas variaveis serve para pegar os valores dos inputs do formulario
const nome = document.querySelector("#inNome")?.value || "";
const curso = document.querySelector("#inCurso")?.value || "";
const opcoes = document.querySelector("#inOpcoes")?.value || "";
const sugestao = document.querySelector("#inSugestao")?.value || "";

//vai servir para verificar se ja existe algum valor salvo no localstorage, caso exista ele vai adicionar o novo valor ao final do valor ja existente, ai caso nao exista ele vai criar um novo valor no localstorage
function salvarCampo(chave, valor) {
    const anterior = localStorage.getItem(chave);
    localStorage.setItem(chave, anterior ? anterior + ";" + valor : valor);
}

    salvarCampo("Nome", nome);
    salvarCampo("Curso", curso);
    salvarCampo("Opcoes", opcoes);
    salvarCampo("Sugestao", sugestao);

    alert(`Sugestão enviada com sucesso!`);

    frm.reset();
    document.querySelector("#inNome")?.focus();
})


//seleciona os botões de filtro, os cartões de aviso, os campos de pesquisa e a mensagem de "sem resultados"
const botoesFiltro = document.querySelectorAll(".filtro-btn");
const cardAvisos = document.querySelectorAll(".aviso-card");
const campoPesquisa = document.querySelector("#Pesquisar");
const campoPesquisaTopo = document.querySelector("#PesquisarTopo");
const msgSemResultado = document.querySelector("#sem-resultado");

//deixa o texto em minúsculo e sem acento, assim "estagio" encontra "Estágio"
function normalizar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

//pega o valor da busca ativa (qualquer um dos dois campos)
function obterTermoBusca() {
    return normalizar((campoPesquisa?.value || campoPesquisaTopo?.value || ""));
}

//aplica o filtro de categoria E a pesquisa ao mesmo tempo
function aplicarFiltros() {
    if (cardAvisos.length === 0) return;

    const botaoAtivo = document.querySelector(".filtro-btn.ativo");
    const categoria = normalizar(botaoAtivo ? botaoAtivo.textContent : "todos");
    const termo = obterTermoBusca();
    let visiveis = 0;

    cardAvisos.forEach((card) => {
        const selo = card.querySelector(".selo2");
        const textoSelo = normalizar(selo ? selo.textContent : "");
        const textoCard = normalizar(card.textContent); //título + descrição + categoria

        const passaCategoria = categoria === "todos" || textoSelo === categoria;
        const passaPesquisa = textoCard.includes(termo);

        const mostrar = passaCategoria && passaPesquisa;
        card.style.display = mostrar ? "" : "none";
        if (mostrar) visiveis++;
    });

    //mostra a mensagem quando nenhum aviso combina
    if (msgSemResultado) {
        msgSemResultado.hidden = visiveis > 0;
    }
}

botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
        //Remove a classe 'ativo' de todos os botões e coloca apenas no clicado
        botoesFiltro.forEach(b => b.classList.remove("ativo"));
        botao.classList.add("ativo");
        aplicarFiltros();
    });
});

//mantém os dois campos sincronizados e filtra enquanto o usuário digita
campoPesquisa?.addEventListener("input", () => {
    if (campoPesquisaTopo) campoPesquisaTopo.value = campoPesquisa.value;
    aplicarFiltros();
});

campoPesquisaTopo?.addEventListener("input", () => {
    if (campoPesquisa) campoPesquisa.value = campoPesquisaTopo.value;

    // Se estiver em outra página sem avisos (e não for o calendário nem grupos), leva para o início com o termo na URL
    const ehCalendario = Boolean(document.querySelector("#grade-compromissos"));
    const ehGrupos = document.querySelectorAll(".grupo-card").length > 0;

    if (cardAvisos.length === 0 && !ehCalendario && !ehGrupos && campoPesquisaTopo.value.trim() !== "") {
        window.location.href = `inicio.html?q=${encodeURIComponent(campoPesquisaTopo.value.trim())}#avisos`;
        return;
    }
    aplicarFiltros();
});

// Se veio de outra página com ?q=termo, preenche a busca e filtra ao carregar
const paramsBusca = new URLSearchParams(window.location.search);
const termoInicial = paramsBusca.get("q");
if (termoInicial) {
    if (campoPesquisa) campoPesquisa.value = termoInicial;
    if (campoPesquisaTopo) campoPesquisaTopo.value = termoInicial;
    aplicarFiltros();
}
