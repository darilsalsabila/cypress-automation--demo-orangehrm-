export default class DashboardPage {
  directoryMenu() {
    return cy.get('a[href="/web/index.php/directory/viewDirectory"]');
  }

  welcomeMessage() {
    return cy.get('.oxd-topbar-header-breadcrumb > h6'); 
  }

}

