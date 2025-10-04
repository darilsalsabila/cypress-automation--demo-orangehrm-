export default class ForgotPasswordPage {
  emailInput() {
    return cy.get('input[name="username"]');
  }

  submitButton() {
    return cy.get('button[type="submit"]');
  }

  confirmation() {
    return cy.get('.oxd-text--toast-message');
  }

  errorMessage() {
    return cy.get('span.oxd-input-field-error-message'); 
  }
}
