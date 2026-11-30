document.addEventListener("DOMContentLoaded", () => {
  const meses2026 = [
    { nome: "Janeiro", diasLetivos: 0 },
    { nome: "Fevereiro", diasLetivos: 18 },
    { nome: "Março", diasLetivos: 21 },
    { nome: "Abril", diasLetivos: 18 },
    { nome: "Maio", diasLetivos: 20 },
    { nome: "Junho", diasLetivos: 21 },
    { nome: "Julho", diasLetivos: 6 },
    { nome: "Agosto", diasLetivos: 22 },
    { nome: "Setembro", diasLetivos: 21 },
    { nome: "Outubro", diasLetivos: 21 },
    { nome: "Novembro", diasLetivos: 19 },
    { nome: "Dezembro", diasLetivos: 4 }
  ];

  const compromissos2026 = [
    { mes: 0, data: "01 JAN", tipo: "feriado", rotulo: "FERIADO", titulo: "Confraternização Universal" },
    { mes: 0, data: "05–31 JAN", tipo: "ferias", rotulo: "FÉRIAS", titulo: "Férias docentes e discentes" },
    { mes: 0, data: "15–31 JAN", tipo: "prazo", rotulo: "PRAZO", titulo: "Rematrícula, matrículas e inscrição para estudante especial" },
    { mes: 1, data: "02 FEV", tipo: "letivo", rotulo: "DIA LETIVO", titulo: "Início das atividades letivas do 1º semestre de 2026" },
    { mes: 1, data: "16–18 FEV", tipo: "feriado", rotulo: "RECESSO / FERIADO", titulo: "Carnaval e quarta-feira de cinzas" },
    { mes: 2, data: "20 MAR", tipo: "evento", rotulo: "EVENTO", titulo: "Acolhimento e integração discente no campus" },
    { mes: 3, data: "03 ABR", tipo: "feriado", rotulo: "FERIADO", titulo: "Paixão de Cristo" },
    { mes: 3, data: "21 ABR", tipo: "feriado", rotulo: "FERIADO", titulo: "Tiradentes" },
    { mes: 4, data: "01 MAI", tipo: "feriado", rotulo: "FERIADO", titulo: "Dia do Trabalhador" },
    { mes: 5, data: "04 JUN", tipo: "feriado", rotulo: "FERIADO", titulo: "Corpus Christi" },
    { mes: 6, data: "09 JUL", tipo: "feriado", rotulo: "FERIADO", titulo: "Revolução Constitucionalista de 1932" },
    { mes: 6, data: "10–31 JUL", tipo: "ferias", rotulo: "FÉRIAS", titulo: "Recesso e férias acadêmicas de meio de ano" },
    { mes: 7, data: "03 AGO", tipo: "letivo", rotulo: "DIA LETIVO", titulo: "Início do 2º semestre letivo de 2026" },
    { mes: 8, data: "07 SET", tipo: "feriado", rotulo: "FERIADO", titulo: "Independência do Brasil" },
    { mes: 9, data: "12 OUT", tipo: "feriado", rotulo: "FERIADO", titulo: "Nossa Senhora Aparecida" },
    { mes: 10, data: "02 NOV", tipo: "feriado", rotulo: "FERIADO", titulo: "Finados" },
    { mes: 10, data: "15 NOV", tipo: "feriado", rotulo: "FERIADO", titulo: "Proclamação da República" },
    { mes: 10, data: "16–19 NOV", tipo: "evento", rotulo: "EVENTO", titulo: "EXPOADS – Feira de Extensão no IFSP-BRA" },
    { mes: 10, data: "20 NOV", tipo: "feriado", rotulo: "FERIADO", titulo: "Dia Nacional de Zumbi e da Consciência Negra" },
    { mes: 11, data: "18 DEZ", tipo: "prazo", rotulo: "PRAZO", titulo: "Prazo para preenchimento do Questionário do Estudante (ENADE)" },
    { mes: 11, data: "25 DEZ", tipo: "feriado", rotulo: "FERIADO", titulo: "Natal" }
  ];

  let mesSelecionado = 0;
  let categoriaSelecionada = "todas";

  const botoesMes = document.querySelectorAll(".mes-btn");
  const tituloMesEl = document.querySelector("#titulo-mes-atual");
  const gradeCompromissosEl = document.querySelector("#grade-compromissos");
  const semCompromissosEl = document.querySelector("#sem-compromissos");
  const botoesCategoria = document.querySelectorAll(".cat-btn");
  const campoBuscaCalendario = document.querySelector("#PesquisarTopo");

  function normalizarCal(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  }

  function atualizarBotoesMes() {
    botoesMes.forEach((btn) => {
      const idx = Number(btn.dataset.mes);
      const ativo = idx === mesSelecionado;
      btn.classList.toggle("ativo", ativo);
      btn.setAttribute("aria-selected", ativo ? "true" : "false");
    });
  }

  function renderizarCompromissos() {
    if (!gradeCompromissosEl || !tituloMesEl) return;

    const mesObj = meses2026[mesSelecionado];
    const sufixoDias = mesObj.diasLetivos === 1 ? "1 dia letivo" : `${mesObj.diasLetivos} dias letivos`;
    tituloMesEl.textContent = `${mesObj.nome} 2026 · ${sufixoDias}`;

    const termoBusca = normalizarCal(campoBuscaCalendario?.value || "");

    const filtrados = compromissos2026.filter((item) => {
      const mesmoMes = item.mes === mesSelecionado;
      const mesmaCat = categoriaSelecionada === "todas" || item.tipo === categoriaSelecionada;
      const bateBusca = !termoBusca || normalizarCal(`${item.data} ${item.rotulo} ${item.titulo}`).includes(termoBusca);
      return mesmoMes && mesmaCat && bateBusca;
    });

    gradeCompromissosEl.innerHTML = "";

    filtrados.forEach((item) => {
      const card = document.createElement("article");
      card.className = "card-compromisso";
      card.innerHTML = `
        <span class="compromisso-meta cat-${item.tipo}">${item.data} · ${item.rotulo}</span>
        <h4 class="compromisso-titulo">${item.titulo}</h4>
      `;
      gradeCompromissosEl.appendChild(card);
    });

    if (semCompromissosEl) {
      semCompromissosEl.hidden = filtrados.length > 0;
    }

    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }
  }

  botoesMes.forEach((btn) => {
    btn.addEventListener("click", () => {
      mesSelecionado = Number(btn.dataset.mes);
      atualizarBotoesMes();
      renderizarCompromissos();
    });
  });

  document.querySelector("#btn-mes-anterior")?.addEventListener("click", () => {
    mesSelecionado = (mesSelecionado - 1 + meses2026.length) % meses2026.length;
    atualizarBotoesMes();
    renderizarCompromissos();
  });

  document.querySelector("#btn-mes-proximo")?.addEventListener("click", () => {
    mesSelecionado = (mesSelecionado + 1) % meses2026.length;
    atualizarBotoesMes();
    renderizarCompromissos();
  });

  botoesCategoria.forEach((btn) => {
    btn.addEventListener("click", () => {
      botoesCategoria.forEach((b) => b.classList.remove("ativo"));
      btn.classList.add("ativo");
      categoriaSelecionada = btn.dataset.cat || "todas";
      renderizarCompromissos();
    });
  });

  campoBuscaCalendario?.addEventListener("input", renderizarCompromissos);

  atualizarBotoesMes();
  renderizarCompromissos();
});
