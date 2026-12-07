/// <reference types="cypress" />

let token

beforeEach(() => {

    cy.geraToken('admin@biblioteca.com', 'admin123').then((tkn) => {
        token = tkn
    })
});


describe('GET - Teste de API - Gestao de usuarios', () => {


    it('Deve listar usuarios com sucesso', () => {
        cy.api({

            method: 'GET',
            url: 'users',
            headers: {
                'Authorization': token
            }
        }).should((response) => {
            expect(response.status).to.eq(200)
            expect(response.body.users).to.be.an('array')

        })
    });

    it('deve validar propiedades de um usuario', () => {
        cy.api({
            method: 'GET',
            url: 'users',
            headers: { 'Authorization': token }
        }).should((response) => {
            expect(response.status).to.eq(200)
            expect(response.body.users[0]).to.have.property('id')
            expect(response.body.users[0]).to.have.property('name')
            expect(response.body.users[0]).to.have.property('email')
        });
    });
    it('Deve listar usuario com sucesso buscando por ID', () => {
        cy.api({
            method: 'GET',
            url: 'users/1',
            headers: { 'Authorization': token }
        }).should((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('id')
            expect(response.body).to.have.property('name')
            expect(response.body).to.have.property('email')
        })
    });
    it('Deve listar usuario com sucesso usando filtros - Parametros', () => {
        cy.api({
            method: 'GET',
            url: 'users',
            headers: { 'Authorization': token },
            qs: {
                page: 1,
                limit: 20,
                search: 'Usuario'
            }

        }).should((response) => {
            expect(response.status).to.eq(200)

        })
    });
});

describe(' POST - Teste de API - Gestao de usuarios', () => {
    it('Deve Cadastrar usuario com sucesso', () => {
        let email = `jov${Date.now()}@email.com`
        cy.api({
            method: 'POST',
            url: 'users',
            body: {
                "name": "Maria Santos",
                "email": email,
                "password": "senha123"
            }
        }).should((response) => {
            expect(response.status).to.eq(201)
            expect(response.body.message).to.eq('Usuário criado com sucesso.')
        })
    });


    it('Deve criar usuario com sucesso usando com email invalido - Body', () => {
        cy.api({
            method: 'POST',
            url: 'users',
            body: {
                "name": "Maria Santos",
                "email": "jovniemail.com",
                "password": "senha123"
            },
            failOnStatusCode: false
        }).should((response) => {
            expect(response.status).to.eq(400)
            expect(response.body.message).to.eq('Formato de email inválido.')
        })
    });
});

describe(' PUT - Teste de API - Gestao de usuarios', () => {

    it('Deve atualizar usuario com sucesso', () => {
        cy.api({
            method: 'PUT',
            url: 'users/1',
            headers: { 'Authorization': token },
            body: {
                "name": "Maria Santos",
                "email": "jovaniNovo@email.com",
                "password": "senha123"
            }
        }).should((response) => {
            expect(response.status).to.eq(200)
            expect(response.body.message).to.eq('Usuário atualizado com sucesso.')
        })
    });
    it('Deve atualizar usuario com sucesso - De forma Dinamica', () => {
        let email = `jov${Date.now()}@email.com`
        cy.cadastrarUsuario('Jovanni Silva', email, 'senha123').then((userId) => {
            cy.api({
                method: 'PUT',
                url: "users/" + userId,
                headers: { 'Authorization': token },
                body: {
                    "name": "Jovanni Silva",
                    "email": email,
                    "password": "senha123"
                }
            }).should((response) => {
                expect(response.status).to.eq(200)
                expect(response.body.message).to.eq('Usuário atualizado com sucesso.')
            })
        })
    });
});

describe(' DELETE - Teste de API - Gestao de usuarios', () => {
    it('Deve excluir usuario com sucesso', () => {
        cy.api({
            method: 'DELETE',
            url: 'users/1',
            headers: { 'Authorization': token }
        }).should((response) => {
            expect(response.status).to.eq(200)
            expect(response.body.message).to.eq('Usuário removido com sucesso.')
        })
    });

    it.only('deve excluir um usuario com sucesso - De forma Dinamica', () => {
        let email = `jov${Date.now()}@email.com`
        cy.cadastrarUsuario('Jovanni Silva', email, 'senha123').then((userId) => {
            cy.api({
                method: 'DELETE',
                url: `users/${userId}`,
                headers: { 'Authorization': token }
            }).should((response) => {
                expect(response.status).to.eq(200)
                expect(response.body.message).to.eq('Usuário removido com sucesso.')
            })
        })
    });
});
