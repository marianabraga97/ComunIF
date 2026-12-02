document.querySelectorAll(".aviso-card[data-evento]").forEach((card) => {
  const ev = EVENTOS.find((e) => e.id === card.dataset.evento);
  if (!ev) return;
  const b = document.createElement("button");
  b.type = "button";
  b.className = "btn-salvar-agenda";
  const atualizar = () => {
    const salvo = Agenda.salvo(ev.id);
    b.textContent = salvo ? "★ Salvo na agenda" : "☆ Salvar na agenda";
    b.setAttribute("aria-pressed", salvo);
  };
  atualizar();
  b.addEventListener("click", () => {
    Agenda.alternar(ev);
    atualizar();
  });
  card.appendChild(b);
});