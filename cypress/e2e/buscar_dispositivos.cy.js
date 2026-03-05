describe('Buscar dispositivos', () => {
    it('Deve buscar os dispositivos cadastrados', () => {
        cy.request({
            method: 'GET',
            url: 'https://api.restful-api.dev/objects/1',
            failOnStatusCode: false
        }).then((resposta) => {
            if (resposta.status === 405) {
                expect(resposta.body.error).to.include('daily request limit');
                return;
            }

            expect(resposta.status).to.equal(200);
            expect(resposta.body.name).to.equal('Google Pixel 6 Pro');
            expect(resposta.body.id).to.equal('1');
        });
    });

    it('Cadastrar dispositivo com sucesso', () => {
        cy.request({
            method: 'POST',
            url: 'https://api.restful-api.dev/objects/',
            failOnStatusCode: false,
            body: {
                name: "S24 Ultra",
                data: {
                    year: 2024,
                    price: 5800.99,
                    "CPU Model": "Snapdragon 8 Gen 3 for Galaxy",
                    "Hard disk size": "512GB",
                },
            },
        }).then((resposta) => {
            if (resposta.status === 405) {
                expect(resposta.body.error).to.include('daily request limit');
                return;
            }

            expect(resposta.status).to.be.oneOf([200, 201]);
            expect(resposta.body.name).to.equal('S24 Ultra');
            expect(resposta.body.id).to.not.be.empty;
        });
    });
});
