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

    sections.forEach(bagian => {
        const atasBagian = bagian.offsetTop;
        const tinggiBagian = bagian.offsetHeight;
        const idBagian = bagian.getAttribute('id');

        if (posisiGulir >= atasBagian && posisiGulir < atasBagian + tinggiBagian) {
            navLinks.forEach(tautan => {
                tautan.classList.remove('active');
                if (tautan.getAttribute('href') === `#${idBagian}`) {
                    tautan.classList.add('active');
                }
            });
        }
    });
});

const elemenTampilan = document.querySelectorAll('.section-title, .gallery-item, .card, #about img');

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
    alert('✅ Terima kasih! Pendaftaran kamu berhasil dikirim. Kami akan segera menghubungi kamu.');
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