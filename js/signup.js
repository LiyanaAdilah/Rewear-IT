// Sign up page

// Live password strength message
const rules = () => {
  const password = $('su-password').value;
  const types = [
    ['uppercase', /[A-Z]/],
    ['lowercase', /[a-z]/],
    ['number', /\d/],
    ['symbol', /[^A-Za-z0-9]/]
  ];
  const passed = types.filter(t => t[1].test(password)).length;
  const strength = ['Very weak', 'Very weak', 'Weak', 'Good', 'Strong'][passed];
  const list = types.map(t => (t[1].test(password) ? '✓ ' : '- ') + t[0]).join(', ');
  const length = password.length >= 8 ? '✓' : '-';

  $('su-rules').textContent = `Strength: ${strength}. ${length} 8+ characters. Need 3 of: ${list}`;
};
$('su-password').oninput = rules;
rules();

// Returns the first problem found, or '' if everything is fine
const check = (name, phone, email, address, password, confirmPassword) => {
  const types = [/[A-Z]/, /[a-z]/, /\d/, /[^A-Za-z0-9]/].filter(r => r.test(password)).length;

  if (!name) return 'Please enter your full name.';
  if (!/^01\d{8,9}$/.test(phone)) return 'Phone must be 10 to 11 digits and start with 01.';
  if (!/^[\w.%+-]+@gmail\.com$/.test(email)) return 'Email must end with @gmail.com.';
  if (db.users.some(u => u.email === email)) return 'This email is already registered.';
  if (!address) return 'Please enter your delivery address.';
  if (password.length < 8 || types < 3) return 'Password needs 8+ characters and 3 of the 4 character types.';
  if (password !== confirmPassword) return 'Confirm password does not match.';
  return '';
};

submit('signup-form', () => {
  const name = $('su-name').value.trim();
  const phone = $('su-phone').value;
  const email = $('su-email').value.trim().toLowerCase();
  const address = $('su-address').value.trim();
  const password = $('su-password').value;

  const error = check(name, phone, email, address, password, $('su-confirm').value);
  if (error) {
    $('signup-msg').textContent = error;
    return;
  }

  db.users.push({ name, phone, email, address, password, cart: [], contacts: [] });
  save();
  sessionStorage.setItem('rewearNew', 'yes');
  location.href = 'index.html';
});
