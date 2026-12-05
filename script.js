// This file makes the light/dark mode button work.
// The site starts in light mode and remembers the visitor's choice.

// Read the saved choice. Some browsers block storage, so we use try/catch.
function getSavedTheme() {
  try {
    return localStorage.getItem('theme');
  } catch (error) {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem('theme', theme);
  } catch (error) {
    // The button still works; the choice just is not remembered.
  }
}

// styles.css looks at data-theme to decide which colours to use.
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

// Apply the saved theme straight away.
applyTheme(getSavedTheme() === 'dark' ? 'dark' : 'light');

// Wait until the page has loaded before looking for the button.
document.addEventListener('DOMContentLoaded', function () {
  const button = document.getElementById('theme-toggle');

  function isDark() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function updateLabel() {
    button.textContent = isDark() ? 'Light mode' : 'Dark mode';
  }

  button.addEventListener('click', function () {
    const newTheme = isDark() ? 'light' : 'dark';
    applyTheme(newTheme);
    saveTheme(newTheme);
    updateLabel();
  });

  updateLabel();
  button.hidden = false; // Only show the button when JavaScript is working.
});
