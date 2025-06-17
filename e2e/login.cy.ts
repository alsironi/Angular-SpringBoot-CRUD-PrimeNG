describe('Login', () => {
  it('renders sign in form', () => {
    cy.visit('/login');
    cy.contains('Sign in');
    cy.get('input[name="username"]').type('admin');
  });
});
