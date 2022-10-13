describe('Products CRUD', () => {
  it('shows products heading and search box', () => {
    cy.visit('/');
    cy.contains('Products');
    cy.get('input[aria-label="Search products"]').type('desk');
  });
});
