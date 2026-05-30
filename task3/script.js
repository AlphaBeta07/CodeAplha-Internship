const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    body.classList.toggle('dark-theme');
    if (body.classList.contains('light-theme')) {
        icon.classList.remove('fa-sun'); icon.classList.add('fa-moon');
    } else {
        icon.classList.remove('fa-moon'); icon.classList.add('fa-sun');
    }
    updateParticles();
});

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => navLinks.classList.toggle('active'));
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('active'));
});

const roles = ["Frontend Developer", "Web Developer", "Student Ambassador", "AI Enthusiast"];
let roleIndex = 0; let charIndex = 0; let isDeleting = false;
const typingElement = document.querySelector('.typing-text');

function type() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }
    
    let typeSpeed = isDeleting ? 50 : 100;
    if (!isDeleting && charIndex === currentRole.length) { typeSpeed = 2000; isDeleting = true; } 
    else if (isDeleting && charIndex === 0) { isDeleting = false; roleIndex = (roleIndex + 1) % roles.length; typeSpeed = 500; }
    setTimeout(type, typeSpeed);
}
setTimeout(type, 1000);

const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterValue = btn.getAttribute('data-filter');
        projectCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block'; setTimeout(() => card.style.opacity = '1', 10);
            } else {
                card.style.opacity = '0'; setTimeout(() => card.style.display = 'none', 300);
            }
        });
    });
});

const revealElements = document.querySelectorAll('.reveal');
function checkReveal() {
    const triggerBottom = window.innerHeight * 0.85;
    revealElements.forEach(el => {
        if (el.getBoundingClientRect().top < triggerBottom) el.classList.add('active');
    });
}
window.addEventListener('scroll', checkReveal);
checkReveal();

const backToTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) backToTop.classList.add('active');
    else backToTop.classList.remove('active');
});

function updateParticles() {
    if(typeof particlesJS === 'undefined') return;
    const isLight = document.body.classList.contains('light-theme');
    particlesJS('particles-js', {
        "particles": {
            "number": { "value": 50 },
            "color": { "value": isLight ? "#3b82f6" : "#ffffff" },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.3 },
            "size": { "value": 3 },
            "line_linked": { "enable": true, "color": isLight ? "#94a3b8" : "#ffffff", "opacity": 0.2 },
            "move": { "enable": true, "speed": 2 }
        },
        "interactivity": { "events": { "onhover": { "enable": true, "mode": "grab" } } }
    });
}
updateParticles();
