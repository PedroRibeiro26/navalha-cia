describe('Inicializando o site Navalha & Cia', () => {
    beforeEach(() => {
        cy.visit('https://navalha-cia-wine.vercel.app/')
    })

    it('deve exibir o título principal', () => {
        cy.get('h1')
            .should('be.visible')
            .and('contain', 'CORTE DE RESPEITO.')
    })

    it('deve testar direcionamento da logo', () => {
        cy.contains('.nav-link', 'Serviços').click()
        cy.wait(2000)
        cy.get('.navbar-brand').click()
        cy.url()
        .should('include', 'index.html')
        .and('not.include', '#servicos')
    })

    it('deve ter o botão de agendamento pelo WhatsApp da HERO', () => {
        cy.contains('a', 'Agendar pelo WhatsApp')
            .should('be.visible')
            .and('have.attr', 'target', '_blank')
            .and('have.attr', 'href')
            .and('include', 'https://wa.me/5551999999999')
    })

    it('deve ir para a comanda ao clicar em Ver preços', () => {
        cy.contains('a', 'Ver preços').click()
        cy.url().should('include', '#servicos')
        cy.contains('h2', 'A COMANDA').should('be.visible')
    })

    it('deve testar direcionamento para serviços e exibir comanda', () => {
        cy.get('#servicos li')
            .first()
            .scrollIntoView()
        cy.get('#servicos li').should('be.visible')

        cy.contains('a', 'Quero o Combo')
            .scrollIntoView()
            .should('be.visible')
    })

    it('deve ter o botão do combo apontando para o WhatsApp', () => {
        cy.contains('a', 'Quero o Combo')
            .scrollIntoView()
            .should('be.visible')
            .and('have.attr', 'target', '_blank')
            .and('have.attr', 'href')
            .and('include', 'https://wa.me/5551999999999')
            .and('include', 'combo')
    })
    
    it('deve testar direcionamento para galeria', () => {
        cy.contains('.nav-link', 'Galeria').click()
        cy.url().should('include', '#galeria')

        cy.get('#galeria img')
            .should('have.length', 4)
            .first()
            .scrollIntoView()
            .should('be.visible')
            .and('have.attr', 'src', 'assets/corte1.jpg')
    })

    it('deve ir para o contato ao clicar em Contato', () => {
        cy.contains('.nav-link', 'Contato').click()
        cy.url().should('include', '#contato')
        cy.get('#contato').should('be.visible')
    })

    it('deve ter o botão de WhatsApp da chamada final', () => {
        cy.get('#final-call a')
            .scrollIntoView()
            .should('be.visible')
            .and('have.attr', 'target', '_blank')
            .and('have.attr', 'href')
            .and('include', 'https://wa.me/5551999999999')
    })
})

describe('Responsividade no celular', () => {
    beforeEach(() => {
        cy.viewport(375, 667)
        cy.visit('https://navalha-cia-wine.vercel.app/')
    })

    it('deve começar com o menu fechado', () => {
        cy.get('.navbar-toggler').should('be.visible')
        cy.contains('.nav-link', 'Serviços').should('not.be.visible')
    })

    it('deve abrir o menu ao clicar no botão', () => {
        cy.get('.navbar-toggler').click()
        cy.contains('.nav-link', 'Serviços').should('be.visible')
    })

    it('não deve ter barra de rolagem horizontal', () => {
        cy.document().then((doc) => {
            const pagina = doc.documentElement
            expect(pagina.scrollWidth).to.be.lte(pagina.clientWidth)
        })
    })
})