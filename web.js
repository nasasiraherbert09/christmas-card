function createSnow() {
    const container = document.getElementById('snow-container');
    const snowflakeCount = 50;

    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');

        // Randomize size (between 2px and 7px)
        const size = Math.random() * 5 + 2 + 'px';
        snowflake.style.width = size;
        snowflake.style.height = size;

        // Randomize starting position (left 0 to 100%)
        snowflake.style.left = Math.random() * 100 + '%';

        // Randomize animation duration (between 5s and 10s)
        snowflake.style.animationDuration = Math.random() * 5 + 5 + 's';

        // Randomize animation delay so they don't all fall at once
        snowflake.style.animationDelay = Math.random() * 5 + 's';

        container.appendChild(snowflake);
    }
}

// Start the snow when the window loads
window.addEventListener('load', createSnow);
const musicBtn = document.getElementById('music-toggle');
const audio = document.getElementById('holiday-audio');
const icon = musicBtn.querySelector('i');

musicBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        musicBtn.classList.add('playing');
        icon.classList.remove('fa-music');
        icon.classList.add('fa-pause'); // Changes icon to pause
    } else {
        audio.pause();
        musicBtn.classList.remove('playing');
        icon.classList.remove('fa-pause');
        icon.classList.add('fa-music'); // Changes back to music icon
    }
});