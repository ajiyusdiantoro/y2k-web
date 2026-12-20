// =========================================
// 1. INISIALISASI LENIS (SMOOTH SCROLL)
// =========================================
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
});

// Sinkronkan Lenis dengan GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// Smooth scroll saat klik link navigasi
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId !== '#') {
            e.preventDefault();
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                lenis.scrollTo(targetEl);
                // Tutup menu mobile jika sedang terbuka
                document.getElementById('navLinks').classList.remove('active');
            }
        }
    });
});

// =========================================
// 2. GSAP + SCROLLTRIGGER: JUDUL MUNCUL PER KATA
// =========================================
gsap.registerPlugin(ScrollTrigger);

const splitTitles = document.querySelectorAll('.split-title');

splitTitles.forEach((title) => {
    // Pecah teks judul menjadi kata-kata terbungkus span
    const words = title.textContent.trim().split(/\s+/);
    title.innerHTML = words
        .map(word => `<span class="word-wrap"><span class="word-inner">${word}</span></span>`)
        .join('');

    const wordInners = title.querySelectorAll('.word-inner');

    gsap.from(wordInners, {
        yPercent: 110,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
            trigger: title,
            start: 'top 88%',
            toggleActions: 'play none none reverse'
        }
    });
});

// =========================================
// 3. MOTION: ANIMASI MASUK CARD & HOVER
// =========================================
const { animate, inView, hover } = Motion;

const cards = document.querySelectorAll('.motion-card');

cards.forEach((card, index) => {
    // Set kondisi awal card sebelum masuk layar
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';

    // Animasi masuk saat card terlihat di viewport
    inView(card, () => {
        animate(
            card,
            { opacity: 1, y: 0 },
            { duration: 0.6, delay: (index % 3) * 0.12, easing: 'ease-out' }
        );
    }, { amount: 0.2 });

    // Animasi interaktif saat kursor hover di atas card
    hover(card, () => {
        animate(
            card,
            { y: -8, scale: 1.02 },
            { duration: 0.25, easing: 'ease-out' }
        );
        return () => {
            animate(
                card,
                { y: 0, scale: 1 },
                { duration: 0.25, easing: 'ease-out' }
            );
        };
    });
});

// =========================================
// 4. TOGGLE MENU MOBILE (375px VIEWPORT)
// =========================================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
