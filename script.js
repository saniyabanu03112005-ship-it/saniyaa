// script.js - Mobile Menu and Active Link Logic

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navbar = document.getElementById('navbar');

    if (mobileMenuBtn && navbar) {
        mobileMenuBtn.addEventListener('click', () => {
            navbar.classList.toggle('active');
            
            // Change icon based on state
            if (navbar.classList.contains('active')) {
                mobileMenuBtn.innerHTML = '✕';
            } else {
                mobileMenuBtn.innerHTML = '☰';
            }
        });
    }

    // Close menu when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 992) {
            if (navbar && navbar.classList.contains('active') && !navbar.contains(e.target) && e.target !== mobileMenuBtn) {
                navbar.classList.remove('active');
                mobileMenuBtn.innerHTML = '☰';
            }
        }
    });

    // Set Active Link based on current page
    const navLinks = document.querySelectorAll('.nav-links a');
    const currentPath = window.location.pathname;
    
    // Default to home if on root or index.html
    if (currentPath.endsWith('/') || currentPath.endsWith('index.html')) {
        const homeLink = document.querySelector('.nav-links a[href="index.html"]');
        if (homeLink) homeLink.classList.add('active');
    } else {
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (currentPath.includes(href)) {
                link.classList.add('active');
            }
        });
    }
});
