/// <reference types='cypress'/>

describe('Testes para as edições de um contato', () => {
    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })

    it('Deve incluir um contato', () => {
        cy.get('input[type="text"]').type('Igor Oliveira')
        cy.get('input[type="email"]').type('igor.oliveira@gmail.com')
        cy.get('input[type="tel"]').type('13 98857-0585')
        cy.get('.adicionar').click()
        cy.contains('Igor Oliveira').should('be.visible')
    })

    it('Deve alterar os dados do contato', () => {
        cy.get('.edit').first().click()
        cy.get('input[type="text"]').type(' Silva')
        cy.get('input[type="email"]').type('.br')
        cy.get('.alterar').click()
    })
    it('Deve remover um contato', () => {
        cy.get('.delete').first().click()
    })
})