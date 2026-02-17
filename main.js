const themeToggle = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;

// Function to set the theme
function setTheme(theme) {
  htmlEl.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}

// Check for saved theme in localStorage
const savedTheme = localStorage.getItem('theme') || 'light';
setTheme(savedTheme);

// Event listener for the toggle button
themeToggle.addEventListener('click', () => {
  const currentTheme = htmlEl.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  setTheme(newTheme);
});