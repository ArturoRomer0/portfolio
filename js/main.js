document.addEventListener('DOMContentLoaded', () => {
    initCustomCursor();
    initTerminalAnimation();
    initScrollAnimations();
    initNavbarScroll();
});

// Custom Cursor
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    if (!cursor) return;

    // Check if device supports hover (mouse)
    if (window.matchMedia('(pointer: coarse)').matches) {
        cursor.style.display = 'none';
        return;
    }

    const interactiveSelectors = 'a, button, .card, .btn';
    const interactives = document.querySelectorAll(interactiveSelectors);

    // Track mouse movement
    document.addEventListener('mousemove', (e) => {
        cursor.style.opacity = '1';
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
    });

    // Hover effect
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
}

// Terminal Animation (Typing effect)
function initTerminalAnimation() {
    const commandElement = document.getElementById('typing-command');
    const initialCursor = document.getElementById('initial-cursor');
    const terminalOutput = document.getElementById('terminal-output');
    const currentLine = document.getElementById('current-line');
    
    if (!commandElement) return;

    const commandText = 'whoami';
    let charIndex = 0;
    const typeSpeedMs = 120; // Typing speed

    // Start with a small delay
    setTimeout(() => {
        typeCharacter();
    }, 800);

    function typeCharacter() {
        if (charIndex < commandText.length) {
            commandElement.textContent += commandText.charAt(charIndex);
            charIndex++;
            setTimeout(typeCharacter, typeSpeedMs + (Math.random() * 50)); // Add slight randomness for realism
        } else {
            // Typing finished
            initialCursor.classList.remove('active');
            initialCursor.style.opacity = '0';
            
            // Wait slightly before showing output
            setTimeout(() => {
                terminalOutput.classList.remove('hidden');
                
                // Show lines progressively
                const lines = terminalOutput.querySelectorAll('.output-line');
                lines.forEach((line, index) => {
                    setTimeout(() => {
                        line.classList.add('visible');
                    }, index * 100);
                });

                // Show next prompt line
                setTimeout(() => {
                    currentLine.classList.remove('hidden');
                }, lines.length * 100 + 300);
            }, 400);
        }
    }
}

// Scroll Fade Animations (Intersection Observer)
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.scroll-fade');
    if (fadeElements.length === 0) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px', // Trigger slightly before it comes fully into view
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));
}

// Navbar styling on scroll
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}
