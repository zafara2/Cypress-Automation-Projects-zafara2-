import LoginPage from '../pages/LoginPage';

describe('Charge Automation Login Functionality Test',function(){

const loginPage = new LoginPage();

    beforeEach(() => {
       cy.visit('https://master.chargeautomation.com/')
       cy.wait(4000)
    });

it('CA_LOGIN_001 Verify login with valid credentials',function()
{
    cy.fixture('users').then((usersData)=>{
         loginPage.login(usersData.validUser.username,usersData.validUser.password)
    })
    cy.wait(8000)
    cy.url().should('include','/dashboard')

})

it('CA_LOGIN_002 Verify login with invalid password', () => {

        cy.fixture('users').then((usersData)=>{
         loginPage.login(usersData.validUser.username,usersData.invalidUser.password)
    })

        loginPage.errorMessage().should('be.visible').and('contain.text','These credentials do not match our records.');
    });

it('CA_LOGIN_003 Verify login with invalid email', () => {

        cy.fixture('users').then((usersData)=>{
         loginPage.login(usersData.invalidUser.username,usersData.validUser.password)
    })

        loginPage.errorMessage().should('be.visible').and('contain.text','These credentials do not match our records.');
    });

it('CA_LOGIN_003 Verify login with invalid email', () => {

        cy.fixture('users').then((usersData)=>{
         loginPage.login(usersData.invalidUser.username,usersData.validUser.password)
    })

        loginPage.errorMessage().should('be.visible').and('contain.text','These credentials do not match our records.');
    });

it('CA_LOGIN_004 Verify login with empty username and password', () => {

        // cy.visit('https://master.chargeautomation.com/')
        // cy.wait(4000)
        loginPage.SubmitEmptyLogin()
        loginPage.usernameField().then(($input)=>{ expect($input[0].validationMessage).to.eq('Please fill out this field.');
    });
});

it.only('TC_LOGIN_006 Verify Remember Me functionality', () => {

        cy.fixture('users').then((usersData)=>{
        
        loginPage.enterUsername(usersData.validUser.username)
        loginPage.enterPassword(usersData.validUser.password)
        loginPage.checkRememberMe()
        loginPage.clickLogin()

        cy.wait(8000)
        cy.url().should('include','/dashboard')
        loginPage.clickLogOut()
    })
});
it('TC_LOGIN_007 Verify Forgot Password link', () => {

        loginPage.verifyForgotLink()
        
    })


})