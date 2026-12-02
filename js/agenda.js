lucide.createIcons();

const STATUS = { pendente: "Pendente", andamento: "Em andamento", concluida: "Concluída" };
let filtro = "todos";
let termo = "";
const norm = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

function el(tag, cls, txt) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt) e.textContent = txt;
  return e;
}

function dataBr(k) {
  const [a, m, d] = k.split("-");
  return `${d}/${m}/${a}`;
}

function periodo(i) {
  return i.end && i.end !== i.start ? `${dataBr(i.start)} a ${dataBr(i.end)}` : dataBr(i.start);
}

function renderPerfil() {
  const p = Agenda.dados().perfil;
  const sel = document.getElementById("curso");
  if (!sel) return;
  sel.innerHTML = "";
  for (const [v, n] of Object.entries(CURSOS)) {
    const o = el("option", "", n);
    o.value = v;
    o.selected = v === p.curso;
    sel.appendChild(o);
  }
  sel.onchange = () => {
    const q = Agenda.dados().perfil;
    q.curso = sel.value;
    Agenda.perfil(q);
    renderSug();
  };

  const box = document.getElementById("interesses");
  box.innerHTML = "";
  INTERESSES.forEach(t => {
    const b = el("button", "", t);
    b.type = "button";
    b.setAttribute("aria-pressed", p.interesses.includes(t));
    b.onclick = () => {
      const q = Agenda.dados().perfil;
      q.interesses = q.interesses.includes(t) ? q.interesses.filter(x => x !== t) : [...q.interesses, t];
      Agenda.perfil(q);
      renderPerfil();
      renderSug();
    };
    box.appendChild(b);
  });
}

function renderResumo() {
  const it = Agenda.dados().itens;
  const n = s => it.filter(i => i.status === s).length;
  document.getElementById("nPend").textContent = n("pendente");
  document.getElementById("nAnd").textContent = n("andamento");
  document.getElementById("nConc").textContent = n("concluida");
}

function renderFiltros() {
  const box = document.getElementById("filtros");
  if (!box) return;
  box.innerHTML = "";
  [["todos", "Todos"], ["pendente", "Pendentes"], ["andamento", "Em andamento"], ["concluida", "Concluídas"], ["evento", "Eventos"]].forEach(([v, n]) => {
    const b = el("button", "", n);
    b.type = "button";
    b.setAttribute("aria-pressed", filtro === v);
    b.onclick = () => {
      filtro = v;
      renderFiltros();
      renderItens();
    };
    box.appendChild(b);
  });
}

function card(i) {
  const li = el("li", "item" + (i.status === "concluida" ? " concluida" : ""));
  li.style.borderLeftColor = CATEGORIAS[i.cat].cor;
  li.appendChild(el("div", "titulo", i.title));
  li.appendChild(el("div", "meta", `${CATEGORIAS[i.cat].nome}${i.materia ? " · " + i.materia : ""} · ${periodo(i)}`));
  const c = Agenda.contagem(i);
  li.appendChild(el("span", "cont " + c.c, c.t));
  const ac = el("div", "acoes");
  if (i.tipo === "tarefa") {
    const g = el("div", "grupo");
    g.setAttribute("role", "group");
    g.setAttribute("aria-label", "Status");
    Object.entries(STATUS).forEach(([v, n]) => {
      const b = el("button", "", n);
      b.type = "button";
      b.setAttribute("aria-pressed", i.status === v);
      b.onclick = () => {
        Agenda.status(i.id, v);
        renderTudo();
      };
      g.appendChild(b);
    });
    ac.appendChild(g);
  }
  const r = el("button", "btn sec", "Remover");
  r.type = "button";
  r.onclick = () => {
    Agenda.remover(i.id);
    renderTudo();
  };
  ac.appendChild(r);
  li.appendChild(ac);
  return li;
}

function renderItens() {
  const ul = document.getElementById("itens");
  if (!ul) return;
  ul.innerHTML = "";
  const ordem = { concluida: 1 };
  const lista = Agenda.dados().itens
    .filter(i => filtro === "todos" || (filtro === "evento" ? i.tipo === "evento" : i.status === filtro))
    .filter(i => !termo || norm(i.title + " " + (i.materia || "")).includes(termo))
    .sort((a, b) => (ordem[a.status] || 0) - (ordem[b.status] || 0) || a.start.localeCompare(b.start));
  if (!lista.length) ul.appendChild(el("li", "vazio", "Nada por aqui ainda. Adicione uma tarefa ou salve eventos e prazos dos avisos."));
  lista.forEach(i => ul.appendChild(card(i)));
}

function renderSug() {
  const ul = document.getElementById("sug");
  if (!ul) return;
  ul.innerHTML = "";
  const d = Agenda.dados(), p = d.perfil;
  const lista = EVENTOS
    .filter(e => Agenda.diasAte(e.end || e.start) >= 0 && !Agenda.salvo(e.id))
    .filter(e => !p.curso || !e.cursos || e.cursos.includes(p.curso))
    .filter(e => !p.interesses.length || (e.tags || []).some(t => p.interesses.includes(t)))
    .sort((a, b) => a.start.localeCompare(b.start)).slice(0, 4);
  if (!lista.length) ul.appendChild(el("li", "vazio", "Sem sugestões no momento. Ajuste seu perfil ou veja os avisos do campus."));
  lista.forEach(e => {
    const li = el("li", "item");
    li.style.borderLeftColor = CATEGORIAS[e.cat].cor;
    li.appendChild(el("div", "titulo", e.title));
    li.appendChild(el("div", "meta", `${CATEGORIAS[e.cat].nome} · ${periodo(e)}`));
    const b = el("button", "btn sec", "☆ Salvar na agenda");
    b.type = "button";
    b.onclick = () => {
      Agenda.alternar(e);
      renderTudo();
    };
    li.appendChild(b);
    ul.appendChild(li);
  });
}

function renderTudo() {
  renderResumo();
  renderItens();
  renderSug();
}

const btnAddTarefa = document.getElementById("tAdd");
if (btnAddTarefa) {
  btnAddTarefa.onclick = () => {
    const t = document.getElementById("tTitulo"), m = document.getElementById("tMateria"), dt = document.getElementById("tData"), er = document.getElementById("tErro");
    if (!t.value.trim() || !dt.value) {
      er.textContent = "Informe o título e o prazo da tarefa.";
      return;
    }
    er.textContent = "";
    Agenda.novaTarefa({ title: t.value.trim(), materia: m.value.trim(), date: dt.value });
    t.value = "";
    m.value = "";
    dt.value = "";
    renderTudo();
  };
}

const buscaAgenda = document.getElementById("PesquisarTopo");
if (buscaAgenda) {
  buscaAgenda.addEventListener("input", () => {
    termo = norm(buscaAgenda.value);
    renderItens();
  });
}

renderPerfil();
renderFiltros();
renderTudo();