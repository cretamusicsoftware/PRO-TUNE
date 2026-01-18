# PRO-TUNE: High-Precision Pitch Detection Engine

A real-time instrument tuner and vocal pitch analyzer built with the **Web Audio API**. This project moves beyond s# PRO-TUNE: High-Precision Pitch Detection Engine

A real-time instrument tuner and vocal pitch analyzer built with the **Web Audio API**. This project moves beyond standard Fourier Transforms to implement a custom Autocorrelation algorithm for sub-cent frequency accuracy.

## 🛠 Engineering & Math

- **Time-Domain Analysis:** Utilizes 32-bit `Float32Array` buffers via `getFloatTimeDomainData` to capture raw waveform periodicity without the bit-depth loss of standard visualizers.
- **Autocorrelation (YIN-Lite):** Implements a mathematical comparison of a signal against a time-shifted version of itself to identify the Fundamental Frequency ($f_0$) by detecting the period of maximum correlation.
- **Root Mean Square (RMS) Gating:** Intelligent signal-level detection to prevent "ghost notes" and noise-floor interference during low-volume input.
- **Logarithmic Pitch Mapping:** Converts raw Hertz data into MIDI and Cents using the logarithmic constant: $1200 \cdot \log_2(f_1 / f_2)$.

## 🚀 Performance Features

- **Zero-Latency Monitoring:** Optimized micro-looping for real-time feedback with a 60fps needle update.
- **Cent-Precision Meter:** A high-resolution UI representing the 100-cent interval between chromatic semitones.
- **Adaptive Thresholding:** Ignores non-harmonic transients to focus exclusively on periodic tonal data.

## 🧠 Concepts Explored

- Digital Signal Analysis (DSA)
- Periodic Waveform Symmetry
- Logarithmic Pitch Scales (Cents vs. Hertz)
- Human Interface Design for Precision Tuningtandard Fourier Transforms to implement a custom Autocorrelation algorithm for sub-cent frequency accuracy.

## 🛠 Engineering & Math

- **Time-Domain Analysis:** Utilizes 32-bit `Float32Array` buffers via `getFloatTimeDomainData` to capture raw waveform periodicity without the bit-depth loss of standard visualizers.
- **Autocorrelation (YIN-Lite):** Implements a mathematical comparison of a signal against a time-shifted version of itself to identify the Fundamental Frequency ($f_0$) by detecting the period of maximum correlation.
- **Root Mean Square (RMS) Gating:** Intelligent signal-level detection to prevent "ghost notes" and noise-floor interference during low-volume input.
- **Logarithmic Pitch Mapping:** Converts raw Hertz data into MIDI and Cents using the logarithmic constant: $1200 \cdot \log_2(f_1 / f_2)$.

## 🚀 Performance Features

- **Zero-Latency Monitoring:** Optimized micro-looping for real-time feedback with a 60fps needle update.
- **Cent-Precision Meter:** A high-resolution UI representing the 100-cent interval between chromatic semitones.
- **Adaptive Thresholding:** Ignores non-harmonic transients to focus exclusively on periodic tonal data.

## 🧠 Concepts Explored

- Digital Signal Analysis (DSA)
- Periodic Waveform Symmetry
- Logarithmic Pitch Scales (Cents vs. Hertz)
- Human Interface Design for Precision Tuning

![preview img](/PRO-TUNE-High-Precision-Pitch-Tracker.png)
