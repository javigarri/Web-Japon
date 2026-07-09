document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Accordion Logic
    const accordions = document.querySelectorAll('.accordion');
    
    accordions.forEach(acc => {
        const header = acc.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            // Close other open accordions
            accordions.forEach(other => {
                if (other !== acc && other.classList.contains('active')) {
                    other.classList.remove('active');
                }
            });
            // Toggle current accordion state
            acc.classList.toggle('active');
        });
    });
});
