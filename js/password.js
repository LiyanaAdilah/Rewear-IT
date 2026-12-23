// Change password page

submit('pw-form', () => {
  const password = $('new-password').value;
  const confirmPassword = $('confirm-password').value;

  const errors = [];
  if (password.length < 8) errors.push('New password must be at least 8 characters.');
  if (confirmPassword.length < 8) errors.push('Confirm password must be at least 8 characters.');
  if (password !== confirmPassword) errors.push('Passwords do not match.');

  $('pw-msg').className = 'msg';
  if (errors.length) {
    $('pw-msg').textContent = errors.join('\n');
    return;
  }

  user.password = password;
  save();
  $('pw-form').reset();
  $('pw-msg').className = 'msg ok';
  $('pw-msg').textContent = 'Password changed.';
});
