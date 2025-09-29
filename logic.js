// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.style.display === 'flex';
        navLinks.style.display = isOpen ? 'none' : 'flex';
        navLinks.style.flexDirection = 'column';
        menuToggle.setAttribute('aria-expanded', String(!isOpen));
    });

    // Close menu on link click (mobile)
    navLinks.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });
}

// Fade-in on scroll
const faders = document.querySelectorAll('.fade-in');

function showOnScroll() {
    const trigger = window.innerHeight * 0.85;
    faders.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < trigger) el.classList.add('show');
    });
}

window.addEventListener('scroll', showOnScroll);
window.addEventListener('load', showOnScroll);

// Contact form basic handling
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = (document.getElementById('name') || {}).value?.trim();
        const email = (document.getElementById('email') || {}).value?.trim();
        const message = (document.getElementById('message') || {}).value?.trim();

        if (!name || !email || !message) {
            setStatus('Please fill out all fields.', 'error');
            return;
        }

        // Demo behavior: show success and reset form
        setStatus('Thank you for your message! I will get back to you soon.', 'success');
        form.reset();
    });
}

function setStatus(msg, type = 'info') {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.style.color = type === 'success' ? '#1a9b4a' : type === 'error' ? '#d93025' : '#666';
}
