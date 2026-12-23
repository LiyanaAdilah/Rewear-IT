// Cart page

// Make typed text safe to put inside HTML
const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);

const getAllContacts = () => {
  let profileContacts = [];
  try {
    profileContacts = JSON.parse(localStorage.getItem('rw_delivery_contacts')) || [];
  } catch {}
  return [...(user.contacts || []), ...profileContacts];
};

const showCart = () => {
  count();
  const total = user.cart.reduce((sum, i) => sum + items[i][2], 0);

  const rows = user.cart.map((i, position) => `
    <p class="cart-row">
      <span>${esc(items[i][0])}, <b>RM ${items[i][2]}</b></span>
      <button type="button" class="alt btn-remove-item" data-remove="${position}">Remove</button>
    </p>`).join('');

  $('cart-list').innerHTML = user.cart.length
    ? rows + `<p class="cart-total-line"><b>Total: RM ${total}</b></p>`
    : '<p class="cart-empty">Your cart is empty. Add something from the shop.</p>';

  const contacts = getAllContacts();
  $('deliver').innerHTML = contacts.length
    ? contacts
        .map(c => {
          const detail = c.address || c.state || '';
          const phone = c.phone ? ` (${esc(c.phone)})` : '';
          return `<option>${esc(c.name)}${phone}${detail ? ' — ' + esc(detail) : ''}</option>`;
        })
        .join('')
    : '<option value="">-- No saved contacts (add in Profile) --</option>';
};

document.addEventListener('click', e => {
  if (e.target.dataset.remove !== undefined) {
    if (!confirm('Are you sure you want to remove this item from your cart?')) {
      return;
    }
    user.cart.splice(Number(e.target.dataset.remove), 1);
    save();
    showCart();
  }
});

$('checkout').onclick = () => {
  if (!user.cart.length) {
    $('cart-msg').textContent = 'Your cart is empty.';
    return;
  }
  if (!getAllContacts().length) {
    $('cart-msg').textContent = 'Add a delivery contact first in Profile.';
    return;
  }
  user.cart = [];
  save();
  showCart();
  $('cart-msg').textContent = 'Order placed. Thank you!';
};

showCart();
