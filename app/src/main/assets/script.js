'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('demoButton');
  const message = document.getElementById('message');
  button.addEventListener('click', () => {
    message.textContent = 'JavaScript fonctionne correctement dans Qeria WebView ✓';
  });
});
