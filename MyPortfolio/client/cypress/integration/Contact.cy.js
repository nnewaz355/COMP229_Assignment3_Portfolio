describe("Contact", () => {
  it("tests Contact", () => {
    cy.viewport(1512, 697);
    cy.visit("http://localhost:5173/contact");
    cy.get("#_r_a_").click();
    cy.get("#_r_a_").type("John");
    cy.get("#_r_b_").click();
    cy.get("#_r_b_").type("Johnson");
    cy.get("#_r_c_").click();
    cy.get("#_r_c_").type("jjohnson@");
    cy.get("#_r_c_").type("jjohnson@example.com");
    cy.get("#root > div > div button").click();
  });
});
//# recorderSourceMap=BCBDBEBFBGBHBIBJBKAKBLBMA
