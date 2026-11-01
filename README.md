# Snake Water Gun 3.0 🐍💧🔫

<p align="center">
  <a href="https://harshverse-svg.github.io/snake-water-gun/"><img src="https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-4F5BD5?style=for-the-badge&logo=github" alt="Live Demo" /></a>
  <img src="https://img.shields.io/badge/Audio-Procedural%20Web%20Audio%20API-00e5ff?style=for-the-badge" alt="Web Audio API" />
  <img src="https://img.shields.io/badge/AI-Markov%20Predictive%20Engine-ff5722?style=for-the-badge" alt="Predictive AI" />
  <img src="https://img.shields.io/badge/Engine-Vanilla%20JS%20%26%20CSS3-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="Vanilla JS" />
  <img src="https://img.shields.io/badge/Storage-Local%20Persistence-7c3aed?style=for-the-badge" alt="Local Storage" />
  <a href="https://github.com/harshverse-svg/snake-water-gun"><img src="https://img.shields.io/badge/License-MIT-gray?style=for-the-badge" alt="License" /></a>
</p>

<p align="center">
  <strong>The legendary South Asian playground game reimagined as a high-intensity cyberpunk browser arena.</strong><br>
  <em>Featuring real-time Web Audio API procedural sound synthesis, adaptive Markov prediction AI, competitive Elo rankings, and dynamic CRT scanline aesthetics.</em>
</p>

---

## 🌐 Live Arena

Play the game live directly in your browser:  
👉 **[https://harshverse-svg.github.io/snake-water-gun/](https://harshverse-svg.github.io/snake-water-gun/)**

---

## 📜 Game Rules

| Choice | Beats | Rationale | Loses To |
| :---: | :---: | :--- | :---: |
| 🐍 **Snake** | 💧 **Water** | Snake drinks the water | 🔫 **Gun** |
| 💧 **Water** | 🔫 **Gun** | Water douses/disables the gun | 🐍 **Snake** |
| 🔫 **Gun** | 🐍 **Snake** | Gun shoots the snake | 💧 **Water** |

- Identical choices result in a **Deadlock / Tie**.
- **Objective**: First player to score **5 points** wins the match.

---

## ⚡ Game Features & Systems

### 1. 🔊 Real-Time Procedural Sound Engine
Zero static MP3/WAV files. All sound effects are synthesized on the fly via the browser's native **Web Audio API**:
- **Tension Beeps**: Microtonal countdown beeps as choices reveal.
- **Victory Chords**: Dual-harmonic sine/triangle chords on winning rounds.
- **Defeat Distortion**: Detuned low-frequency buzzer on round loss.
- **Match Point Heartbeat**: Sub-bass rhythmic pulse triggered whenever the match reaches 4–4 or match point.
- **Audio Control**: In-game volume slider and instant mute toggle.

### 2. 🤖 Predictive AI Opponent (Difficulty Modes)
- **EASY**: Pure pseudo-random selection (ideal for casual play).
- **MEDIUM**: Analyzes user move distribution to bias countering the most frequent choices.
- **HARD**: Employs an adaptive **Markov chain model** tracking sequences across your previous 8 turns to anticipate pattern repetition and psychological counter-moves.

### 3. 💥 Combo Multipliers & Visual Feedback
- **2 Wins**: `DOUBLE STRIKE` (1.2x XP)
- **3 Wins**: `HAT TRICK 🔥` (1.3x XP)
- **4 Wins**: `DOMINATING!` (1.4x XP)
- **5+ Wins**: `UNSTOPPABLE!!` (1.5x XP + screen shake effect)
- **Deficit Reversal**: `COMEBACK!` callout when flipping a match deficit.

### 4. 📊 Persistent Career & Elo Telemetry
Stored completely client-side in `localStorage`:
- Live **Elo Rating** that recalibrates after every match.
- Lifetime win/loss/tie tracking, highest win streak, and round count.
- Move affinity diagnostics showing your most played and most successful choices.

### 5. 🎨 4 Cyberpunk Thematic Arenas
Instantly switchable via the in-game UI:
- **Cyber Blue**: Cyan neon on midnight obsidian.
- **Jungle**: Radioactive green on dark moss.
- **Blood Arena**: Infrared crimson on dark burgundy.
- **Legendary**: Sovereign gold on matte obsidian.

---

## 🕹️ Controls

- **Mouse / Touch**: Tap the interactive choice cards (Snake, Water, Gun).
- **Keyboard Shortcuts**:
  - `1`: Select Snake 🐍
  - `2`: Select Water 💧
  - `3`: Select Gun 🔫
  - `Space`: Next round / Restart match

---

## 🛠️ Local Development

### 1. Clone
```bash
git clone https://github.com/harshverse-svg/snake-water-gun.git
cd snake-water-gun
```

### 2. Run
Open `index.html` in your browser, or start a local server:
```bash
python -m http.server 8000
```
Navigate to `http://localhost:8000`.

---

## 📄 License

Distributed under the [MIT License](LICENSE).
