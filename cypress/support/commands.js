Cypress.Commands.add('login',(username,password)=>{

//cy.visit('https://www.saucedemo.com')
cy.get('#email').type(username)
cy.get('#password').type(password)
cy.get('.btn').click()


})