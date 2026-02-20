const COLORS = ['#7c3aed', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#ef4444', '#8b5cf6'];

/**
 * Clears all children from the animation container and cancels any timeouts.
 * @param {HTMLElement} container
 * @param {number[]} timeouts - array of timeout IDs to clear
 */
export function clearAnimation(container, timeouts = []) {
  timeouts.forEach((id) => clearTimeout(id));
  timeouts.length = 0;
  if (container) {
    container.innerHTML = '';
  }
}

/**
 * Runs confetti animation: many colored pieces falling from the top.
 * @param {HTMLElement} container
 * @returns {function} cleanup function
 */
export function runConfetti(container) {
  const timeouts = [];
  const pieceCount = 60;
  const duration = 3000;

  for (let i = 0; i < pieceCount; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.top = '-20px';
    piece.style.backgroundColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    piece.style.animationDuration = `${duration}ms`;
    piece.style.animationDelay = `${Math.random() * 400}ms`;
    container.appendChild(piece);
  }

  const cleanupId = setTimeout(() => {
    clearAnimation(container, timeouts);
  }, duration + 500);
  timeouts.push(cleanupId);

  return () => clearAnimation(container, timeouts);
}

/**
 * Party popper effect: burst of particles from the center.
 * @param {HTMLElement} container
 * @returns {function} cleanup function
 */
export function runPartyPopper(container) {
  const timeouts = [];
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  const particleCount = 50;
  const duration = 2500;

  for (let i = 0; i < particleCount; i++) {
    const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 0.5;
    const dist = 150 + Math.random() * 200;
    const endX = centerX + Math.cos(angle) * dist;
    const endY = centerY + Math.sin(angle) * dist - 100;

    const particle = document.createElement('div');
    particle.className = 'popper-particle';
    particle.style.left = `${centerX}px`;
    particle.style.top = `${centerY}px`;
    particle.style.backgroundColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    particle.style.setProperty('--popper-end', `translate(${endX - centerX}px, ${endY - centerY}px) scale(0)`);
    particle.style.animationDuration = `${duration}ms`;
    particle.style.animationDelay = `${Math.random() * 200}ms`;
    container.appendChild(particle);
  }

  const cleanupId = setTimeout(() => {
    clearAnimation(container, timeouts);
  }, duration + 400);
  timeouts.push(cleanupId);

  return () => clearAnimation(container, timeouts);
}

/**
 * Glowing burst: expanding rings from the center.
 * @param {HTMLElement} container
 * @returns {function} cleanup function
 */
export function runGlowingBurst(container) {
  const timeouts = [];
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  const ringCount = 4;
  const duration = 1800;

  for (let i = 0; i < ringCount; i++) {
    const ring = document.createElement('div');
    ring.className = 'burst-ring';
    ring.style.left = `${centerX}px`;
    ring.style.top = `${centerY}px`;
    ring.style.width = '0';
    ring.style.height = '0';
    ring.style.marginLeft = '0';
    ring.style.marginTop = '0';
    ring.style.animationDuration = `${duration}ms`;
    ring.style.animationDelay = `${i * 120}ms`;
    container.appendChild(ring);
  }

  const cleanupId = setTimeout(() => {
    clearAnimation(container, timeouts);
  }, duration + 500);
  timeouts.push(cleanupId);

  return () => clearAnimation(container, timeouts);
}

const ANIMATIONS = [runConfetti, runPartyPopper, runGlowingBurst];

/**
 * Picks and runs one random animation. Clears any existing animation first.
 * @param {HTMLElement} container
 * @param {function|null} currentCleanup
 * @returns {function} cleanup for the new animation
 */
export function runRandomAnimation(container, currentCleanup) {
  if (currentCleanup) {
    currentCleanup();
  }
  const index = Math.floor(Math.random() * ANIMATIONS.length);
  return ANIMATIONS[index](container);
}

export { ANIMATIONS };
