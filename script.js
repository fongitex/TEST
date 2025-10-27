// Animation d'entrée pour les boutons
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.test-button');
    
    buttons.forEach((button, index) => {
        button.style.opacity = '0';
        button.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            button.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            button.style.opacity = '1';
            button.style.transform = 'translateY(0)';
        }, 300 + (index * 200));
    });
    
    // Effet de pulsation sur les boutons au survol
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-5px) scale(1)';
        });
    });
    
    // Animation pour la boîte d'information
    const infoBox = document.querySelector('.info-box');
    if (infoBox) {
        infoBox.style.opacity = '0';
        setTimeout(() => {
            infoBox.style.transition = 'opacity 0.8s ease';
            infoBox.style.opacity = '1';
        }, 1000);
    }
});