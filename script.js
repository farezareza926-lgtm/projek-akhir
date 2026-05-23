window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 20) {
        navbar.style.padding = '0.7rem 0';
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 3px 15px rgba(0, 0, 0, 0.08)';
    } else {
        navbar.style.padding = '1rem 0';
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
});

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let posisiGulir = window.scrollY + 100;

    sections.forEach(section => {
        const bagianAtas = section.offsetTop;
        const TinggiBagian = section.offsetHeight;
        const idBagian = section.getAttribute('id');

        if (posisiGulir >= bagianAtas && posisiGulir < bagianAtas + TinggiBagian) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${idBagian}`) {
                    link.classList.add('active');
                    link.style.color = 'var(--utama)';
                    link.style.fontWeight = '600';
                } else {
                    link.style.color = '';
                    link.style.fontWeight = '';
                }
            });
        }
    });
});

const elemenTampilan = document.querySelectorAll('.section-title, .feature-card, .gallery-item, .card');

const pengamat = new IntersectionObserver((masuk) => {
    masuk.forEach(item => {
        if (item.isIntersecting) {
            item.target.style.opacity = 1;
            item.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

elemenTampilan.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    pengamat.observe(el);
});

const formulirDaftar = document.querySelector('form');
formulirDaftar.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('✅ Terima kasih! Pendaftaran kamu berhasil dikirim. Kami akan segera menghubungi melalui WhatsApp.');
    formulirDaftar.reset();
});

const semuaTombol = document.querySelectorAll('.btn');
semuaTombol.forEach(tombol => {
    tombol.addEventListener('click', function() {
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});