document.addEventListener('DOMContentLoaded', () => {
  const loginScreen = document.getElementById('login-screen');
  const projectScreen = document.getElementById('project-screen');
  const skipBtn = document.getElementById('skip-btn');
  const loginBtn = document.getElementById('login-btn');
  const usuarioInput = document.getElementById('usuario');
  const senhaInput = document.getElementById('senha');
  const errorBox = document.getElementById('login-error');
  const cardLogin = document.getElementById('card-login');

  // garantir estado inicial
  projectScreen.style.display = 'none';
  projectScreen.setAttribute('aria-hidden', 'true');
  loginScreen.style.display = 'flex';

  let transitioning = false;

  function showProjectScreen() {
    if (transitioning) return;
    transitioning = true;

    // animação de saída
    loginScreen.classList.add('hidden');

    setTimeout(() => {
      loginScreen.style.display = 'none';
      projectScreen.style.display = 'flex';
      projectScreen.classList.remove('hidden');
      projectScreen.classList.add('show');
      projectScreen.setAttribute('aria-hidden', 'false');

      // reset
      loginScreen.classList.remove('hidden');
      transitioning = false;
    }, 500);
  }

  skipBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showProjectScreen();
  });

  loginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const user = usuarioInput.value.trim();
    const pass = senhaInput.value.trim();

    if (user === 'aa' && pass === 'aa') {
      errorBox.style.opacity = 0;
      showProjectScreen();
      return;
    }

    errorBox.textContent = 'Usuário ou senha incorretos';
    errorBox.style.opacity = 1;

    cardLogin.classList.remove('shake');
    void cardLogin.offsetWidth;
    cardLogin.classList.add('shake');

    setTimeout(() => { errorBox.style.opacity = 0; }, 2200);
  });

  // Enter para submeter
  [usuarioInput, senhaInput].forEach(input => {
    input.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') loginBtn.click();
    });
  });
});




