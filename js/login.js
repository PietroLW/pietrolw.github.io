const API_URL = "https://portfolio-api-1lnr.onrender.com/api";

document.getElementById("login-form").addEventListener("submit", async evento => {
  evento.preventDefault();
  const form = evento.currentTarget;
  const mensagem = document.getElementById("login-message");
  const dados = Object.fromEntries(new FormData(form).entries());

  try {
    const resposta = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados)
    });
    const resultado = await resposta.json();
    if (!resposta.ok) throw new Error(resultado.mensagem || "Não foi possível entrar.");
    sessionStorage.setItem("portfolio_token", resultado.token);
    window.location.href = "admin.html";
  } catch (erro) {
    mensagem.textContent = erro.message;
  }
});
