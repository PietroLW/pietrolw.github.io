const API_URL = "https://portfolio-api-1lnr.onrender.com/api";
const token = sessionStorage.getItem("portfolio_token");

const form = document.getElementById("activity-form");
const mensagem = document.getElementById("admin-message");
const lista = document.getElementById("admin-activity-list");

const secoes = {
  SESI: [
    ["Quem Sou Eu?", 1], ["Fundamentos Teóricos", 2],
    ["Participação em Sala de Aula", 3], ["Projetos e Trabalhos Desenvolvidos", 4],
    ["Reflexão Crítica", 5], ["Conexões Interdisciplinares", 6],
    ["Aprendizados da Escola para a Vida?", 7]
  ],
  SENAI: [
    ["Projetos", 1], ["Códigos", 2], ["Registros Fotográficos", 3],
    ["Vídeos", 4], ["Relatórios Técnicos", 5], ["Aprendizagens", 6],
    ["Competências", 7], ["Autoavaliação", 8]
  ]
};

function escapeHtml(valor) {
  return String(valor ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[c]);
}

function cabecalhos() {
  return { Authorization: `Bearer ${token}` };
}

function obterLista(json) {
  if (Array.isArray(json)) return json;
  return json?.atividades || json?.dados || json?.rows || [];
}

function preencherSecoes() {
  const instituicao = form.elements.instituicao.value;
  const select = form.elements.secao_id;
  select.innerHTML = '<option value="">Selecione a seção (opcional)</option>' +
    secoes[instituicao].map(([nome, id]) => `<option value="${id}">${nome} (ID sugerido ${id})</option>`).join("");
}
form.elements.instituicao.addEventListener("change", preencherSecoes);
preencherSecoes();

function limparFormulario() {
  form.reset();
  form.elements.id.value = "";
  form.elements.secao_id_manual.value = "";
  document.getElementById("form-title").textContent = "Nova atividade";
  preencherSecoes();
}
document.getElementById("cancel-edit").addEventListener("click", limparFormulario);

async function carregarAtividades() {
  try {
    const resposta = await fetch(`${API_URL}/atividades`);
    if (!resposta.ok) throw new Error("Falha ao consultar atividades.");
    const atividades = obterLista(await resposta.json());
    lista.replaceChildren();
    if (!atividades.length) {
      lista.innerHTML = '<p class="empty-state">Nenhuma atividade cadastrada.</p>';
      return;
    }
    atividades.forEach(item => {
      const card = document.createElement("article");
      card.className = "activity-card admin-card";
      card.innerHTML = `
        <div><div class="activity-meta">ID ${escapeHtml(item.id)} • Seção ${escapeHtml(item.secao_id)} • Área ${escapeHtml(item.area_id)}</div>
        <h3>${escapeHtml(item.titulo)}</h3><p>${escapeHtml(item.conteudo_texto || "")}</p></div>
        <div class="admin-actions">
          <button type="button" data-edit="${escapeHtml(item.id)}">Editar</button>
          <button type="button" class="button-danger" data-delete="${escapeHtml(item.id)}">Excluir</button>
        </div>`;
      lista.appendChild(card);
    });
  } catch (erro) {
    mensagem.textContent = erro.message;
  }
}

form.addEventListener("submit", async evento => {
  evento.preventDefault();
  mensagem.textContent = "";
  const dados = new FormData(form);
  const id = dados.get("id");
  const secaoId = dados.get("secao_id_manual") || dados.get("secao_id");
  dados.delete("id");
  dados.delete("secao_id_manual");
  dados.set("secao_id", secaoId);

  if (!secaoId) {
    mensagem.textContent = "Informe o ID real da seção cadastrado no banco.";
    return;
  }
  if (!dados.get("bimestre")) dados.delete("bimestre");
  if (!dados.get("arquivo")?.name) dados.delete("arquivo");

  try {
    const resposta = await fetch(`${API_URL}/atividades${id ? `/${id}` : ""}`, {
      method: id ? "PUT" : "POST",
      headers: cabecalhos(),
      body: dados
    });
    const resultado = await resposta.json().catch(() => ({}));
    if (!resposta.ok) throw new Error(resultado.mensagem || `Erro HTTP ${resposta.status}`);
    mensagem.textContent = resultado.mensagem || "Atividade salva com sucesso.";
    limparFormulario();
    carregarAtividades();
  } catch (erro) {
    mensagem.textContent = erro.message;
  }
});

lista.addEventListener("click", async evento => {
  const botaoEditar = evento.target.closest("[data-edit]");
  const botaoExcluir = evento.target.closest("[data-delete]");
  if (botaoEditar) {
    const id = botaoEditar.dataset.edit;
    try {
      const resposta = await fetch(`${API_URL}/atividades/${id}`);
      const json = await resposta.json();
      const item = json.atividade || json;
      form.elements.id.value = item.id;
      form.elements.instituicao.value = item.instituicao || "SESI";
      preencherSecoes();
      form.elements.secao_id_manual.value = item.secao_id || "";
      form.elements.area_id.value = item.area_id || "";
      form.elements.bimestre.value = item.bimestre || "";
      form.elements.titulo.value = item.titulo || "";
      form.elements.tipo_registro.value = item.tipo_registro || "texto";
      form.elements.conteudo_texto.value = item.conteudo_texto || "";
      document.getElementById("form-title").textContent = `Editando atividade #${id}`;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (erro) {
      mensagem.textContent = "Não foi possível carregar essa atividade para edição.";
    }
  }
  if (botaoExcluir) {
    const id = botaoExcluir.dataset.delete;
    if (!confirm(`Excluir a atividade ${id}?`)) return;
    try {
      const resposta = await fetch(`${API_URL}/atividades/${id}`, {
        method: "DELETE", headers: cabecalhos()
      });
      const resultado = await resposta.json().catch(() => ({}));
      if (!resposta.ok) throw new Error(resultado.mensagem || "Falha ao excluir.");
      mensagem.textContent = resultado.mensagem || "Atividade excluída.";
      carregarAtividades();
    } catch (erro) {
      mensagem.textContent = erro.message;
    }
  }
});

document.getElementById("refresh-button").addEventListener("click", carregarAtividades);
document.getElementById("logout-button").addEventListener("click", () => {
  sessionStorage.removeItem("portfolio_token");
  window.location.href = "login.html";
});

if (!token) {
  window.location.replace("login.html");
} else {
  carregarAtividades();
}
