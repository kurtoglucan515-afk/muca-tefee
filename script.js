
// Sayfa geçişleri
function navigate(pageId) {
  const update = () => {
    document.querySelectorAll('.page').forEach(page => {
      page.classList.remove('active');
    });

    const target = document.getElementById(pageId);
    if (target) target.classList.add('active');

    document.getElementById('navigation').classList.remove('open');

    window.scrollTo({ top: 0, behavior: 'instant' });

    if (pageId === 'styles') showStyles();
  };

  if (document.startViewTransition) {
    document.startViewTransition(update);
  } else {
    update();
  }
}

function toggleMenu() {
  document.getElementById('navigation').classList.toggle('open');
}

// Müzik kontrolü
const music = document.getElementById("lofiMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", async function() {
    try {
        if (music.paused) {
            await music.play();
            musicButton.textContent = "♫ MÜZİĞİ KAPAT";
        } else {
            music.pause();
            musicButton.textContent = "♫ MÜZİK AÇ";
        }
    } catch (error) {
        alert("Müzik açılamadı!");
        console.log(error);
    }
});

// Saç modelleri
const hairstyles = {
  oval: [
    ['Textured Quiff', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600', 'Modern ve hacimli görünüm.'],
    ['Low Fade', 'https://images.unsplash.com/photo-1621607512214-68297480165e?w=600', 'Temiz ve zarif kesim.'],
    ['Side Part', 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=600', 'Klasik ve şık stil.']
  ],
  round: [
    ['High Fade', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600', 'Üst kısımda hacim.'],
    ['Pompadour', 'https://images.unsplash.com/photo-1621607512214-68297480165e?w=600', 'Yüzü daha uzun gösteren stil.'],
    ['Angular Fringe', 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=600', 'Açılı ve modern görünüm.']
  ],
  square: [
    ['Crew Cut', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600', 'Maskülen ve kısa kesim.'],
    ['Buzz Cut', 'https://images.unsplash.com/photo-1621607512214-68297480165e?w=600', 'Minimal görünüm.'],
    ['Classic Taper', 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=600', 'Zamansız klasik.']
  ],
  long: [
    ['Textured Fringe', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600', 'Dengeli saç hacmi.'],
    ['Medium Crop', 'https://images.unsplash.com/photo-1621607512214-68297480165e?w=600', 'Orta uzunlukta modern kesim.'],
    ['Side Swept', 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=600', 'Yan taranmış stil.']
  ]
};

function showStyles() {
  const face = document.getElementById('faceType').value;
  const container = document.getElementById('styleResults');

  container.innerHTML = hairstyles[face].map(style => `
    <article class="style-card">
      <img src="${style[1]}" alt="${style[0]}">
      <h3>${style[0]}</h3>
      <p>${style[2]}</p>
      <button class="gold-button" onclick="navigate('booking')">
        BU MODELİ SEÇ
      </button>
    </article>
  `).join('');
}

// Randevu
document.getElementById('bookingDate').min =
  new Date().toLocaleDateString('en-CA');

document.getElementById('bookingForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('customerName').value.trim();
  const phone = document.getElementById('customerPhone').value.trim();
  const service = document.getElementById('service').value;
  const barber = document.getElementById('barber').value;
  const date = document.getElementById('bookingDate').value;
  const time = document.getElementById('bookingTime').value;

  if (!name || !phone || !date) return;

  const message =
    `Merhaba HAIREFE! Randevu talebim var.%0A` +
    `İsim: ${encodeURIComponent(name)}%0A` +
    `Telefon: ${encodeURIComponent(phone)}%0A` +
    `Hizmet: ${encodeURIComponent(service)}%0A` +
    `Berber: ${encodeURIComponent(barber)}%0A` +
    `Tarih: ${date}%0A` +
    `Saat: ${time}`;

  // Kendi WhatsApp numaranı buraya yaz.
  const whatsappNumber = '905075358219';

  if (!/^90\d{10}$/.test(whatsappNumber)) {
    alert('Önce script.js içerisindeki WhatsApp numarasını ayarla.');
    return;
  }

  window.open(
    `https://wa.me/${whatsappNumber}?text=${message}`,
    '_blank'
  );
});

// Müşteri yorumları - demo
document.getElementById('reviewForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('reviewName').value.trim();
  const rating = Number(document.getElementById('reviewRating').value);
  const review = document.getElementById('reviewText').value.trim();

  if (!name || !review) return;

  const card = document.createElement('article');
  card.className = 'review-card';

  const stars = document.createElement('div');
  stars.className = 'stars';
  stars.textContent = '★'.repeat(rating);

  const text = document.createElement('p');
  text.textContent = review;

  const author = document.createElement('strong');
  author.textContent = name;

  card.append(stars, text, author);
  document.getElementById('reviewList').prepend(card);

  this.reset();
  alert('Yorum demo olarak eklendi.');
});

// Açılışta saç modellerini hazırla
showStyles();
