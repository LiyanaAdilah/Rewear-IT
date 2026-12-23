// Log in page

sessionStorage.removeItem('rewearUser');

// Message left by the sign up page
if (sessionStorage.getItem('rewearNew')) {
  $('login-msg').textContent = 'Account created. Please log in.';
  sessionStorage.removeItem('rewearNew');
}

submit('login-form', () => {
  const email = $('login-email').value.trim().toLowerCase();
  const password = $('login-password').value;

  if (!email || !password) {
    $('login-msg').textContent = 'Please enter both your email and password.';
    return;
  }

  const found = db.users.find(u => u.email === email && u.password === password);
  if (!found) {
    $('login-msg').textContent = 'Invalid email or password.';
    return;
  }

  sessionStorage.setItem('rewearUser', found.email);
  location.href = 'shop.html';
});

const resetBtn = $('reset');
if (resetBtn) {
  resetBtn.onclick = () => {
    db = seed();
    save();
    $('login-msg').textContent = 'Demo data reset.';
  };
}
