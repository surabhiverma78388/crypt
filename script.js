/* ============================================
   DIGITAL CRYPT — Core JavaScript
   ============================================ */

// ── Fake Debug Logs (Red Herrings for Console Snoopers) ──
console.log('%c[SYSTEM] Initializing crypt_engine v3.2.1...', 'color: #00ff88; font-family: monospace');
console.log('%c[DEBUG] master_key = "PHANTOM-X7-DELTA"', 'color: #555; font-family: monospace');
console.log('%c[WARNING] Fallback password: echo-bravo-9', 'color: #ff3355; font-family: monospace');
console.log('%c[SYSTEM] Auth token: eyJhbGciOiJIUzI1NiJ9.FAKE_TOKEN', 'color: #555; font-family: monospace');
console.log('%c[DEBUG] process.env.SECRET_INPUT = 42', 'color: #555; font-family: monospace');
console.log('%c[SYSTEM] Override code: 9X4-NEBULA — Status: REVOKED', 'color: #555; font-family: monospace');

// ── Decoy Functions (Tempting names that lead nowhere) ──
function _getSecretKey() { return "NICE_TRY_DETECTIVE_😏"; }
function _bypassAuth() { console.log('%c🚨 ACCESS DENIED — Intrusion attempt logged.', 'color: #ff3355; font-weight: bold'); return false; }
function _revealAnswer() { return atob("VGhpcyBpc24ndCB0aGUgYW5zd2VyLiBLZWVwIGxvb2tpbmcu"); }
function _unlockTrack() { return "ERROR: Track is already unlocked. You're wasting time here."; }
function _dumpMemory() { return Array.from({length: 16}, () => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')).join(' '); }
function _getFlag() { return "CTF{not_a_real_flag_but_nice_try_" + Math.random().toString(36).slice(2) + "}"; }

// ── Matrix Rain ──────────────────────────────
function initMatrixRain() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*(){}[]|;:<>?/~`±§';
  const fontSize = 14;
  const columns = Math.floor(canvas.width / fontSize);
  const drops = Array(columns).fill(1);

  function draw() {
    ctx.fillStyle = 'rgba(10, 10, 15, 0.06)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--track-color').trim() || '#00ff88';
    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  setInterval(draw, 45);

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// ── Floating Particles ───────────────────────
function initParticles() {
  const container = document.getElementById('particles-container');
  if (!container) return;

  for (let i = 0; i < 40; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 4 + 's';
    particle.style.animationDuration = (3 + Math.random() * 4) + 's';
    container.appendChild(particle);
  }
}

// ── Track Logic Functions (Obfuscated names) ─
// These are the core computation functions for each track
// Variable names are intentionally obscure to prevent source-reading cheats

// Track Alpha: Factorial
function _0xA1(n) {
  if (n <= 1) return 1;
  let _r = 1;
  for (let _i = 2; _i <= n; _i++) _r *= _i;
  return _r;
}

// Track Beta: Fibonacci
function _0xB2(n) {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  let _a = 0, _b = 1;
  for (let _i = 2; _i <= n; _i++) {
    let _t = _a + _b;
    _a = _b;
    _b = _t;
  }
  return _b;
}

// Track Gamma: Sum of Digits
function _0xC3(n) {
  let _s = 0;
  let _n = Math.abs(n);
  while (_n > 0) {
    _s += _n % 10;
    _n = Math.floor(_n / 10);
  }
  return _s;
}

// ── Decoy Logic Functions (Fake — lead nowhere) ──
function _0xD4(n) { return n * n + 7; }  // Fake quadratic
function _0xE5(n) { return (n * 31337) % 256; }  // Fake hash
function _0xF6(n) { let r = 0; for(let i = 1; i <= n; i++) r += i; return r; }  // Triangle numbers
function _0xG7(n) { return parseInt(n.toString(2).split('').reverse().join(''), 2); }  // Bit reversal

// ── Track Configuration ──────────────────────
const TRACK_CONFIG = {
  alpha: {
    fn: _0xA1,
    min: 1,
    max: 12,
    secretInput: 5,
    secretOutput: 120,
    label: 'ALPHA',
    usbKey: '42',
    leetcodeNum: '70',
    leetcodeName: 'Climbing Stairs',
    leetcodeUrl: 'https://leetcode.com/problems/climbing-stairs/',
    decodedWord: 'BYTE'
  },
  beta: {
    fn: _0xB2,
    min: 1,
    max: 15,
    secretInput: 6,
    secretOutput: 8,
    label: 'BETA',
    usbKey: '13',
    leetcodeNum: '509',
    leetcodeName: 'Fibonacci Number',
    leetcodeUrl: 'https://leetcode.com/problems/fibonacci-number/',
    decodedWord: null
  },
  gamma: {
    fn: _0xC3,
    min: 1,
    max: 999,
    secretInput: 123,
    secretOutput: 6,
    label: 'GAMMA',
    usbKey: '97',
    leetcodeNum: '258',
    leetcodeName: 'Add Digits',
    leetcodeUrl: 'https://leetcode.com/problems/add-digits/',
    decodedWord: null
  }
};

// Decoy config object (misleading)
const _TRACK_DELTA = { fn: _0xD4, secretInput: 42, secretOutput: 1771, usbKey: 'PHANTOM', label: 'DELTA' };
const _TRACK_OMEGA = { fn: _0xE5, secretInput: 99, secretOutput: 163, usbKey: 'NEBULA', label: 'OMEGA' };

// ── Decode Verification (Cipher decode check) ──
function initDecodeVerification(trackName) {
  const config = TRACK_CONFIG[trackName];
  if (!config || !config.decodedWord) return;

  const input = document.getElementById('decode-verify-input');
  const btn = document.getElementById('decode-verify-btn');
  const errorMsg = document.getElementById('decode-verify-error');

  if (!input || !btn) return;

  let attempts = 0;

  function handleDecodeVerify() {
    const val = input.value.trim().toUpperCase();
    input.classList.remove('error', 'success');
    if (errorMsg) errorMsg.classList.remove('visible');

    if (val === '') {
      input.classList.add('error');
      if (errorMsg) {
        errorMsg.textContent = '⚠ Enter the decoded word from the cipher.';
        errorMsg.classList.add('visible');
      }
      return;
    }

    if (val === config.decodedWord) {
      // Correct!
      input.classList.add('success');
      input.disabled = true;
      btn.disabled = true;
      btn.style.opacity = '0.5';

      // Show the success popup
      showDecodePopup(config.decodedWord);
    } else {
      // Wrong
      attempts++;
      input.classList.add('error');
      if (errorMsg) {
        const msgs = [
          '⚠ INCORRECT. Try decoding the cipher again.',
          '⚠ Wrong word. Each pair of digits = one ASCII character.',
          '⚠ Still not right. Think: nibbles → bytes → ASCII.',
          '⚠ DENIED. The cipher holds the answer. Decode carefully.'
        ];
        errorMsg.textContent = msgs[Math.min(attempts - 1, msgs.length - 1)];
        errorMsg.classList.add('visible');
      }
    }
  }

  btn.addEventListener('click', handleDecodeVerify);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleDecodeVerify();
  });
}

// ── Decode Success Popup ─────────────────────
function showDecodePopup(decodedWord) {
  const overlay = document.createElement('div');
  overlay.classList.add('decode-popup-overlay');
  overlay.innerHTML = `
    <div class="decode-popup">
      <div class="decode-popup-icon">🎉</div>
      <div class="decode-popup-title">WELL DONE!</div>
      <div class="decode-popup-subtitle">You decoded it: <span class="highlight-green">${decodedWord}</span></div>
      <div class="decode-popup-instruction">
        Now <span class="highlight-cyan">inspect the page</span> and find the element with<br>
        <span class="highlight-yellow">#${decodedWord.toLowerCase()}</span> as its ID.
      </div>
      <div class="decode-popup-hint">Right-click → Inspect Element → Search the DOM</div>
      <button class="decode-popup-close" id="decode-popup-close">GOT IT →</button>
    </div>
  `;
  document.body.appendChild(overlay);

  // Animate in
  setTimeout(() => overlay.classList.add('active'), 50);

  // Close button handler
  const closeBtn = document.getElementById('decode-popup-close');
  closeBtn.addEventListener('click', () => {
    overlay.classList.remove('active');
    setTimeout(() => overlay.remove(), 400);
  });

  // Also close on overlay click (outside popup)
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
      setTimeout(() => overlay.remove(), 400);
    }
  });
}

// ── Error Messages (Themed) ──────────────────
const ERROR_MESSAGES = {
  empty: '⚠ Feed me a number, human.',
  nan: '⚠ The Crypt speaks only in numbers.',
  negative: '⚠ The Crypt doesn\'t deal in negatives.',
  decimal: '⚠ Integers only, detective.',
  tooSmall: '⚠ Value too small. Minimum: ',
  tooLarge: '⚠ Too powerful. The Crypt can\'t handle this energy. Maximum: ',
  zero: '⚠ Zero is the void. Try something meaningful.'
};

// ── Main Execution Logic ─────────────────────
function initTrack(trackName) {
  const config = TRACK_CONFIG[trackName];
  if (!config) return;

  const inputField = document.getElementById('crypt-input');
  const executeBtn = document.getElementById('execute-btn');
  const outputDisplay = document.getElementById('output-display');
  const riddleSection = document.getElementById('riddle-section');
  const storySection = document.getElementById('story-section');
  const passwordHint = document.getElementById('password-hint');

  if (!inputField || !executeBtn || !outputDisplay) return;

  // Only allow numeric input + sanitize paste
  inputField.addEventListener('input', (e) => {
    let val = e.target.value;
    // Allow minus sign only for showing error later
    val = val.replace(/[^0-9\-\.]/g, '');
    e.target.value = val;
  });

  inputField.addEventListener('paste', (e) => {
    setTimeout(() => {
      inputField.value = inputField.value.replace(/[^0-9\-\.]/g, '');
    }, 10);
  });

  // Execute on button click
  executeBtn.addEventListener('click', () => executeLogic(config, inputField, outputDisplay, riddleSection, storySection, passwordHint));

  // Execute on Enter key
  inputField.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      executeLogic(config, inputField, outputDisplay, riddleSection, storySection, passwordHint);
    }
  });
}

function executeLogic(config, inputField, outputDisplay, riddleSection, storySection, passwordHint) {
  const raw = inputField.value.trim();

  // Clear previous state
  inputField.classList.remove('error');
  outputDisplay.classList.remove('has-result');

  // Validation
  if (raw === '') {
    showError(outputDisplay, inputField, ERROR_MESSAGES.empty);
    return;
  }

  const num = Number(raw);

  if (isNaN(num)) {
    showError(outputDisplay, inputField, ERROR_MESSAGES.nan);
    return;
  }

  if (num < 0) {
    showError(outputDisplay, inputField, ERROR_MESSAGES.negative);
    return;
  }

  if (!Number.isInteger(num)) {
    showError(outputDisplay, inputField, ERROR_MESSAGES.decimal);
    return;
  }

  if (num === 0) {
    showError(outputDisplay, inputField, ERROR_MESSAGES.zero);
    return;
  }

  if (num < config.min) {
    showError(outputDisplay, inputField, ERROR_MESSAGES.tooSmall + config.min);
    return;
  }

  if (num > config.max) {
    showError(outputDisplay, inputField, ERROR_MESSAGES.tooLarge + config.max);
    return;
  }

  // Compute
  const result = config.fn(num);

  // Animate output
  showResult(outputDisplay, result);

  // If they found the secret input, show verification challenge
  if (num === config.secretInput && result === config.secretOutput) {
    setTimeout(() => {
      showVerificationChallenge(config, result);
    }, 800);
  }
}

function showError(outputDisplay, inputField, message) {
  inputField.classList.add('error');
  outputDisplay.classList.remove('has-result');
  outputDisplay.innerHTML = `<span class="output-error">${message}</span>`;

  setTimeout(() => inputField.classList.remove('error'), 400);
}

function showResult(outputDisplay, result) {
  outputDisplay.classList.add('has-result');

  // Typewriter effect for result
  const resultStr = String(result);
  outputDisplay.innerHTML = '<span class="output-value"></span>';
  const valueEl = outputDisplay.querySelector('.output-value');

  let i = 0;
  const typeInterval = setInterval(() => {
    if (i < resultStr.length) {
      valueEl.textContent += resultStr[i];
      i++;
    } else {
      clearInterval(typeInterval);
      // Add blinking cursor
      const cursor = document.createElement('span');
      cursor.classList.add('cursor-blink');
      valueEl.appendChild(cursor);
    }
  }, 80);
}

// ── Verification Challenge ────────────────────
function showVerificationChallenge(config, correctOutput) {
  const verifySection = document.getElementById('verify-section');
  if (!verifySection) return;

  // Show the verification section with animation
  verifySection.classList.add('visible');

  // Scroll to it smoothly
  setTimeout(() => {
    verifySection.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 200);

  const verifyInput = document.getElementById('verify-input');
  const verifyBtn = document.getElementById('verify-btn');
  const verifyError = document.getElementById('verify-error');
  const verifySuccess = document.getElementById('verify-success');
  let attempts = 0;

  if (!verifyInput || !verifyBtn) return;

  function handleVerify() {
    const val = verifyInput.value.trim();
    verifyInput.classList.remove('error', 'success');
    if (verifyError) verifyError.classList.remove('visible');
    if (verifySuccess) verifySuccess.classList.remove('visible');

    if (val === '') {
      verifyInput.classList.add('error');
      if (verifyError) {
        verifyError.textContent = '⚠ Enter the output you observed.';
        verifyError.classList.add('visible');
      }
      return;
    }

    if (val === String(correctOutput)) {
      // Correct!
      verifyInput.classList.add('success');
      verifyInput.disabled = true;
      verifyBtn.disabled = true;
      verifyBtn.style.opacity = '0.5';

      if (verifySuccess) verifySuccess.classList.add('visible');

      // Now reveal password hint + USB terminal
      setTimeout(() => {
        const passwordHint = document.getElementById('password-hint');
        if (passwordHint) passwordHint.classList.add('visible');
        const usbTerminal = document.getElementById('usb-terminal');
        if (usbTerminal) {
          usbTerminal.classList.add('visible');
          setTimeout(() => {
            usbTerminal.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 300);
        }
      }, 1200);
    } else {
      // Wrong
      attempts++;
      verifyInput.classList.add('error');
      if (verifyError) {
        const msgs = [
          '⚠ MISMATCH. Re-check the output above.',
          '⚠ Incorrect. Look at the terminal output carefully.',
          '⚠ Still wrong. The answer is on your screen.',
          '⚠ ACCESS DENIED. Observe the output value.'
        ];
        verifyError.textContent = msgs[Math.min(attempts - 1, msgs.length - 1)];
        verifyError.classList.add('visible');
      }
    }
  }

  verifyBtn.addEventListener('click', handleVerify);
  verifyInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleVerify();
  });
}

// ── Typewriter Effect for Generic Text ───────
function typewriterText(element, text, speed = 40) {
  element.textContent = '';
  let i = 0;
  const interval = setInterval(() => {
    if (i < text.length) {
      element.textContent += text[i];
      i++;
    } else {
      clearInterval(interval);
    }
  }, speed);
}

// ── USB Key Terminal ─────────────────────────
function initUSBTerminal(trackName) {
  const config = TRACK_CONFIG[trackName];
  if (!config) return;

  const keyInput = document.getElementById('usb-key-input');
  const decryptBtn = document.getElementById('decrypt-btn');
  const errorMsg = document.getElementById('usb-error-msg');

  if (!keyInput || !decryptBtn) return;

  function verify() {
    const val = keyInput.value.trim();
    keyInput.classList.remove('error', 'success');
    if (errorMsg) errorMsg.classList.remove('visible');

    if (val === '') {
      keyInput.classList.add('error');
      if (errorMsg) {
        errorMsg.textContent = '⚠ Enter the key from the USB drive.';
        errorMsg.classList.add('visible');
      }
      return;
    }

    if (val === config.usbKey) {
      // Correct key!
      keyInput.classList.add('success');
      keyInput.disabled = true;
      decryptBtn.disabled = true;
      decryptBtn.style.opacity = '0.5';
      playDecryptAnimation(config);
    } else {
      // Wrong key
      keyInput.classList.add('error');
      if (errorMsg) {
        errorMsg.textContent = '⚠ ACCESS DENIED. Invalid key. Check your USB document.';
        errorMsg.classList.add('visible');
      }
    }
  }

  decryptBtn.addEventListener('click', verify);
  keyInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') verify();
  });
}

// ── Decryption Animation ─────────────────────
function playDecryptAnimation(config) {
  // Create overlay
  const overlay = document.createElement('div');
  overlay.classList.add('decrypt-overlay');
  overlay.innerHTML = `
    <div class="decrypt-status" id="decrypt-status">DECRYPTING...</div>
    <div class="decrypt-bar-container">
      <div class="decrypt-bar" id="decrypt-bar"></div>
    </div>
  `;
  document.body.appendChild(overlay);

  // Animate
  setTimeout(() => overlay.classList.add('active'), 50);

  const bar = document.getElementById('decrypt-bar');
  const status = document.getElementById('decrypt-status');

  const messages = [
    'READING USB DATA...',
    'VERIFYING KEY INTEGRITY...',
    'DECRYPTING PAYLOAD...',
    'EXTRACTING COORDINATES...',
    'ACCESS GRANTED ✓'
  ];

  let progress = 0;
  const progressInterval = setInterval(() => {
    progress += Math.random() * 8 + 2;
    if (progress > 100) progress = 100;
    bar.style.width = progress + '%';

    // Update status messages
    const msgIdx = Math.min(Math.floor(progress / 25), messages.length - 1);
    status.textContent = messages[msgIdx];

    if (progress >= 100) {
      clearInterval(progressInterval);
      status.textContent = 'DECRYPTION COMPLETE ✓';
      status.style.animation = 'none';
      status.style.color = '#00ff88';

      setTimeout(() => {
        overlay.classList.remove('active');
        setTimeout(() => {
          overlay.remove();
          // Reveal the LeetCode card
          const leetcodeReveal = document.getElementById('leetcode-reveal');
          if (leetcodeReveal) {
            // Fill in the LeetCode data
            const numEl = leetcodeReveal.querySelector('.leetcode-number');
            const nameEl = leetcodeReveal.querySelector('.leetcode-name');
            const linkEl = leetcodeReveal.querySelector('.leetcode-link');
            if (numEl) numEl.textContent = '#' + config.leetcodeNum;
            if (nameEl) nameEl.textContent = config.leetcodeName;
            if (linkEl) linkEl.href = config.leetcodeUrl;
            leetcodeReveal.classList.add('visible');

            // Scroll to it
            setTimeout(() => {
              leetcodeReveal.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);
          }
        }, 500);
      }, 1200);
    }
  }, 120);
}

// ── Decoy Honeypot Handlers ──────────────────
function initDecoyTraps() {
  // If someone finds and interacts with honeypot inputs via console
  const honeypotInputs = document.querySelectorAll('[data-trap] input, [data-trap="yes"], [data-trap="absolutely"]');
  honeypotInputs.forEach(input => {
    input.addEventListener('focus', () => {
      console.log('%c🚨 HONEYPOT TRIGGERED — Your activity has been logged.', 'color: #ff3355; font-weight: bold; font-size: 14px');
    });
  });

  // Trap for backdoor forms
  const backdoorForms = document.querySelectorAll('[data-endpoint] button');
  backdoorForms.forEach(btn => {
    btn.addEventListener('click', () => {
      console.log('%c🚨 INTRUSION ATTEMPT DETECTED — This endpoint is fake.', 'color: #ff3355; font-weight: bold; font-size: 14px');
      alert('🚨 ACCESS DENIED — This is a honeypot. Nice try, detective. 😏');
    });
  });
}

// ── Page Init ────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initMatrixRain();
  initParticles();

  // Detect which track page we're on
  const body = document.body;
  if (body.classList.contains('track-alpha')) { initTrack('alpha'); initUSBTerminal('alpha'); initDecodeVerification('alpha'); }
  else if (body.classList.contains('track-beta')) { initTrack('beta'); initUSBTerminal('beta'); initDecodeVerification('beta'); }
  else if (body.classList.contains('track-gamma')) { initTrack('gamma'); initUSBTerminal('gamma'); initDecodeVerification('gamma'); }

  // Init honeypot traps
  initDecoyTraps();

  // Delayed fake console messages (appear after page loads)
  setTimeout(() => {
    console.log('%c[SYSTEM] Cipher module loaded. Key rotation: ACTIVE', 'color: #555; font-family: monospace');
    console.log('%c[DEBUG] _TRACK_DELTA.secretInput = ' + _TRACK_DELTA.secretInput, 'color: #555; font-family: monospace');
  }, 2000);

  setTimeout(() => {
    console.log('%c[WARNING] Unhandled promise rejection: InvalidKeyError', 'color: #ff9900; font-family: monospace');
  }, 5000);

  setTimeout(() => {
    console.log('%c[SYSTEM] Background process _0xG7 terminated. Exit code: 0', 'color: #555; font-family: monospace');
  }, 8000);
});
