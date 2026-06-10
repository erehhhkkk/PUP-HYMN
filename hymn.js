// script.js

const audio = document.getElementById('hymnAudio');
const wrapper = document.getElementById('lyrics-wrapper');
const playBtn = document.getElementById('playBtn');
const progressFill = document.getElementById('progress-fill');
const progressContainer = document.getElementById('progress-container');
const lines = document.querySelectorAll('.lyric-line');
const speedBtns = document.querySelectorAll('.speed-btn');

// Timing ng lyrics 
const syncData = [0, 12, 15, 18, 24, 29, 36, 41, 47, 53, 56, 61, 68, 74, 81, 86, 90, 95];

// Playback Speed (pili kung normal, mabagal o mabilis)
speedBtns.forEach(btn => {
    btn.onclick = () => {
        audio.playbackRate = parseFloat(btn.dataset.speed);
        speedBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    };
});

// Para pwede i-adjust yung bar sa baba
progressContainer.onclick = (e) => {
    const rect = progressContainer.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    audio.currentTime = pos * audio.duration;
};

// loop sa progress bar at active na lyrics
function update() {
    if (!audio.paused) {
        const progress = (audio.currentTime / audio.duration) * 100;
        progressFill.style.width = progress + "%";

        let activeIndex = 0;
        for (let i = 0; i < syncData.length; i++) {
            if (audio.currentTime >= syncData[i]) activeIndex = i;
        }

        lines.forEach((line, idx) => {
            if (idx === activeIndex) {
                line.classList.add('active-line');
                const offset = line.offsetTop - 130;
                wrapper.style.transform = `translateY(-${offset}px)`;
            } else {
                line.classList.remove('active-line');
            }
        });
    }
    requestAnimationFrame(update);
}

// Button para Play/Pause
playBtn.onclick = () => {
    if (audio.paused) { 
        audio.play(); 
        playBtn.innerHTML = "PAUSE ⏸"; 
        update(); 
    } else { 
        audio.pause(); 
        playBtn.innerHTML = "PLAY ▶"; 
    }
};

// pag tapos na audio babalik sa first line pero naka pause
audio.onended = () => { 
    playBtn.innerHTML = "PLAY ▶"; 
    progressFill.style.width = "0%";
    wrapper.style.transform = `translateY(0px)`;
};