// Glitch Effect Implementation
document.addEventListener('DOMContentLoaded', function() {
    // Apply glitch effect to elements with .glitch class
    const glitchElements = document.querySelectorAll('.glitch');
    
    glitchElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.animation = 'glitch-effect 0.5s infinite';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.animation = 'none';
        });
    });
    
    // Random glitch effect on the whole page occasionally
    setInterval(() => {
        if (Math.random() > 0.9) { // 10% chance to trigger
            document.body.classList.add('glitch-all');
            setTimeout(() => {
                document.body.classList.remove('glitch-all');
            }, 200);
        }
    }, 5000);
});