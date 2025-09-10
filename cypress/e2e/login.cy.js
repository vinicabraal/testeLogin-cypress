describe('Página de Login', () => {
  beforeEach(() => {
    // usa baseUrl do cypress.config.js
    cy.visit('/');
  });

  it('Login com sucesso', () => {
    cy.get('#username').type('teste@teste.com');
    cy.get('#password').type('123456');
    cy.get('#loginButton').click();
    cy.get('#loginMessage').should('contain', 'Login realizado com sucesso!');
  });

  it('Login inválido', () => {
    cy.get('#username').type('teste');
    cy.get('#password').type('senhaerrada');
    cy.get('#loginButton').click();
    cy.get('#loginMessage').should('contain', 'Usuário ou senha inválidos!');
  });
});