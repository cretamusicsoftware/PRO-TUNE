let audioCtx;
let analyser;
let buffer;
let isScanning = false;

const noteStrings = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

async function initTuner() {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const source = audioCtx.createMediaStreamSource(stream);
    
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 2048; // Higher FFT size for better buffer resolution
    buffer = new Float32Array(analyser.fftSize);
    
    source.connect(analyser);
    isScanning = true;
    update();
}

// THE MATH: YIN-Lite Autocorrelation Algorithm
function autoCorrelate(buf, sampleRate) {
    // 1. Root Mean Square (Is the signal loud enough?)
    let rms = 0;
    for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i];
    rms = Math.sqrt(rms / buf.length);
    if (rms < 0.01) return -1; // Too quiet

    // 2. Autocorrelation loop
    let r1 = 0, r2 = buf.length - 1;
    const threshold = 0.2;

    // We only look for frequencies between 50Hz and 1000Hz (Guitar/Vocal range)
    for (let i = 0; i < buf.length / 2; i++) {
        let c = 0;
        for (let j = 0; j < buf.length / 2; j++) {
            c += buf[j] * buf[j + i];
        }
        if (i > 0 && c > r1) {
            r1 = c;
            r2 = i;
        }
        // If we found a strong peak, stop
        if (c > 0.9 && i > 0) break; 
    }

    // Convert period to Frequency
    return sampleRate / r2;
}

function getNote(frequency) {
    const noteNum = 12 * (Math.log(frequency / 440) / Math.log(2));
    return Math.round(noteNum) + 69;
}

function getCents(frequency, note) {
    return Math.floor(1200 * Math.log2(frequency / (440 * Math.pow(2, (note - 69) / 12))));
}

function update() {
    if (!isScanning) return;

    analyser.getFloatTimeDomainData(buffer);
    const freq = autoCorrelate(buffer, audioCtx.sampleRate);

    if (freq !== -1 && freq < 1000) {
        const midiNote = getNote(freq);
        const noteName = noteStrings[midiNote % 12];
        const cents = getCents(freq, midiNote);

        document.getElementById('note-letter').innerText = noteName;
        document.getElementById('frequency-display').innerText = `${freq.toFixed(2)} Hz`;
        
        // Needle movement: Cent range is -50 to +50
        const needlePos = 50 + cents; 
        document.getElementById('needle').style.left = `${needlePos}%`;
    }

    requestAnimationFrame(update);
}

document.getElementById('mic-toggle').onclick = (e) => {
    if (!audioCtx) {
        initTuner();
        e.target.innerText = "STOP ENGINE";
        e.target.classList.add('active');
    } else {
        isScanning = !isScanning;
        e.target.innerText = isScanning ? "STOP ENGINE" : "START ENGINE";
        e.target.classList.toggle('active');
    }
};