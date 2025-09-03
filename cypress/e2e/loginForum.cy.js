describe("Tela de Login", function () {
  beforeEach(function () {
    cy.visit("https://www.hipertrofia.org/forum")
  })

  it("Deve fazer o login com sucesso", function () {
     cy.get('#elUserSignIn').click()

    cy.get('#login_popup_email').type('marcela-barreira@tuamaeaquelaursa.com')
    cy.get("#login_popup_password").type("~9E;E9=+U;$g_r")

   cy.get('button[type="submit"]').click()
   cy.url().should("include","/forum/?_fromLogin=1")
   
    

    // Valida redirecionamento e mensagem
    cy.url().should("include", "sucesso.html")
    cy.contains("Você logou com sucesso!").should("be.visible")
  })

  
})
