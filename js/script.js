
const API_URL = "https://portfolio-api-1lnr.onrender.com/api";

function textoSeguro(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
}

function criarCartao(atividade) {
    const card = document.createElement("article");
    card.className = "activity-card";

const arquivo = atividade.arquivo_url
    ? `https://portfolio-api-1lnr.onrender.com${atividade.arquivo_url}`
    : null;

    card.innerHTML = `
        <div class="activity-meta">
            ${textoSeguro(atividade.tipo_registro)}
            • ${textoSeguro(atividade.area?.nome)}
            ${atividade.bimestre ? `• ${atividade.bimestre}º bimestre` : ""}
        </div>

        <h3>${textoSeguro(atividade.titulo)}</h3>

        <p class="activity-content">
            ${textoSeguro(atividade.conteudo_texto)}
        </p>

        ${arquivo ? `
            <a class="file-link" href="${arquivo}" target="_blank">
                Abrir arquivo anexado ↗
            </a>
        ` : ""}
    `;

    return card;
}

async function carregarPortfolio() {
    const instituicao = document.body.dataset.portfolio;

    try {
        const resposta = await fetch(`${API_URL}/atividades`);

        if (!resposta.ok) {
            throw new Error("Erro ao consultar atividades.");
        }

        const atividades = await resposta.json();

        const atividadesDaInstituicao = atividades.filter(
            atividade =>
                atividade.instituicao === instituicao &&
                atividade.secao?.instituicao === instituicao
        );

        document.querySelectorAll("[data-section]").forEach(container => {
            const nomeSecao = container.dataset.section;

            const registros = atividadesDaInstituicao.filter(
                atividade => atividade.secao?.nome === nomeSecao
            );

            container.replaceChildren();

            if (registros.length === 0) {
                container.innerHTML = `
                    <p class="empty-state">
                        Nenhum registro publicado nesta seção ainda.
                    </p>
                `;
                return;
            }

            registros.forEach(atividade => {
                container.appendChild(criarCartao(atividade));
            });
        });

    } catch (erro) {
        console.error(erro);

        document.querySelectorAll("[data-section]").forEach(container => {
            container.innerHTML = `
                <p class="empty-state">
                    Não foi possível carregar os registros.
                </p>
            `;
        });
    }
}

document.addEventListener("DOMContentLoaded", carregarPortfolio);
