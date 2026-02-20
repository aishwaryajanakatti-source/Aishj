import { initApp } from './app.js';

const nameInput = document.getElementById('name-input');
const greetBtn = document.getElementById('greet-btn');
const greetingOutput = document.getElementById('greeting-output');
const animationContainer = document.getElementById('animation-container');

initApp({
  nameInput,
  greetBtn,
  greetingOutput,
  animationContainer,
});
