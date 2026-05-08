document.addEventListener('DOMContentLoaded', () => {
    const bow = document.getElementById('bow-trigger');
    const ribbons = document.querySelectorAll('.ribbon');
    const countdownLayer = document.getElementById('countdown-layer');
    const revealLayer = document.getElementById('reveal-layer');
    const timerText = document.getElementById('timer-text');
    
    let isLaunching = false;

    const launch = () => {
        if (isLaunching) return;
        isLaunching = true;
        
        // 1. Untie the bow and pull ribbons
        bow.classList.add('open');
        ribbons.forEach(ribbon => ribbon.classList.add('open'));
        
        // 2. Start Countdown Sequence
        setTimeout(() => {
            countdownLayer.classList.add('active');
            
            let timeLeft = 5;
            timerText.textContent = timeLeft;
            
            // Add a little pop animation to the number each tick
            timerText.style.transition = 'transform 0.1s';
            
            const countdownInterval = setInterval(() => {
                timeLeft--;
                
                if (timeLeft > 0) {
                    timerText.textContent = timeLeft;
                    // Trigger pop
                    timerText.style.transform = 'scale(1.2)';
                    setTimeout(() => { timerText.style.transform = 'scale(1)'; }, 150);
                } else {
                    clearInterval(countdownInterval);
                    timerText.textContent = "BOOM!";
                    timerText.style.fontSize = "8rem";
                    if (window.innerWidth <= 768) {
                        timerText.style.fontSize = "5rem";
                    }
                    timerText.style.transform = 'scale(1.3)';
                    
                    // 3. Hide countdown, show emotional reveal
                    setTimeout(() => {
                        countdownLayer.classList.remove('active');
                        revealLayer.classList.add('active');
                    }, 800); // Pause briefly on BOOM!
                }
            }, 1000); // 1 second per tick
            
        }, 800); // Wait for bow and ribbon untie animation to mostly finish
    };

    // Click event to start
    bow.addEventListener('click', launch);

    // Scroll event: launch when scrolled down
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50 && !isLaunching) {
            launch();
        }
    });
});
