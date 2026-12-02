const EVENTOS = [
  { id: "expoads", start: "2026-11-16", end: "2026-11-19", cat: "evento", title: "EXPOADS – Feira de extensão", desc: "No IFSP-BRA. Venha conhecer os projetos de extensão.", tags: ["Extensão", "Eventos de TI"] },
  { id: "estagio-web", start: "2026-11-27", cat: "oportunidade", title: "Fim das inscrições: estágio em Desenvolvimento Web", desc: "Presencial, para ADS a partir do 3º semestre. Bolsa auxílio + vale-transporte.", tags: ["Estágios", "Carreira"], cursos: ["ADS"] },
  { id: "enade-quest", start: "2026-12-18", cat: "prazo", title: "Prazo: Questionário do Estudante (INEP/ENADE)", desc: "Obrigatório para ingressantes de 2026. É preciso ter conta gov.br.", tags: ["ENADE"], cursos: ["ADS"] },
];

const CATEGORIAS = {
  evento:       { nome: "Eventos",       cor: "var(--c-evento)" },
  prazo:        { nome: "Prazos",        cor: "var(--c-prazo)" },
  oportunidade: { nome: "Oportunidades", cor: "var(--c-oportunidade)" },
  academico:    { nome: "Acadêmico",     cor: "var(--c-academico)" },
  tarefa:       { nome: "Tarefa",        cor: "var(--c-tarefa)" }
};

const INTERESSES = ["Estágios", "Extensão", "Eventos de TI", "ENADE", "Carreira", "Provas"];
const CURSOS = {
  "": "Selecione",
  ECA: "Engenharia de Controle e Automação (bacharelado)",
  MAT: "Matemática (licenciatura)",
  ADS: "Análise e Desenvolvimento de Sistemas (ADS)"
};

const Agenda = {
  CH: "comunif.agenda.v1",
  vazio() { return { perfil: { curso: "", interesses: [] }, itens: [] }; },
  mem: null,
  dados() {
    try { const v = JSON.parse(localStorage.getItem(this.CH)); if (v) return v; } catch (e) {}
    return this.mem || this.vazio();
  },
  gravar(d) {
    this.mem = d;
    try { localStorage.setItem(this.CH, JSON.stringify(d)); } catch (e) {}
  },
  salvo(id) { return this.dados().itens.some(i => i.id === "ev:" + id); },
  alternar(ev) {
    const d = this.dados(), k = "ev:" + ev.id;
    if (d.itens.some(i => i.id === k)) d.itens = d.itens.filter(i => i.id !== k);
    else {
      const tarefa = ev.cat === "prazo";
      d.itens.push({
        id: k,
        tipo: tarefa ? "tarefa" : "evento",
        cat: ev.cat,
        title: ev.title,
        start: ev.start,
        end: ev.end || null,
        status: tarefa ? "pendente" : null
      });
    }
    this.gravar(d);
  },
  novaTarefa(t) {
    const d = this.dados();
    d.itens.push({
      id: "t:" + Date.now(),
      tipo: "tarefa",
      cat: "tarefa",
      title: t.title,
      materia: t.materia,
      start: t.date,
      end: null,
      status: "pendente"
    });
    this.gravar(d);
  },
  status(id, s) {
    const d = this.dados();
    const i = d.itens.find(x => x.id === id);
    if (i) i.status = s;
    this.gravar(d);
  },
  remover(id) {
    const d = this.dados();
    d.itens = d.itens.filter(i => i.id !== id);
    this.gravar(d);
  },
  perfil(p) {
    const d = this.dados();
    d.perfil = p;
    this.gravar(d);
  },
  diasAte(k) {
    const [a, m, d] = k.split("-").map(Number), h = new Date();
    return Math.round((new Date(a, m - 1, d) - new Date(h.getFullYear(), h.getMonth(), h.getDate())) / 86400000);
  },
  contagem(i) {
    if (i.status === "concluida") return { t: "Concluída", c: "ok" };
    const ini = this.diasAte(i.start), fim = this.diasAte(i.end || i.start), plural = n => n + (n === 1 ? " dia" : " dias");
    if (ini > 1) return { t: "Faltam " + plural(ini), c: ini <= 3 ? "perto" : "" };
    if (ini === 1) return { t: "Amanhã", c: "perto" };
    if (fim >= 0) return { t: ini === 0 && fim === 0 ? (i.tipo === "tarefa" ? "Vence hoje" : "É hoje") : "Acontecendo agora", c: "perto" };
    return i.tipo === "tarefa" ? { t: "Atrasada há " + plural(-fim), c: "atraso" } : { t: "Já aconteceu", c: "passou" };
  }
};