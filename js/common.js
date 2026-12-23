// Code that every page uses

const $ = id => document.getElementById(id);

// Who is logged in? The email is remembered while the browser tab is open.
const user = db.users.find(u => u.email === sessionStorage.getItem('rewearUser'));

// Run a function when a form is submitted, without reloading the page
const submit = (id, fn) => {
  $(id).onsubmit = e => {
    e.preventDefault();
    fn();
  };
};

// Show the number of items in the cart
const count = () => {
  if ($('cart-count')) $('cart-count').textContent = user.cart.length;
};

// Pages with a menu need a logged-in user
if ($('nav')) {
  if (!user) {
    location.href = 'index.html';
  } else {
    count();
    $('logout').onclick = () => {
      sessionStorage.removeItem('rewearUser');
      location.href = 'index.html';
    };
  }
}

// Add a "Show password" button after every password box
document.querySelectorAll('input[type=password]').forEach(input => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'alt';
  button.id = 'show-' + input.id;
  button.textContent = 'Show password';
  button.onclick = () => {
    input.type = input.type === 'password' ? 'text' : 'password';
    button.textContent = input.type === 'password' ? 'Show password' : 'Hide password';
  };
  input.parentNode.after(button);
});
