  document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Theme Toggle (Dark/Light Mode)
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const html = document.documentElement;

    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        html.setAttribute('data-theme', newTheme);
        
        // Icon Change
        if (newTheme === 'dark') {
            themeIcon.className = 'bi bi-sun-fill';
        } else {
            themeIcon.className = 'bi bi-moon-stars-fill';
        }
        
        // Save preference
        localStorage.setItem('theme', newTheme);
    });

    // 2. Reveal Sections on Scroll
    const reveal = () => {
        const reveals = document.querySelectorAll('.reveal');
        const windowHeight = window.innerHeight;
        
        reveals.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                el.classList.add('active');
            }
        });

        // Trigger Skill Bars
        const skillBars = document.querySelectorAll('.skill-fill');
        skillBars.forEach(bar => {
            const barTop = bar.getBoundingClientRect().top;
            if (barTop < windowHeight - 50) {
                bar.style.width = bar.getAttribute('data-width') + '%';
            }
        });
    };

    window.addEventListener('scroll', reveal);
    reveal(); // Run once on load

    // 3. Navbar Style Change on Scroll
    const nav = document.getElementById('mainNav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.padding = '10px 0';
            nav.classList.add('shadow-lg');
        } else {
            nav.style.padding = '15px 0';
            nav.classList.remove('shadow-lg');
        }
    });

    // 4. Scroll to Top Button
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTopBtn.style.display = 'flex';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 5. Contact Form Simulation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = document.getElementById('submitBtn');
            const btnText = btn.querySelector('.btn-text');
            const btnLoading = btn.querySelector('.btn-loading');
            
            // Show Loading
            btnText.classList.add('d-none');
            btnLoading.classList.remove('d-none');
            
            setTimeout(() => {
                btnLoading.classList.add('d-none');
                btnText.classList.remove('d-none');
                btnText.innerHTML = 'Message Sent! <i class="bi bi-check-all"></i>';
                btn.style.backgroundColor = '#22c55e'; // Green success
                contactForm.reset();
            }, 2000);
        });
    }
});