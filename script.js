// Fungsi untuk Order WhatsApp
function orderWhatsApp(produk, harga) {
    const id = prompt('Masukkan ID/Nomor Anda:');
    if (id) {
        const pesan = `Halo, saya mau order ${produk} seharga Rp ${harga}. ID/Nomor: ${id}`;
        const url = `https://wa.me/6281234567890?text=${encodeURIComponent(pesan)}`;
        window.open(url, '_blank');
    }
}

// Animasi Scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

// Smooth Scroll untuk Navbar
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});
