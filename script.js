// Contact Form Validation
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            // Basic validation
            if (!name || !email || !message) {
                alert('Please fill in all fields.');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // If validation passes
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // Add smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Only prevent default if it's an anchor link on the same page
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Add hover effects for menu items
    const menuItems = document.querySelectorAll('.menu-item');

    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.transition = 'transform 0.3s ease';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Mobile menu toggle (if needed for very small screens)
    const nav = document.querySelector('nav ul');
    const menuToggle = document.createElement('button');
    menuToggle.textContent = '☰';
    menuToggle.style.display = 'none';
    menuToggle.style.background = 'none';
    menuToggle.style.border = 'none';
    menuToggle.style.color = 'var(--cream)';
    menuToggle.style.fontSize = '1.5rem';
    menuToggle.style.cursor = 'pointer';

    // Add toggle functionality for very small screens
    if (window.innerWidth < 480) {
        menuToggle.style.display = 'block';
        nav.style.display = 'none';

        menuToggle.addEventListener('click', function() {
            nav.style.display = nav.style.display === 'none' ? 'flex' : 'none';
        });

        document.querySelector('nav').insertBefore(menuToggle, nav);
    }

    // Window resize handler for mobile menu
    window.addEventListener('resize', function() {
        if (window.innerWidth >= 480) {
            nav.style.display = 'flex';
            menuToggle.style.display = 'none';
        } else {
            nav.style.display = 'none';
            menuToggle.style.display = 'block';
        }
    });
});