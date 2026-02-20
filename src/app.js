import { runRandomAnimation } from './animations.js';

/**
 * Builds the greeting message from the given name (trimmed).
 * @param {string} name
 * @returns {string} e.g. "Hello, Jane" or "Hello"
 */
export function getGreetingMessage(name) {
  const trimmed = typeof name === 'string' ? name.trim() : '';
  return trimmed ? `Hello, ${trimmed}!` : 'Hello!';
}

/**
 * Initializes the greeting app: wires input, button, output, and animations.
 * @param {Object} elements - { nameInput, greetBtn, greetingOutput, animationContainer }
 */
export function initApp(elements) {
  const { nameInput, greetBtn, greetingOutput, animationContainer } = elements;
  let animationCleanup = null;

  if (!nameInput || !greetBtn || !greetingOutput || !animationContainer) {
    throw new Error('Missing required DOM elements');
  }

  greetBtn.addEventListener('click', () => {
    const name = nameInput.value;
    greetingOutput.textContent = getGreetingMessage(name);

    animationCleanup = runRandomAnimation(animationContainer, animationCleanup);
  });
}
