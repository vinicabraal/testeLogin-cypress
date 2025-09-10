document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();
  
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const message = document.getElementById("loginMessage");
  
    // Simulação de login (para teste no Cypress)
    if (username === "teste@teste.com" && password === "123456") {
      message.textContent = "Login realizado com sucesso!";
      message.className = "text-success";
    } else {
      message.textContent = "Usuário ou senha inválidos!";
      message.className = "text-danger";
    }
  });