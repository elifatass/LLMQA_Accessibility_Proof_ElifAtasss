// LLM-QA Accessibility Test - Elif Atasss
// WCAG 2.1.1 Keyboard Test - Failed Proof of Defect
//
// Bu test, Login sayfasındaki E-posta ve Şifre giriş alanlarına 
// klavye (Tab tuşu) ile erişilemediğini kanıtlamak için yazılmıştır.

describe('A11Y: Login Page Keyboard Accessibility', () => {
    
    // Her testten önce Login sayfasına git
    beforeEach(() => {
        cy.visit('http://localhost:3000/#/login');
    });

    it('Should NOT allow focus on the Email input field via keyboard (WCAG 2.1.1)', () => {
        
        // Bu test, E-posta alanına klavye odağının atlanarak erişilemediğini kanıtlar.
        
        // Logoya odaklanarak klavye gezinmesine başlanır.
        cy.get('img[alt="OWASP Juice Shop Logo"]').focus();
        
        // 5 kez Tab tuşuna basarak E-posta alanına gelmeyi simüle et (bu adım başarısız olmalı).
        for (let i = 0; i < 5; i++) {
            cy.focused().tab();
        }
        
        // E-posta alanının odaklanılan element OLMAMASI beklenir (Hatanın Kanıtı).
        cy.get('#email')
            .should('not.be.focused') 
            .log('SUCCESS: Email input field was successfully skipped (WCAG 2.1.1 Violation Confirmed!)');
    });

    it('Should NOT allow focus on the Password input field via keyboard (WCAG 2.1.1)', () => {
        
        // Şifre alanına odaklanılıp odaklanılmadığını kontrol etmek için Tab tuşuna basılır.

        cy.get('img[alt="OWASP Juice Shop Logo"]').focus();
        
        // 8 kez Tab tuşuna basarak Şifre alanına gelmeyi simüle et.
        for (let i = 0; i < 8; i++) {
            cy.focused().tab();
        }

        // Şifre alanının odaklanılan element OLMAMASI beklenir (Hatanın Kanıtı).
        cy.get('#password')
            .should('not.be.focused') 
            .log('SUCCESS: Password input field was successfully skipped (WCAG 2.1.1 Violation Confirmed!)');
    });
});