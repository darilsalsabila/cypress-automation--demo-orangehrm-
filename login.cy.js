import LoginPage from './pages/LoginPage';

const loginPage = new LoginPage();

describe('Login Feature with intercept', () => {
  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
    loginPage.visit();
  });

  it('1 - Login validation: empty username', () => {
    loginPage.passwordInput().type('admin123');
    loginPage.loginButton().click();

    cy.get('span.oxd-input-field-error-message')
      .should('contain.text', 'Required');
  });

  it('2 - Login validation: empty password', () => {
    loginPage.usernameInput().type('Admin');
    loginPage.loginButton().click();

    cy.get('span.oxd-input-field-error-message')
      .should('contain.text', 'Required');
  });
});
