# 👩‍💻 LLM-QA Accessibility Proof - Elif Atas

Bu depo, LLM-QA projesi kapsamında gerçekleştirilen **Erişilebilirlik Testi Deneyi**'nin (Task #5) sonuçlarını ve otomasyon kanıt kodunu barındırmaktadır.

## 🎯 Proje Hedefi (WCAG 2.1.1 İhlali Kanıtı)

Bu deneyin temel amacı, **OWASP Juice Shop** uygulamasının **Login** sayfasında bulunan kritik bir erişilebilirlik ihlalini (WCAG 2.1.1 Keyboard) otomatik bir test ile kanıtlamaktır.

### 🐛 Tespit Edilen Defekt

* **Defekt:** Kullanıcılar, `Tab` tuşuyla gezinirken E-posta ve Şifre giriş alanlarına klavye odağını getirememektedir.
* **WCAG Kriteri:** WCAG 2.1 Başarı Kriteri 2.1.1 - Klavye (Keyboard).
* **Sonuç:** Kritik form alanları, yalnızca klavye kullanan kullanıcılar için erişilemez durumdadır.

## 🛠️ Kurulum ve Çalıştırma

### Gereksinimler

* [OWASP Juice Shop](https://github.com/owasp/juice-shop) projesinin yerel olarak çalışıyor olması (genellikle `http://localhost:3000` adresinde).
* Node.js ve Cypress (Node.js projesi olarak).

### Testi Çalıştırma

Bu depodaki `accessibility_test.js` dosyası, **Cypress** kullanılarak yazılmıştır.

1.  Juice Shop uygulamasının çalıştığından emin olun.
2.  Cypress testlerini çalıştırmak için komut satırında (Terminal/CMD) şu komutu kullanın:
    ```bash
    npx cypress run --spec "cypress/integration/accessibility_test.js"
    ```
    *(Not: Eğer dosyanız başka bir klasördeyse yolu düzeltiniz.)*

## ⚙️ Test Mantığı (Scrum Master Güncellemesi)

Test kodu, Scrum Master Ali Bey'in geri bildirimi doğrultusunda **Liste Karşılaştırması** metodunu kullanacak şekilde güncellenmiştir:

1.  **Golden List (Beklenen Öğeler):** Klavye odağının gelmesi gereken tüm etkileşimli öğelerin ID'leri manuel olarak tanımlanmıştır.
2.  **Actual List (Gerçekleşen Öğeler):** Test çalışırken, `Tab` tuşuna her basıldığında odaklanan öğelerin ID'leri sırasıyla kaydedilir.
3.  **Assertion (Kanıtlama):** Golden List'te olup Actual List'te olmayan öğeler ("email", "password") tespit edilerek testin **başarısız olması** (yani defektin varlığı) kanıtlanır.

## 🔗 İlgili Bağlantılar

* **Detaylı Rapor (Implementation Log):** [Accessibility_ElifAtasss_Implementation.md](https://github.com/Firat-Kalite-Guvencesi/Management/blob/main/Reports/Experimental-Implementation/Accessibility_ElifAtasss_Implementation.md)
* **Hedef WCAG Kriteri:** [WCAG 2.1 Quick Reference - 2.1.1 Keyboard](https://www.w3.org/WAI/WCAG21/Understanding/keyboard.html)
