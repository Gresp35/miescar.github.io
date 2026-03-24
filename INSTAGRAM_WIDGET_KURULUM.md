# Instagram Widget Kurulum Rehberi

Bu rehber, sitenize otomatik Instagram feed eklemek için adım adım talimatlar içerir.

## Seçenek 1: EmbedSocial (ÖNERİLEN - ÜCRETSİZ)

### Adımlar:

1. **Hesap Oluşturun**
   - https://embedsocial.com/products/embedfeed/ adresine gidin
   - "Start Free Trial" butonuna tıklayın
   - Email ile ücretsiz hesap oluşturun

2. **Instagram Hesabınızı Bağlayın**
   - Dashboard'da "Connect Instagram" seçeneğine tıklayın
   - @mies_car hesabınızla giriş yapın ve izin verin

3. **Widget Oluşturun**
   - "Create New Feed" butonuna tıklayın
   - Instagram feed tipini seçin
   - Görünüm ayarlarını yapın:
     - Layout: Grid
     - Columns: 3
     - Posts to show: 6
     - Show likes/comments: Açık

4. **Widget Kodunu Alın**
   - "Get Code" butonuna tıklayın
   - Çıkan kodu kopyalayın (şuna benzer):
   ```html
   <div class="embedsocial-hashtag" data-ref="abc123def456"></div>
   <script>(function(d, s, id){var js; if (d.getElementById(id)) {return;} js = d.createElement(s); js.id = id; js.src = "https://embedsocial.com/cdn/ht.js"; d.getElementsByTagName("head")[0].appendChild(js);}(document, "script", "EmbedSocialHashtagScript"));</script>
   ```

5. **Kodu Projeye Ekleyin**
   - `client/src/components/InstagramFeed.tsx` dosyasını açın
   - 18. satırdaki `EMBED_CODE` değişkenine widget kodunu yapıştırın:
   ```typescript
   const EMBED_CODE = `
   <div class="embedsocial-hashtag" data-ref="SIZIN_KODUNUZ"></div>
   `;
   ```

6. **Kaydet ve Test Edin**
   - Dosyayı kaydedin
   - Tarayıcıda sayfayı yenileyin
   - Instagram postlarınız otomatik olarak görünecek!

---

## Seçenek 2: Behold (ÜCRETSİZ ALTERNATİF)

### Adımlar:

1. **Hesap Oluşturun**
   - https://behold.so/ adresine gidin
   - "Get Started Free" tıklayın

2. **Instagram Bağlayın**
   - Instagram hesabınızı bağlayın (@mies_car)

3. **Feed Oluşturun**
   - "Create Feed" butonuna tıklayın
   - Grid layout seçin
   - 6 post göster

4. **Embed Kodunu Alın**
   - "Embed" sekmesine gidin
   - Kodu kopyalayın

5. **Projeye Ekleyin**
   - `client/src/components/InstagramFeed.tsx` dosyasında
   - `EMBED_CODE` değişkenine yapıştırın

---

## Seçenek 3: Manuel Güncelleme (ÜCRETSİZ - WIDGET YOK)

Eğer widget servisi kullanmak istemiyorsanız, postları manuel olarak ekleyebilirsiniz:

1. **Instagram'dan Post Bilgilerini Alın**
   - Instagram'da bir postunuzu açın
   - Görsele sağ tıklayın → "Resim Adresini Kopyala"
   - Post linkini kopyalayın
   - Beğeni ve yorum sayılarını not edin

2. **Kodu Güncelleyin**
   - `client/src/components/InstagramFeed.tsx` dosyasını açın
   - `MANUAL_POSTS` dizisini güncelleyin:
   ```typescript
   const MANUAL_POSTS = [
     {
       id: "1",
       image: "INSTAGRAM_GORSEL_URL",
       url: "https://www.instagram.com/p/POST_ID/",
       likes: 245,
       comments: 18,
     },
     // ... diğer postlar
   ];
   ```

---

## Önerilen Çözüm

**EmbedSocial** kullanmanızı öneriyorum çünkü:
- ✅ Tamamen ücretsiz (6 posta kadar)
- ✅ Otomatik güncelleme (yeni post attığınızda otomatik görünür)
- ✅ Beğeni ve yorum sayıları otomatik
- ✅ Kolay kurulum (5 dakika)
- ✅ Responsive tasarım

---

## Sorun Giderme

### Widget görünmüyor
- Tarayıcı console'unu açın (F12)
- Hata mesajı var mı kontrol edin
- Widget kodunun doğru yapıştırıldığından emin olun

### Postlar güncellenmiyor
- EmbedSocial dashboard'da "Refresh Feed" butonuna tıklayın
- Cache temizleyin (Ctrl+Shift+R)

### Stil sorunları
- `client/src/components/InstagramFeed.tsx` dosyasındaki `<style>` bölümünü düzenleyin

---

## İletişim

Kurulumda sorun yaşarsanız, EmbedSocial support ekibine yazabilirsiniz:
- Email: support@embedsocial.com
- Live Chat: https://embedsocial.com/
