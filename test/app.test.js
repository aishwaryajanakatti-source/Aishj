import { describe, it, expect, beforeEach, beforeAll } from 'vitest';
import { getGreetingMessage, initApp } from '../src/app.js';
import { runConfetti, runPartyPopper, runGlowingBurst, runRandomAnimation, clearAnimation, ANIMATIONS } from '../src/animations.js';

function createAppDOM() {
  document.body.innerHTML = `
    <div id="app">
      <main class="card">
        <label for="name-input">Enter Your Name</label>
        <input id="name-input" type="text" placeholder="Type your name here" />
        <button type="button" id="greet-btn">Greet</button>
        <output id="greeting-output" class="greeting-output"></output>
      </main>
      <div id="animation-container" class="animation-container"></div>
    </div>
  `;
  const nameInput = document.getElementById('name-input');
  const greetBtn = document.getElementById('greet-btn');
  const greetingOutput = document.getElementById('greeting-output');
  const animationContainer = document.getElementById('animation-container');
  initApp({ nameInput, greetBtn, greetingOutput, animationContainer });
}

beforeAll(createAppDOM);

describe('getGreetingMessage', () => {
  it('returns "Hello, <name>!" when name is provided', () => {
    expect(getGreetingMessage('Alice')).toBe('Hello, Alice!');
    expect(getGreetingMessage('Bob')).toBe('Hello, Bob!');
  });

  it('trims whitespace from name', () => {
    expect(getGreetingMessage('  Jane  ')).toBe('Hello, Jane!');
  });

  it('returns "Hello!" when name is empty or only whitespace', () => {
    expect(getGreetingMessage('')).toBe('Hello!');
    expect(getGreetingMessage('   ')).toBe('Hello!');
  });

  it('handles non-string by treating as empty', () => {
    expect(getGreetingMessage(null)).toBe('Hello!');
    expect(getGreetingMessage(undefined)).toBe('Hello!');
  });
});

describe('UI structure and content', () => {
  let document;

  beforeEach(() => {
    document = globalThis.document;
  });

  it('has label "Enter Your Name"', () => {
    const label = document.querySelector('label[for="name-input"]');
    expect(label).toBeTruthy();
    expect(label?.textContent?.trim()).toBe('Enter Your Name');
  });

  it('has text input with placeholder "Type your name here"', () => {
    const input = document.getElementById('name-input');
    expect(input).toBeTruthy();
    expect(input?.getAttribute('placeholder')).toBe('Type your name here');
  });

  it('has button labeled "Greet"', () => {
    const btn = document.getElementById('greet-btn');
    expect(btn).toBeTruthy();
    expect(btn?.textContent?.trim()).toBe('Greet');
  });

  it('has greeting output element', () => {
    const output = document.getElementById('greeting-output');
    expect(output).toBeTruthy();
  });

  it('has animation container', () => {
    const container = document.getElementById('animation-container');
    expect(container).toBeTruthy();
  });
});

describe('Greet button behavior', () => {
  let nameInput;
  let greetBtn;
  let greetingOutput;
  let animationContainer;

  beforeEach(() => {
    nameInput = document.getElementById('name-input');
    greetBtn = document.getElementById('greet-btn');
    greetingOutput = document.getElementById('greeting-output');
    animationContainer = document.getElementById('animation-container');
    if (nameInput) nameInput.value = '';
    if (greetingOutput) greetingOutput.textContent = '';
    if (animationContainer) animationContainer.innerHTML = '';
  });

  it('displays "Hello, <name>!" when name is entered and Greet is clicked', () => {
    if (!nameInput || !greetBtn || !greetingOutput) return;
    nameInput.value = 'Alex';
    greetBtn.click();
    expect(greetingOutput.textContent).toBe('Hello, Alex!');
  });

  it('displays "Hello!" when input is empty and Greet is clicked', () => {
    if (!greetBtn || !greetingOutput) return;
    nameInput.value = '';
    greetBtn.click();
    expect(greetingOutput.textContent).toBe('Hello!');
  });

  it('displays greeting below the button (output is in DOM and updated)', () => {
    if (!nameInput || !greetBtn || !greetingOutput) return;
    nameInput.value = 'Test';
    greetBtn.click();
    expect(greetingOutput.textContent).toContain('Hello');
    expect(greetingOutput.textContent).toContain('Test');
  });
});

describe('Animations', () => {
  it('exports exactly three animation types', () => {
    expect(ANIMATIONS).toHaveLength(3);
    expect(ANIMATIONS).toContain(runConfetti);
    expect(ANIMATIONS).toContain(runPartyPopper);
    expect(ANIMATIONS).toContain(runGlowingBurst);
  });

  it('runConfetti adds elements to container and returns cleanup', () => {
    const container = document.createElement('div');
    const cleanup = runConfetti(container);
    expect(container.children.length).toBeGreaterThan(0);
    cleanup();
    expect(container.children.length).toBe(0);
  });

  it('runPartyPopper adds elements and cleanup clears them', () => {
    const container = document.createElement('div');
    const cleanup = runPartyPopper(container);
    expect(container.children.length).toBeGreaterThan(0);
    cleanup();
    expect(container.children.length).toBe(0);
  });

  it('runGlowingBurst adds elements and cleanup clears them', () => {
    const container = document.createElement('div');
    const cleanup = runGlowingBurst(container);
    expect(container.children.length).toBeGreaterThan(0);
    cleanup();
    expect(container.children.length).toBe(0);
  });

  it('runRandomAnimation clears previous animation before running new one', () => {
    const container = document.createElement('div');
    const firstCleanup = runRandomAnimation(container);
    const countAfterFirst = container.children.length;
    expect(countAfterFirst).toBeGreaterThan(0);
    const secondCleanup = runRandomAnimation(container, firstCleanup);
    expect(container.children.length).toBeGreaterThan(0);
    secondCleanup();
    expect(container.children.length).toBe(0);
  });

  it('runRandomAnimation without previous cleanup still runs one animation', () => {
    const container = document.createElement('div');
    const cleanup = runRandomAnimation(container, null);
    expect(container.children.length).toBeGreaterThan(0);
    cleanup();
    expect(container.children.length).toBe(0);
  });

  it('clearAnimation empties container', () => {
    const container = document.createElement('div');
    container.appendChild(document.createElement('div'));
    clearAnimation(container, []);
    expect(container.innerHTML).toBe('');
  });
});
