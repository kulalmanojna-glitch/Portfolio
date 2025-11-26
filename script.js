// ===== DARK/LIGHT MODE TOGGLE FUNCTIONALITY =====

// Get the theme toggle button element
const themeToggle = document.getElementById('theme-toggle');

// Check if user has a saved theme preference in browser storage
// If no preference is saved, default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';

// Apply the saved theme when page loads
if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>'; // Show sun icon in dark mode
}

// Add click event listener to theme toggle button
themeToggle.addEventListener('click', () => {
    // Toggle the dark-mode class on the body element
    document.body.classList.toggle('dark-mode');
    
    // Check if dark mode is currently active
    const isDarkMode = document.body.classList.contains('dark-mode');
    
    // Update button icon based on current mode
    if (isDarkMode) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('theme', 'dark'); // Save preference
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', 'light'); // Save preference
    }
});


// ===== PROJECT LINK CLICK ALERTS =====

// Get all project link elements
const projectLinks = document.querySelectorAll('.project-link');

// Add click event listener to each project link
projectLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Prevent default link behavior (navigating to href)
        e.preventDefault();
        
        // Get the project name from the data attribute
        const projectName = link.getAttribute('data-project');
        
        // Show alert with project name
        alert(`You clicked on: ${projectName}\n\nThis is a demo portfolio. In a real portfolio, this would link to the live project or GitHub repository.`);
    });
});


// ===== SMOOTH SCROLLING (BONUS FEATURE) =====

// This adds smooth scrolling behavior to any anchor links
// (useful if you add navigation links in the future)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


// ===== ANIMATION ON SCROLL (BONUS FEATURE) =====

// Add a fade-in animation when elements come into view
// This creates a more dynamic user experience

// Function to check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Get all sections and cards
const sections = document.querySelectorAll('.section');
const cards = document.querySelectorAll('.skill-card, .project-card, .contact-card');

// Add initial opacity for animation effect
cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

// Function to handle scroll animations
function handleScrollAnimation() {
    cards.forEach(card => {
        if (isInViewport(card)) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
}

// Run animation check on page load and scroll
window.addEventListener('scroll', handleScrollAnimation);
window.addEventListener('load', handleScrollAnimation);


// ===== CONSOLE MESSAGE (EASTER EGG) =====

// Fun message for developers who check the console
console.log('%c👋 Hello, fellow developer!', 'color: #2563eb; font-size: 20px; font-weight: bold;');
console.log('%cThanks for checking out my portfolio code. Feel free to reach out if you\'d like to collaborate!', 'color: #64748b; font-size: 14px;');
