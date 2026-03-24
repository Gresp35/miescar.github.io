# MiES CAR – Tasarım Fikirleri

## Proje Bağlamı
Premium araç bakım, koruma ve detaylı temizlik hizmetleri sunan MiES CAR için sinematik, yüksek dönüşüm oranına sahip, çift dilli (TR/EN) bir web sitesi.

---

<response>
## Fikir 1: "Noir Garage" – Sinematik Film Noir Estetiği

<text>
**Tasarım Akımı:** Film Noir / Cinematic Dark Photography

**Temel Prensipler:**
1. Dramatik ışık-gölge kontrastları ile derinlik yaratma
2. Yatay sinematik çerçeveleme (letterbox tarzı bölümler)
3. Minimal tipografi ile maksimum görsel etki
4. Kırmızı aksan rengi yalnızca kritik CTA ve vurgularda

**Renk Felsefesi:**
- Siyah (#0A0A0A) baskın zemin – gece garajı hissi
- Kırmızı (#C00000) yalnızca dikkat çekmesi gereken noktalarda – tehlike/tutku dualitesi
- Gümüş/Beyaz gradyanlar – metalik yansıma efekti, araç boyası hissi

**Yerleşim Paradigması:**
- Full-bleed yatay bölümler, sinematik 2.39:1 oranında hero
- Asimetrik grid: sol tarafta büyük görsel, sağda metin bloğu
- Bölümler arası diagonal kesimler (clip-path) ile akıcı geçiş

**İmza Elementleri:**
1. "Glossy reflection" efekti – bölüm altlarında yansıma çizgisi
2. Kırmızı neon glow hover efektleri – butonlar ve kartlar üzerinde
3. Sinematik letterbox çerçeveler – üst/alt siyah bantlar

**Etkileşim Felsefesi:**
- Hover'da kartlar hafifçe öne doğru 3D tilt
- CTA butonları kırmızı glow pulse animasyonu
- Scroll ile parallax derinlik katmanları

**Animasyon:**
- Hero'da araç silüeti soldan sağa kayarak ortaya çıkma
- Bölümler scroll ile fade-up + slight scale
- Before/After slider'da dramatik wipe efekti
- Loading ekranında logo kırmızı glow ile pulse

**Tipografi Sistemi:**
- Başlıklar: Oswald (Bold/ExtraBold) – güçlü, maskülen
- Gövde: Inter (Regular/Medium) – temiz okunabilirlik
- Aksan: Bebas Neue – sayılar ve vurgular için
</text>

<probability>0.08</probability>
</response>

---

<response>
## Fikir 2: "Carbon Fiber" – Endüstriyel Lüks Estetiği

<text>
**Tasarım Akımı:** Industrial Luxury / Automotive Engineering

**Temel Prensipler:**
1. Karbon fiber doku ve metalik yüzey hissi
2. Teknik çizim estetiği ile premium sunum
3. Modüler kart sistemi – her hizmet bir "spesifikasyon kartı"
4. Micro-interaction yoğun, her elemanda geri bildirim

**Renk Felsefesi:**
- Koyu gri-siyah gradyan (#0A0A0A → #1A1A2E) – karbon fiber derinliği
- Kırmızı (#C00000) aksan – yarış çizgisi referansı
- Gümüş metalik (#C0C0C0) – krom detaylar

**Yerleşim Paradigması:**
- Masonry grid sistemi – farklı boyutlarda kartlar
- Sol sabit navigasyon çubuğu (desktop), alt tab bar (mobile)
- Bölümler arası ince kırmızı çizgi ayırıcılar

**İmza Elementleri:**
1. Karbon fiber doku overlay tüm arka planlarda
2. Teknik blueprint çizgi animasyonları bölüm geçişlerinde
3. RPM göstergesi tarzı ilerleme/rating göstergeleri

**Etkileşim Felsefesi:**
- Kartlar hover'da metalik parıltı sweep efekti
- Butonlar tıklamada kısa "engine rev" titreşim hissi
- Form alanları focus'ta kırmızı alt çizgi animasyonu

**Animasyon:**
- Hero'da araç 360° dönerek ortaya çıkma
- Servis kartları stagger ile aşağıdan yukarı
- Sayısal değerler (6+ yıl, 5.0 rating) count-up animasyonu
- Scroll indicator olarak RPM ibresi

**Tipografi Sistemi:**
- Başlıklar: Rajdhani (Bold) – teknik, mühendislik hissi
- Gövde: Space Grotesk (Regular) – modern, geometrik
- Aksan: Orbitron – sayılar ve teknik veriler için
</text>

<probability>0.05</probability>
</response>

---

<response>
## Fikir 3: "Showroom Midnight" – Lüks Showroom Deneyimi

<text>
**Tasarım Akımı:** Luxury Showroom / Editorial Dark

**Temel Prensipler:**
1. Showroom spot ışığı estetiği – karanlıkta aydınlanan nesneler
2. Editorial dergi düzeni – büyük tipografi, cesur boşluklar
3. Dikey ritim ve nefes alan bölümler
4. Her bölüm bir "sahne" gibi tasarlanmış

**Renk Felsefesi:**
- Derin siyah (#0A0A0A) – showroom karanlığı
- Kırmızı (#C00000) – spot ışığı altında parlayan aksan
- Sıcak beyaz (#F5F5F0) – metin için yumuşak, göz yormayan
- Subtle altın tonu (#B8860B) – premium detaylarda

**Yerleşim Paradigması:**
- Tam ekran dikey bölümler – her bölüm bir "sahne"
- Büyük tipografi sol hizalı, görseller sağda veya tam arka plan
- Servisler horizontal scroll carousel (desktop)
- Bölümler arası generous whitespace (min 120px)

**İmza Elementleri:**
1. Spot ışığı efekti – mouse takibi ile radial gradient
2. Kırmızı accent line – bölüm başlıklarının solunda dikey çizgi
3. Cam yansıma efekti – hero ve servis kartlarında glass morphism

**Etkileşim Felsefesi:**
- Mouse hareketi ile subtle parallax arka plan
- Scroll-triggered reveal – elementler sahneye çıkar gibi
- CTA butonları hover'da kırmızı glow genişleme
- Kartlar hover'da glass morphism derinleşme

**Animasyon:**
- Hero: Büyük başlık harfleri tek tek fade-in (stagger)
- Servisler: Horizontal scroll ile kartlar perspective ile yaklaşma
- Before/After: Drag-to-reveal ile dramatik geçiş
- Footer: Harita üzerinde pin drop animasyonu
- Loading: Logo spot ışığı altında belirme

**Tipografi Sistemi:**
- Başlıklar: Playfair Display (Bold) – editorial lüks
- Alt başlıklar: Montserrat (SemiBold) – modern güç
- Gövde: DM Sans (Regular) – temiz, profesyonel
- Aksan numaralar: Bebas Neue – büyük sayısal vurgular
</text>

<probability>0.07</probability>
</response>

---

## Seçim: Fikir 3 – "Showroom Midnight"

Bu yaklaşım seçildi çünkü:
- Lüks showroom estetiği, araç bakım sektörünün premium konumlandırmasıyla birebir örtüşüyor
- Editorial düzen, hem Türkçe hem İngilizce içerikte güçlü tipografik hiyerarşi sağlıyor
- Spot ışığı ve sahne konsepti, before/after dönüşümleri dramatik şekilde sergilemeye uygun
- Glass morphism ve generous whitespace, modern ve sofistike bir his yaratıyor
- Dikey ritim ve tam ekran bölümler, mobilde de güçlü bir deneyim sunuyor
