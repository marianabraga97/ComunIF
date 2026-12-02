(function () {
  const CHAVE_PERFIL = "comunif.perfil.usuario.v1";
  const AVATAR_PADRAO = "img/user.png";

  const form = document.getElementById("formMeuPerfil");
  const inputFoto = document.getElementById("inputFoto");
  const btnRemoverFoto = document.getElementById("btnRemoverFoto");
  const avatarPreview = document.getElementById("avatarPreview");
  const erroFoto = document.getElementById("erroFoto");

  const inputNome = document.getElementById("perfilNome");
  const selectCurso = document.getElementById("perfilCurso");
  const inputEmail = document.getElementById("perfilEmail");

  const btnToggleSenha = document.getElementById("btnToggleSenha");
  const painelSenha = document.getElementById("painelSenha");
  const senhaAtual = document.getElementById("senhaAtual");
  const novaSenha = document.getElementById("novaSenha");
  const confirmarSenha = document.getElementById("confirmarSenha");
  const feedback = document.getElementById("perfilFeedback");

  if (!form) return;

  let fotoAtualBase64 = "";

  function obterEmailLogado() {
    const chavesPossiveis = ["comunif.usuario.email", "usuarioEmail", "emailLogado", "userEmail"];
    for (const chave of chavesPossiveis) {
      try {
        const val = localStorage.getItem(chave);
        if (val && val.includes("@")) return val;
      } catch (e) {}
    }
    return "estudante@aluno.ifsp.edu.br";
  }

  function lerPerfil() {
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE_PERFIL));
      if (salvo) return salvo;
    } catch (e) {}
    return {
      nome: "",
      curso: "",
      email: obterEmailLogado(),
      foto: ""
    };
  }

  function atualizarAvatar(foto) {
    if (foto) {
      avatarPreview.src = foto;
      avatarPreview.classList.remove("avatar-padrao");
      btnRemoverFoto.hidden = false;
    } else {
      avatarPreview.src = AVATAR_PADRAO;
      avatarPreview.classList.add("avatar-padrao");
      btnRemoverFoto.hidden = true;
    }
  }

  function mostrarMensagem(texto, tipoErro) {
    feedback.textContent = texto;
    feedback.classList.toggle("erro", Boolean(tipoErro));
  }

  const perfilInicial = lerPerfil();
  inputNome.value = perfilInicial.nome || "";
  selectCurso.value = perfilInicial.curso || "";
  inputEmail.value = obterEmailLogado();
  fotoAtualBase64 = perfilInicial.foto || "";
  atualizarAvatar(fotoAtualBase64);

  inputFoto.addEventListener("change", () => {
    erroFoto.textContent = "";
    const arquivo = inputFoto.files && inputFoto.files[0];
    if (!arquivo) return;

    if (arquivo.size > 2 * 1024 * 1024) {
      erroFoto.textContent = "A imagem deve ter no máximo 2 MB.";
      inputFoto.value = "";
      return;
    }

    const leitor = new FileReader();
    leitor.onload = (ev) => {
      fotoAtualBase64 = ev.target.result;
      atualizarAvatar(fotoAtualBase64);
    };
    leitor.readAsDataURL(arquivo);
  });

  btnRemoverFoto.addEventListener("click", () => {
    fotoAtualBase64 = "";
    inputFoto.value = "";
    erroFoto.textContent = "";
    atualizarAvatar("");
  });

  btnToggleSenha.addEventListener("click", () => {
    const aberto = !painelSenha.hidden;
    painelSenha.hidden = aberto;
    btnToggleSenha.setAttribute("aria-expanded", String(!aberto));
    btnToggleSenha.innerHTML = aberto
      ? '<i data-lucide="key-round"></i> Alterar senha'
      : '<i data-lucide="x"></i> Manter senha atual';

    if (aberto) {
      senhaAtual.value = "";
      novaSenha.value = "";
      confirmarSenha.value = "";
    }
    if (typeof lucide !== "undefined") lucide.createIcons();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    mostrarMensagem("", false);

    const nomeLimpo = inputNome.value.trim();
    if (!nomeLimpo) {
      mostrarMensagem("Informe seu nome de exibição.", true);
      inputNome.focus();
      return;
    }

    const alterandoSenha = !painelSenha.hidden;
    if (alterandoSenha) {
      if (!senhaAtual.value) {
        mostrarMensagem("Digite sua senha atual para confirmar a alteração.", true);
        senhaAtual.focus();
        return;
      }
      if (novaSenha.value.length < 6) {
        mostrarMensagem("A nova senha deve ter pelo menos 6 caracteres.", true);
        novaSenha.focus();
        return;
      }
      if (novaSenha.value !== confirmarSenha.value) {
        mostrarMensagem("A confirmação da nova senha não confere.", true);
        confirmarSenha.focus();
        return;
      }
    }

    const dadosSalvos = {
      nome: nomeLimpo,
      curso: selectCurso.value,
      email: inputEmail.value,
      foto: fotoAtualBase64
    };

    try {
      localStorage.setItem(CHAVE_PERFIL, JSON.stringify(dadosSalvos));
    } catch (err) {
      mostrarMensagem("Não foi possível salvar (imagem muito grande para o navegador).", true);
      return;
    }

    if (alterandoSenha) {
      senhaAtual.value = "";
      novaSenha.value = "";
      confirmarSenha.value = "";
      painelSenha.hidden = true;
      btnToggleSenha.setAttribute("aria-expanded", "false");
      btnToggleSenha.innerHTML = '<i data-lucide="key-round"></i> Alterar senha';
      if (typeof lucide !== "undefined") lucide.createIcons();
      mostrarMensagem("Perfil e nova senha salvos com sucesso!", false);
    } else {
      mostrarMensagem("Perfil atualizado com sucesso!", false);
    }
  });

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
})();