describe("Funcionalidade: Administrar Reservas de livros", () => {
  beforeEach(() => {
    cy.loginApp(Cypress.env("USER_EMAIL"), Cypress.env("USER_SENHA"));
    //cy.loginToken(Cypress.env('TOKEN_COMUM'))
  });

  it("Deve exibir as reservas via intercept", () => {
    cy.fixture("reservas").then((dadosReserva) => {
      cy.intercept("GET", "api/reservations", {
        statusCode: 200,
        body: dadosReserva,
      }).as("listarReservas");
      cy.visit("dashboard.html");
      cy.wait("@listarReservas");
      cy.contains("Novo livro Marina").should("be.visible");
      cy.contains("Novo livro com boas práticas Marina").should("be.visible");
      cy.contains("O Morro dos Ventos Uivantes").should("be.visible");
    });
  });
  
   it("Deve simular erro ao listar reservas", () => {
    cy.intercept("GET", "api/reservations", {
      statusCode: 500,
      body: {
        error: "Erro interno do servidor",
      },
    }).as("erroReservas");
    cy.visit("dashboard.html");
    cy.wait("@erroReservas");
    cy.get("body").should('contain', 'Erro ao carregar informações');
  });

  it("Deve validar a resposta da API de reservas", () => {
    cy.fixture("reservas").then((dadosReserva) => {
      cy.intercept("GET", "api/reservations", {
        statusCode: 200,
        body: dadosReserva,
      }).as("listarReservas");
      cy.visit("dashboard.html");
      cy.wait("@listarReservas");
      cy.contains("Novo livro Marina").should("be.visible");
    });
  });
});
