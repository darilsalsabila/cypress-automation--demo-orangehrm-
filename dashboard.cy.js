import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';

const loginPage = new LoginPage();
const dashboardPage = new DashboardPage();

describe('Dashboard Feature', () => {

  beforeEach(() => {

    loginPage.visit();
    loginPage.usernameInput().type('Admin');
    loginPage.passwordInput().type('admin123');
    loginPage.loginButton().click();

    cy.intercept('GET', '/web/index.php/api/v2/dashboard/employees/time-at-work*').as('timeAtWork');
    cy.wait('@timeAtWork');

 
    dashboardPage.welcomeMessage().should('be.visible');
  });


  it('2 - Access Directory menu from dashboard', () => {
    cy.intercept('GET', '/web/index.php/api/v2/directory/employees*').as('directoryRequest');

    dashboardPage.directoryMenu().click();
    cy.wait('@directoryRequest');

    cy.url().should('include', '/directory');
  });

});


