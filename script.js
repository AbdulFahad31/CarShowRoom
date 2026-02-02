// Filter functionality
function filterCars(category) {
    const rows = document.querySelectorAll('.car-row');
    const buttons = document.querySelectorAll('.filter-btn');

    // Update active button
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Filter rows
    rows.forEach(row => {
        if (category === 'all' || row.classList.contains(category)) {
            row.classList.remove('hidden');
        } else {
            row.classList.add('hidden');
        }
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Contact form submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you! We will get back to you soon.');
        this.reset();
    });
}

// Browse Inventory button
const browseBtn = document.querySelector('.btn-primary');
if (browseBtn) {
    browseBtn.addEventListener('click', function() {
        document.querySelector('#inventory').scrollIntoView({
            behavior: 'smooth'
        });
    });
}

// Add click event to "View Details" buttons
document.querySelectorAll('.btn-secondary').forEach(btn => {
    btn.addEventListener('click', function() {
        const carName = this.parentElement.querySelector('h3').textContent;
        alert(`Showing details for ${carName}. Contact us for more information!`);
    });
});

// Add click event to "Inquire" buttons
document.querySelectorAll('.btn-small').forEach(btn => {
    btn.addEventListener('click', function() {
        const carName = this.parentElement.parentElement.querySelector('td').textContent;
        alert(`Thanks for your interest in ${carName}! Our team will contact you shortly.`);
    });
});

console.log('Car showroom website loaded successfully!');
