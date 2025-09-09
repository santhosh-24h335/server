// Function to toggle mobile menu visibility
function toggleMobileMenu() {
    const mobileNavContent = document.getElementById('mobile-nav-content');
    mobileNavContent.classList.toggle('hidden');
}

// Function to hide mobile menu
function hideMobileMenu() {
    const mobileNavContent = document.getElementById('mobile-nav-content');
    mobileNavContent.classList.add('hidden');
}

// Attach event listener to the mobile menu button
document.getElementById('mobile-menu-btn').addEventListener('click', toggleMobileMenu);

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
        
        // Hide mobile menu on link click
        hideMobileMenu();
    });
});

// Form submission handling
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Show a sending message
    formMessage.innerHTML = 'Sending your message...';
    formMessage.style.color = '#4a90e2';
    formMessage.classList.remove('hidden');

    // Simulate form submission delay
    setTimeout(() => {
        formMessage.innerHTML = 'Thank you for your message! I will get back to you soon.';
        formMessage.style.color = '#50e3c2';
        contactForm.reset();
    }, 1500); // 1.5 seconds delay
});