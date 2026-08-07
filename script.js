// JavaScript - Interactive Interactivity for Yopmeos Website

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show');
        });
    }

    // Smooth Navigation Highlight on Scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Animated Number Counter for Kependudukan Statistics
    const counters = document.querySelectorAll('.stat-number');
    let animated = false;

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const speed = 200; // Animation duration factor
            const increment = target / speed;

            const updateCount = () => {
                const currentCount = +counter.innerText;
                if (currentCount < target) {
                    counter.innerText = Math.ceil(currentCount + increment);
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Intersection Observer to Trigger Counter Animation
    const statsSection = document.getElementById('penduduk');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animateCounters();
                    animated = true;
                }
            });
        }, { threshold: 0.3 });

        observer.observe(statsSection);
    }
    
    // Tambahkan kode berikut di dalam/akhir script.js Anda

    // Inisialisasi Peta Leaflet untuk Kampung Yopmeos
    document.addEventListener('DOMContentLoaded', () => {
    const mapElement = document.getElementById('map');
    
    if (mapElement) {
        // Koordinat Teluk Wondama / Yopmeos (Sekitar -2.44, 134.25)
        const yopmeosCoords = [-2.4451, 134.2541];

        // Buat objek peta
        const map = L.map('map').setView(yopmeosCoords, 12);

        // Tambahkan Tile Layer (OpenStreetMap)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 18,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        // Tambahkan Penanda / Marker
        const marker = L.marker(yopmeosCoords).addTo(map);
        
        // Popup saat Marker diklik
        marker.bindPopup(`
            <div style="text-align: center;">
                <b style="font-size: 14px; color: #0284C7;">Kampung Yopmeos</b><br>
                Distrik Windesi, Teluk Wondama<br>
                <small>Papua Barat</small>
            </div>
        `).openPopup();
    }
});
});
