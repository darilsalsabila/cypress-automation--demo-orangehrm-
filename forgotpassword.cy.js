import ForgotPasswordPage from './pages/ForgotPassword';
import LoginPage from './pages/LoginPage';

const loginPage = new LoginPage();
const forgotPage = new ForgotPasswordPage();

describe('Forgot Password Feature with intercept', () => {

  beforeEach(() => {
    loginPage.visit();
    loginPage.forgotPasswordLink().click();
  });

  it('1 - Forgot password with empty username shows validation', () => {
    forgotPage.submitButton().click();
    forgotPage.errorMessage().should('contain.text', 'Required');
  });

});
