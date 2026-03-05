class LoginPage {

    // Locators
    usernameField() {
        return cy.get('#email');   // update selector if different
    }

    passwordField() {
        return cy.get('#password');   // update selector if different
    }

    loginButton() {
        return cy.get('.btn');
    }
    rememberMeField()
    {
        return cy.get('#rememberMe');
    }

    errorMessage() {
        return cy.get('.invalid-feedback');  // update according to your app
    }

    // Actions
    enterUsername(username) {
        this.usernameField().clear().type(username);
    }

    enterPassword(password) {
        this.passwordField().clear().type(password);
    }

    clickLogin() {
        this.loginButton().click();
    }

    login(username, password) {
        this.enterUsername(username);
        this.enterPassword(password);
        this.clickLogin();
    }
    SubmitEmptyLogin()
    {
        this.clickLogin()
    }
    checkRememberMe()
    {
        this.rememberMeField().check();
    }
    verifyForgotLink()
    {
        cy.get('.login-page__forgot-link').click()
        cy.url().should('include','/password-reset')
    }
    clickLogOut()
    {
        cy.get('#dropdownMenuButton').click()
        cy.get('.dropdown-menu > .text-danger').click()
    }
}

export default LoginPage;