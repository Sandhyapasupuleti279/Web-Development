let isLogin = true;
const formTitle = document.getElementById('form-title');
const switchLink = document.getElementById('switch');
const errorMsg = document.getElementById('error-msg');
const authForm = document.getElementById('authForm');

switchLink.addEventListener('click', () => {
  isLogin = !isLogin;
  formTitle.textContent = isLogin ? 'Login' : 'Register';
  switchLink.textContent = isLogin ? 'Register' : 'Login';
  errorMsg.textContent = '';
});

authForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  if (password.length < 6) {
    errorMsg.textContent = 'Password must be at least 6 characters.';
    return;
  }

  if (isLogin) {
    alert(`Welcome back, ${username}!`);
  } else {
    alert(`Account created successfully for ${username}!`);
  }

  authForm.reset();
});
