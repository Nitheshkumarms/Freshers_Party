// Loading screen functionality
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    const progressBar = document.querySelector('.progress-bar');
    
    // Simulate loading progress
    let progress = 0;
    const loadingInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(loadingInterval);
            
            // Hide loading screen after a short delay
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                // Start background animations
                startBackgroundAnimations();
            }, 500);
        }
        progressBar.style.width = `${progress}%`;
    }, 200);
}

// Start background animations after loading
function startBackgroundAnimations() {
    // Add beat pulse to title
    setInterval(() => {
        const title = document.querySelector('.title');
        title.classList.add('beat-pulse');
        setTimeout(() => {
            title.classList.remove('beat-pulse');
        }, 500);
    }, 2000);
    
    // Random equalizer effects
    setInterval(() => {
        const eqBars = document.querySelectorAll('.equalizer-loader .eq-bar');
        eqBars.forEach(bar => {
            const randomHeight = Math.floor(Math.random() * 40) + 10;
            bar.style.height = `${randomHeight}px`;
        });
    }, 200);
}

// Update DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', function() {
    // Initialize loading screen
    initLoadingScreen();
    
    // Rest of your existing code...
    // Add event listeners for social links
    document.getElementById('whatsapp-link').addEventListener('click', function(e) {
        e.preventDefault();
        // Replace with your actual WhatsApp group link
        window.open('https://chat.whatsapp.com/BRLZwbNYvqq1FbWXdrDAnB?mode=r_t', '_blank');
    });

    document.getElementById('instagram-link').addEventListener('click', function(e) {
        e.preventDefault();
        // Replace with your actual Instagram page link
        window.open('https://www.instagram.com/msrit_2k29?igsh=MTFsMnc5aXBsemtqcg==', '_blank');
    });

    // Add event listener for date item (calendar)
    document.getElementById('date-item').addEventListener('click', function() {
        openCalendarModal();
    });

    // Add event listener for venue item (maps)
    document.getElementById('venue-item').addEventListener('click', function() {
        // Replace with your actual venue coordinates or address
        window.open('https://maps.app.goo.gl/RrLT5fFBWK7xoRYo9', '_blank');
    });

    // Modal functionality
    const modal = document.getElementById('calendar-modal');
    const closeBtn = document.querySelector('.close');

    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Calendar buttons
    document.querySelectorAll('.calendar-btn').forEach(button => {
        button.addEventListener('click', function() {
            alert('Calendar integration would be added here when date is announced!');
            modal.style.display = 'none';
        });
    });

    // Add scroll animation for cards
    const cards = document.querySelectorAll('.card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
});

// Organizer hover effects
function initOrganizerAnimations() {
    const organizerCircles = document.querySelectorAll('.organizer-circle');
    
    organizerCircles.forEach((circle, index) => {
        // Add staggered entrance animation
        circle.style.opacity = '0';
        circle.style.transform = 'translateY(20px) scale(0.9)';
        
        setTimeout(() => {
            circle.style.transition = 'all 0.5s ease';
            circle.style.opacity = '1';
            circle.style.transform = 'translateY(0) scale(1)';
        }, index * 200);
        
        // Add click effect for phone numbers
        const phoneLink = circle.querySelector('a[href^="tel:"]');
        if (phoneLink) {
            phoneLink.addEventListener('click', function(e) {
                // Add ripple effect
                const ripple = document.createElement('div');
                ripple.style.cssText = `
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(37, 117, 252, 0.3);
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    pointer-events: none;
                `;
                
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = (rect.width - size) / 2 + 'px';
                ripple.style.top = (rect.height - size) / 2 + 'px';
                
                this.style.position = 'relative';
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        }
    });
}

// Add this CSS for ripple effect
const rippleStyles = `
@keyframes ripple {
    to {
        transform: scale(2);
        opacity: 0;
    }
}
`;

// Inject ripple styles
const styleSheet = document.createElement('style');
styleSheet.textContent = rippleStyles;
document.head.appendChild(styleSheet);

// Call this function in your DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    // ... your existing code ...
    
    // Initialize organizer animations
    initOrganizerAnimations();
});