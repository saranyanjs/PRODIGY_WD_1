// Particles Effect
function createParticles() {
    const container = document.getElementById('particles-js');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 4 + 1;
        const startPosX = Math.random() * 100;
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 10;
        
        // Randomly select one of three neon colors
        let colorClass;
        let rand = Math.random();
        if(rand > 0.6) {
           colorClass = 'var(--neon-purple)';
        } else if (rand > 0.3) {
           colorClass = 'var(--neon-green)';
        } else {
           colorClass = 'var(--neon-blue)';
        }

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${startPosX}vw`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.background = colorClass;
        particle.style.boxShadow = `0 0 10px ${colorClass}, 0 0 20px ${colorClass}`;

        container.appendChild(particle);
    }
}

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');

const colorStops = [
    [5, 5, 8],     // Home (Dark Blue)
    [15, 8, 30],   // Games (Dark Purple)
    [5, 25, 12],   // Leaderboard (Dark Green)
    [25, 5, 15],   // Community (Dark Magenta)
    [5, 15, 25]    // Contact (Dark Cyan)
];

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const scrollFraction = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    
    // Calculate which color segment we are currently in
    const totalSegments = colorStops.length - 1;
    const rawIndex = scrollFraction * totalSegments;
    const currentIndex = Math.min(Math.floor(rawIndex), totalSegments - 1);
    const progress = rawIndex - currentIndex;

    // Interpolate colors
    const startColor = colorStops[currentIndex];
    const endColor = colorStops[currentIndex + 1];

    const r = Math.round(startColor[0] + (endColor[0] - startColor[0]) * progress);
    const g = Math.round(startColor[1] + (endColor[1] - startColor[1]) * progress);
    const b = Math.round(startColor[2] + (endColor[2] - startColor[2]) * progress);

    document.documentElement.style.setProperty('--bg-color', `rgb(${r}, ${g}, ${b})`);
});

// Active Link Highlighting with Intersection Observer
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-item');

const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -70% 0px', // Trigger when section is around top-middle
    threshold: 0
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => link.classList.remove('active'));
            
            const id = entry.target.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav-item[href="#${id}"]`);
            if (correspondingLink) {
                correspondingLink.classList.add('active');
            }
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
});
