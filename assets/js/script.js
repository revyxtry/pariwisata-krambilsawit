const beaches = [
  {name:'Pantai Nglakap',tag:'Pesisir alami',image:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=85',description:'Pantai Nglakap menjadi salah satu nama destinasi yang ingin diperkenalkan dalam rangkaian wisata pesisir Krambil Sawit. Nikmati suasana pantai selatan, bentang laut, dan lingkungan alam sekitarnya.',tip:'Informasi detail akses, fasilitas, dan kondisi terkini perlu dikonfirmasi kepada pengelola atau warga setempat.',map:'Pantai Nglakap Krambil Sawit Gunungkidul'},
  {name:'Pantai Butuh Gede',tag:'Jelajah pesisir',image:'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85',description:'Pantai Butuh Gede termasuk dalam daftar destinasi pilihan pada website ini. Tempat ini dapat menjadi bagian dari perjalanan menjelajahi pesisir selatan Gunungkidul.',tip:'Pastikan kembali nama titik lokasi dan jalur masuk kepada warga setempat sebelum berangkat.',map:'Pantai Butuh Gede Krambil Sawit Gunungkidul'},
  {name:'Pantai Butuh',tag:'Teluk dan karang',image:'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=85',description:'Pantai Butuh berada di Dusun Bedalo, Kalurahan Krambil Sawit, Saptosari. Pantai ini dikenal dengan suasana alami, pasir pantai, serta lanskap perbukitan karst di sekitarnya.',tip:'Akses di kawasan ini dapat menantang. Periksa kondisi jalan dan utamakan keselamatan saat bermain di tepi laut.',map:'Pantai Butuh Krambil Sawit Gunungkidul'},
  {name:'Pantai Ngedan',tag:'Pasir putih & tebing',image:'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1000&q=85',description:'Pantai Ngedan atau Ngeden terletak di Krambil Sawit. Pantai ini memiliki hamparan pasir putih dan garis pantai yang luas, dengan bukit di sekelilingnya yang menawarkan sudut pandang menarik.',tip:'Ombak pantai selatan dapat tinggi. Bermainlah di area aman dan ikuti arahan petugas atau warga setempat.',map:'Pantai Ngedan Krambil Sawit Gunungkidul'},
  {name:'Pantai Mbirit',tag:'Hidden coastal spot',image:'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1000&q=85',description:'Pantai Mbirit merupakan salah satu pantai kecil di kawasan pesisir Krambil Sawit. Suasana yang relatif tersembunyi dan lanskap karang menjadikannya pilihan bagi pencinta suasana alam.',tip:'Akses menuju pantai dapat berupa jalur berbatu atau jalan kaki. Gunakan alas kaki yang sesuai dan cek kondisi jalur.',map:'Pantai Mbirit Krambil Sawit Gunungkidul'},
  {name:'Pantai Ngluen',tag:'Pantai tersembunyi',image:'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?auto=format&fit=crop&w=1000&q=85',description:'Pantai Ngluen ditampilkan sebagai salah satu tujuan jelajah pesisir Krambil Sawit. Keindahan pantai-pantai di kawasan ini lekat dengan pasir, batu karang, dan perbukitan selatan.',tip:'Informasi akses dan fasilitas khusus Pantai Ngluen sebaiknya dikonfirmasi sebelum kunjungan.',map:'Pantai Ngluwen Krambil Sawit Gunungkidul'},
  {name:'Pantai Njanganan',tag:'Tebing & panorama laut',image:'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=85',description:'Pantai Njanganan dikenal sebagai kawasan pesisir berbatu dan tebing yang menghadap Samudra Hindia. Panorama laut lepas menjadi daya tarik bagi pengunjung yang menyukai suasana alami.',tip:'Area karang dan tebing berisiko licin serta berbahaya saat ombak besar. Hindari berdiri terlalu dekat dengan bibir tebing.',map:'Pantai Njanganan Krambil Sawit Gunungkidul'},
  {name:'Pantai Nglimun',tag:'Suasana tenang',image:'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=85',description:'Pantai Nglimun merupakan pantai kecil di kawasan Bedalo, Krambil Sawit. Karakter pesisirnya memadukan area pantai dan batuan karang, dengan suasana yang relatif tenang.',tip:'Pantai ini dapat dicapai melalui kawasan Pantai Ngedan dan dilanjutkan dengan berjalan kaki. Siapkan alas kaki dan air minum.',map:'Pantai Nglimun Krambil Sawit Gunungkidul'},
  {name:'Pantai Watutok',tag:'Pesisir berbatu',image:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1000&q=85',description:'Watutok menghadirkan karakter pesisir yang didominasi batuan. Tempat ini lebih cocok dinikmati sebagai panorama alam dan area pengamatan laut daripada pantai untuk bermain pasir.',tip:'Berhati-hatilah saat melangkah di atas batu, terutama ketika basah. Jangan mendekati ombak yang menerjang karang.',map:'Pantai Watutok Krambil Sawit Gunungkidul'},
  {name:'Pantai Pring Jono',tag:'Sudut pesisir alami',image:'https://images.unsplash.com/photo-1476673160081-cf065607f449?auto=format&fit=crop&w=1000&q=85',description:'Pantai Pring Jono merupakan nama yang masuk dalam daftar jelajah pantai. Pantai Pringjono di kawasan pesisir Saptosari dikenal sebagai pantai kecil dengan batu karang dan suasana yang masih alami.',tip:'Pastikan titik lokasi yang dituju karena nama Pringjono juga digunakan untuk kawasan pantai di wilayah Kanigoro.',map:'Pantai Pring Jono Krambil Sawit Gunungkidul'},
  {name:'Pantai Nguyahan',tag:'Pantai & panorama',image:'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85',description:'Pantai Nguyahan berada di Kalurahan Kanigoro, Saptosari, masih dalam kawasan pesisir Gunungkidul. Pantai ini dikenal dengan pemandangan laut, area pasir, dan suasana pesisir yang menarik untuk dikunjungi.',tip:'Pantai Nguyahan berada di Kanigoro, bukan Kalurahan Krambil Sawit. Perhatikan rute perjalanan dan kondisi ombak saat berkunjung.',map:'Pantai Nguyahan Saptosari Gunungkidul'}
];

const grid = document.getElementById('beachGrid');
const searchInput = document.getElementById('searchInput');
const resultCount = document.getElementById('resultCount');
const noResults = document.getElementById('noResults');
const modal = document.getElementById('beachModal');

function renderBeaches(list) {
  grid.innerHTML = list.map(beach => {
    const index = beaches.indexOf(beach);
    return `<article class="beach-card" tabindex="0" role="button" aria-label="Lihat detail ${beach.name}" data-index="${index}">
      <div class="card-image"><img src="${beach.image}" alt="Ilustrasi suasana ${beach.name}" loading="lazy"><span class="card-number">0${index + 1} / 11</span><span class="card-arrow">↗</span></div>
      <div class="card-content"><h3>${beach.name}</h3><p>${beach.description.slice(0, 105)}...</p><div class="card-meta"><span>${beach.tag.toUpperCase()}</span><span>LIHAT DETAIL ↗</span></div></div>
    </article>`;
  }).join('');
  resultCount.textContent = `${list.length} DESTINASI`;
  noResults.hidden = list.length !== 0;
}

function openBeach(index) {
  const beach = beaches[index];
  if (!beach) return;
  document.getElementById('modalImage').src = beach.image;
  document.getElementById('modalImage').alt = `Ilustrasi suasana ${beach.name}`;
  document.getElementById('modalNumber').textContent = `DESTINASI 0${index + 1} / 11 · ${beach.tag.toUpperCase()}`;
  document.getElementById('modalTitle').textContent = beach.name;
  document.getElementById('modalDescription').textContent = beach.description;
  document.getElementById('modalTip').textContent = beach.tip;
  document.getElementById('mapLink').href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(beach.map)}`;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.getElementById('modalClose').focus();
}
function closeModal() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }

grid.addEventListener('click', event => { const card = event.target.closest('.beach-card'); if (card) openBeach(Number(card.dataset.index)); });
grid.addEventListener('keydown', event => { if ((event.key === 'Enter' || event.key === ' ') && event.target.classList.contains('beach-card')) { event.preventDefault(); openBeach(Number(event.target.dataset.index)); } });
searchInput.addEventListener('input', () => { const term = searchInput.value.toLocaleLowerCase('id'); renderBeaches(beaches.filter(beach => `${beach.name} ${beach.tag}`.toLocaleLowerCase('id').includes(term))); });
document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target.dataset.close) closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('open')) closeModal(); });
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => { const open = mainNav.classList.toggle('open'); menuToggle.setAttribute('aria-expanded', String(open)); });
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { mainNav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); }));
document.getElementById('year').textContent = new Date().getFullYear();
renderBeaches(beaches);
