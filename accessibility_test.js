// LLM-QA Accessibility Test - Elif Atasss
// WCAG 2.1.1 Keyboard Test - Failed Proof of Defect
// GÜNCELLEME: Scrum Master (Ali Bey) isteği üzerine Liste Karşılaştırma Mantığı eklendi.

describe('A11Y: Login Page Keyboard Accessibility - List Comparison Test', () => {

    beforeEach(() => {
        // Testten önce OWASP Juice Shop Login sayfasına git
        cy.visit('http://localhost:3000/#/login');
        // Sayfanın yüklenmesi için kısa bir bekleme (opsiyonel ama önerilir)
        cy.wait(500); 
    });

    it('Should detect skipped interactive elements during Tab navigation (WCAG 2.1.1 Violation)', () => {

        // ----------------------------------------------------
        // 1. Beklenen Erişilebilir Öğeler Listesi (GOLDEN LIST)
        // Login sayfasında klavye ile erişilmesi GEREKEN öğelerin ID'leri.
        const EXPECTED_FOCUS_ELEMENTS = [
            'app-navbar-logo',     // Uygulama Logosu
            'language-menu',       // Dil Seçim Butonu
            'help-button',         // Yardım Butonu
            'search-button',       // Arama Butonu
            'basket-button',       // Sepet Butonu
            'hamburger-menu',      // Menü (Sol Üst)
            // Ana İçerik
            'email',               // E-posta Inputu (Defekt Hedefi: Atlanmalı)
            'password',            // Şifre Inputu (Defekt Hedefi: Atlanmalı)
            'rememberMe',          // Beni Hatırla Checkbox'ı
            'loginButton',         // Giriş Butonu
            'forgot-password-link',// Şifremi Unuttum Linki
            'registerButton'       // Yeni Kullanıcı Kayıt Butonu
        ];
        
        // ----------------------------------------------------
        // 2. Gerçekleşen Odak Öğeleri Listesi (ACTUAL LIST)
        let actualFocusedElements = [];
        let maxTabs = 20; // Sonsuz döngüden kaçınmak için Tab basma limiti
        let focusReachedEnd = false;

        // Klavyeden gezinmeye başlamak için ilk odaklanılabilir elemente odaklan
        // Genellikle logo gibi bir başlangıç noktası seçilir.
        cy.get('app-navbar-logo').first().focus().as('currentFocus');
        
        // Tab ile gezinmeyi simüle eden döngü
        for (let i = 0; i < maxTabs && !focusReachedEnd; i++) {
            
            // Odaklanan elementin ID veya tag adını al
            cy.get(':focus').then(($el) => {
                const elementId = $el.attr('id') || $el.prop('tagName').toLowerCase();
                
                // Odak, gezintinin bittiğini (tekrar başa döndüğünü) gösteriyorsa dur
                if (elementId === 'app-navbar-logo' && i > 0) {
                    focusReachedEnd = true;
                    return; 
                }

                // Sadece ID'si olan veya klavye ile etkileşimli olması beklenen elementleri kaydet
                if ($el.attr('id') || $el.is('button') || $el.is('input') || $el.is('a') || $el.is('div[tabindex="0"]')) {
                    // Odak sırasını koruyarak listeye ekle
                    if (actualFocusedElements.length === 0 || actualFocusedElements[actualFocusedElements.length - 1] !== elementId) {
                        actualFocusedElements.push(elementId);
                    }
                }
                
                // Bir sonraki Tab'a bas
                cy.wrap($el).tab();
            });
        }
        
        // ----------------------------------------------------
        // 3. Karşılaştırma ve İhlali Belirleme
        
        // Asenkron işlemlerin bitmesini bekleyip listeleri karşılaştır
        cy.wait(1000).then(() => {
            
            // Gerçekleşen listedeki benzersiz ID'leri Set olarak al
            const actualIdsSet = new Set(actualFocusedElements.filter(id => id.length > 0));
            
            let skippedElements = [];
            
            // Beklenen listedeki her öğeyi gerçekleşen listede ara
            EXPECTED_FOCUS_ELEMENTS.forEach(expectedId => {
                if (!actualIdsSet.has(expectedId)) {
                    skippedElements.push(expectedId);
                }
            });

            // ----------------------------------------------------
            // Hata İddiası (Assertion) ve Raporlama
            
            // Testin başarılı sayılması için ATLANAN elementler listesinin boş OLMAMASI beklenir (Çünkü hata kanıtlamaya çalışıyoruz).
            expect(skippedElements.length).to.be.greaterThan(0, 
                `TEST BAŞARISIZ! (Hata Kanıtlanamadı): ${skippedElements.length} adet element atlandı. 
                 Atlanmasını beklediğimiz elementler listeye erişmiş olabilir.`);

            // Özellikle hedeflenen Email ve Password alanlarının atlandığını kontrol et
            expect(skippedElements).to.include('email', 'Hata: Email alanı atlanmış olmalı (WCAG 2.1.1 ihlali kanıtlandı).');
            expect(skippedElements).to.include('password', 'Hata: Şifre alanı atlanmış olmalı (WCAG 2.1.1 ihlali kanıtlandı).');
            
            // Konsola detaylı raporlama çıktısı
            cy.log(`--- Test Sonucu: WCAG 2.1.1 Klavye Erişilebilirliği ---`);
            cy.log(`Beklenen Erişilebilir Öğeler (Golden List): ${EXPECTED_FOCUS_ELEMENTS.length}`);
            cy.log(`Gerçekleşen Erişilebilir Öğeler (Actual List): ${actualIdsSet.size}`);
            cy.log(`ATLANAN ÖĞELER (VIOLATION): ${skippedElements.length} adet`);
            cy.log(`Atlanan Elementler Listesi: ${skippedElements.join(', ')}`);
        });
    });
});
