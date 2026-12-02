(function () {
  function encontrarCampoTopo() {
    const porId =
      document.getElementById("PesquisarTopo") ||
      document.getElementById("buscaTopo") ||
      document.getElementById("buscarTopo") ||
      document.getElementById("inputBuscaTopo");

    if (porId) return porId;

    const header = document.querySelector("header");
    if (!header) return null;

    const inputs = Array.from(header.querySelectorAll('input[type="search"], input[type="text"], input:not([type])'));
    return inputs[0] || null;
  }

  const inputTopo = encontrarCampoTopo();
  if (!inputTopo) return;

  // Garante que este input não dispare listeners antigos ligados a buscas locais da página
  const inputLimpo = inputTopo.cloneNode(true);
  inputLimpo.id = "ComunIFBuscaGlobalInput";
  inputLimpo.setAttribute("autocomplete", "off");
  inputTopo.parentNode.replaceChild(inputLimpo, inputTopo);

  const containerPai = inputLimpo.closest(".busca-topo, .campo-busca, .search-box, .pesquisa") || inputLimpo.parentElement;
  containerPai.style.position = "relative";

  const painel = document.createElement("div");
  painel.id = "comunifResultadosBuscaGlobal";
  painel.style.cssText = [
    "position:absolute",
    "top:calc(100% + 8px)",
    "right:0",
    "width:min(380px, 90vw)",
    "max-height:360px",
    "overflow-y:auto",
    "background:#ffffff",
    "color:#102314",
    "border:1px solid #c8dfc6",
    "border-radius:12px",
    "box-shadow:0 12px 28px rgba(0,0,0,0.16)",
    "z-index:9999",
    "padding:8px",
    "display:none"
  ].join(";");

  containerPai.appendChild(painel);

  function lerItensSalvos(chaves) {
    for (const chave of chaves) {
      try {
        const raw = localStorage.getItem(chave);
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        const lista = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed?.itens)
            ? parsed.itens
            : Array.isArray(parsed?.tarefas)
              ? parsed.tarefas
              : [];

        if (lista.length) {
          return lista.map((item, i) => ({
            categoria: "Minha Agenda",
            titulo: item.titulo || item.nome || item.tarefa || `Item da agenda #${i + 1}`,
            subtitulo: item.materia || item.data || item.prazo || "Salvo na agenda",
            url: "agenda.html"
          }));
        }
      } catch (_) {}
    }
    return [];
  }

  function lerGruposSalvos() {
    const extras = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || !k.toLowerCase().includes("grupo")) continue;
        const val = JSON.parse(localStorage.getItem(k));
        if (Array.isArray(val)) {
          val.forEach((g) => {
            if (typeof g === "string") {
              extras.push({
                categoria: "Grupo de Estudo",
                titulo: g,
                subtitulo: "Grupo salvo no navegador",
                url: "grupos.html"
              });
            } else if (g && (g.nome || g.titulo)) {
              extras.push({
                categoria: "Grupo de Estudo",
                titulo: g.nome || g.titulo,
                subtitulo: g.curso || g.area || "Grupos de estudo",
                url: "grupos.html"
              });
            }
          });
        }
      }
    } catch (_) {}
    return extras;
  }

  const indicePaginasESecoes = [
    { categoria: "Página", titulo: "Início", subtitulo: "Visão geral do campus e avisos importantes", url: "inicio.html" },
    { categoria: "Avisos", titulo: "Avisos e Comunicados do Campus", subtitulo: "Mural de avisos, eventos e oportunidades", url: "inicio.html#avisos" },
    { categoria: "Página", titulo: "Grupos de Estudo", subtitulo: "Grupos por curso/área e fórum de discussão", url: "grupos.html" },
    { categoria: "Página", titulo: "Calendário Acadêmico 2026", subtitulo: "Dias letivos, feriados, férias, prazos e eventos", url: "calendario.html" },
    { categoria: "Página", titulo: "Minha Agenda", subtitulo: "Tarefas, matérias e prazos do estudante", url: "agenda.html" },
    { categoria: "Página", titulo: "Minha Conta", subtitulo: "Perfil, foto, curso, e-mail e alteração de senha", url: "conta.html" },
    { categoria: "Acesso", titulo: "Tela de Login", subtitulo: "Acesso ao portal ComunIF", url: "index.html" },
    { categoria: "Grupo de Estudo", titulo: "Desenvolvimento Web", subtitulo: "HTML, CSS, JavaScript e projetos", url: "grupos.html" },
    { categoria: "Grupo de Estudo", titulo: "Matemática", subtitulo: "Lógica, combinatória e matemática", url: "grupos.html" },
    { categoria: "Grupo de Estudo", titulo: "Controle e Sistemas Embarcados", subtitulo: "Engenharia e sistemas embarcados", url: "grupos.html" },
    { categoria: "Calendário", titulo: "Calendário Acadêmico IFSP Bragança Paulista", subtitulo: "Portaria nº 132/2026 – DRG-BRA/IFSP", url: "calendario.html" }
  ];

  function montarCatalogo() {
    const agendaItens = lerItensSalvos([
      "comunif.agenda.v1",
      "comunif_agenda",
      "agendaItens",
      "agenda"
    ]);
    const gruposExtras = lerGruposSalvos();
    return [...indicePaginasESecoes, ...agendaItens, ...gruposExtras];
  }

  function normalizar(texto) {
    return (texto || "")
      .toString()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function buscar(termo) {
    const q = normalizar(termo).trim();
    if (!q) return [];

    return montarCatalogo().filter((item) => {
      const alvo = normalizar(`${item.categoria} ${item.titulo} ${item.subtitulo}`);
      return alvo.includes(q);
    });
  }

  function renderizar(termo) {
    const limpo = termo.trim();
    if (!limpo) {
      painel.style.display = "none";
      painel.innerHTML = "";
      return;
    }

    const resultados = buscar(limpo);
    painel.innerHTML = "";

    if (!resultados.length) {
      painel.innerHTML = `<div style="padding:10px 12px;font-size:0.88rem;color:#4b5e50;">Nenhum resultado para "${limpo}".</div>`;
      painel.style.display = "block";
      return;
    }

    resultados.slice(0, 8).forEach((item) => {
      const a = document.createElement("a");
      a.href = item.url;
      a.style.cssText = [
        "display:block",
        "padding:9px 12px",
        "border-radius:8px",
        "text-decoration:none",
        "color:#102314",
        "transition:background 0.15s ease"
      ].join(";");

      a.innerHTML = `
        <div style="font-size:0.7rem;font-weight:700;text-transform:uppercase;color:#005a2b;letter-spacing:0.04em;">${item.categoria}</div>
        <div style="font-size:0.92rem;font-weight:600;margin-top:1px;">${item.titulo}</div>
        <div style="font-size:0.78rem;color:#4b5e50;">${item.subtitulo}</div>
      `;

      a.addEventListener("mouseenter", () => {
        a.style.background = "rgba(0, 90, 43, 0.08)";
      });
      a.addEventListener("mouseleave", () => {
        a.style.background = "transparent";
      });

      painel.appendChild(a);
    });

    painel.style.display = "block";
  }

  inputLimpo.addEventListener("input", (e) => renderizar(e.target.value));
  inputLimpo.addEventListener("focus", (e) => {
    if (e.target.value.trim()) renderizar(e.target.value);
  });
  inputLimpo.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const primeiroLink = painel.querySelector("a");
      if (primeiroLink) {
        e.preventDefault();
        window.location.href = primeiroLink.href;
      }
    }
  });

  document.addEventListener("click", (e) => {
    if (!containerPai.contains(e.target)) {
      painel.style.display = "none";
    }
  });
})();