

describe("tela de login ",function (){
    beforeEach(function(){
        cy.visit("https://kaiquecovo.github.io/pagina-para-teste-e2e")
    })

    it('Deve fazer o login com sucesso ',function(){
        cy.get('#username').type("admin")
        cy.get("#password").type("1234")

        cy.get("button").click()

        cy.url().should("include","sucesso.html")

        cy.contains("Você logou com sucesso!").should("be.visible")
    })
     it('Deve falahar o login  ',function(){
        cy.get('#username').type("usuario_errado")
        cy.get("#password").type("Senha_errado")
    

        cy.get("button").click()

        cy.url().should("include","sucesso.html")

        cy.get("#errorMessage").should("Usuário ou senha incorretos!","be.visible")
    })
})