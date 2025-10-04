class LoginPage {
  visit() {
    cy.visit('/');
  }

  usernameInput() {
    return cy.get('input[name="username"]');
  }

  passwordInput() {
    return cy.get('input[name="password"]');
  }

  loginButton() {
    return cy.get('button[type="submit"]');
  }

  errorAlert() {
    return cy.get('.oxd-alert-content');
  }

  forgotPasswordLink() {
    return cy.contains('Forgot your password?');
  }
}

export default LoginPage;
