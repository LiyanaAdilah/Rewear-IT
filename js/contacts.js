// Delivery contacts page

let direction = 0; // 1 = A to Z, -1 = Z to A, 0 = no sorting

const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const rows = document.querySelector('#results tbody');

// Fill the state drop-down list
const states = 'Johor,Kedah,Kelantan,Melaka,Negeri Sembilan,Pahang,Perak,Perlis,Pulau Pinang,Sabah,Sarawak,Selangor,Terengganu,Kuala Lumpur,Labuan,Putrajaya';
states.split(',').forEach(s => $('state').add(new Option(s)));

// Search, sort and draw the table
const showContacts = () => {
  const text = $('search-name').value.trim().toLowerCase();
  const gender = $('filter-gender').value;

  const result = user.contacts.filter(c =>
    c.name.toLowerCase().includes(text) && (!gender || c.gender === gender));

  if (direction) result.sort((a, b) => direction * a.name.localeCompare(b.name));

  rows.innerHTML = result.map(c => `
    <tr>
      <td>${esc(c.name)}</td>
      <td>${esc(c.phone)}</td>
      <td>${esc(c.email)}</td>
      <td>${esc(c.state)}</td>
      <td>${esc(c.gender)}</td>
      <td><button data-del="${c.id}">Delete</button></td>
    </tr>`).join('');

  $('empty').textContent = result.length ? '' : 'No contacts found.';
};

$('search-btn').onclick = () => { direction = 0; showContacts(); };
$('sort-asc').onclick = () => { direction = 1; showContacts(); };
$('sort-desc').onclick = () => { direction = -1; showContacts(); };

submit('add-form', () => {
  const name = $('name').value.trim();
  const phone = $('phone').value.trim();
  const email = $('email').value.trim();
  const state = $('state').value;
  const gender = document.querySelector('[name=gender]:checked');

  const errors = [];
  if (!name) errors.push('Name is required.');
  if (!phone) errors.push('Phone is required.');
  else if (!/^\d{8,15}$/.test(phone)) errors.push('Phone must be at least 8 digits, numbers only.');
  if (!email) errors.push('Email is required.');
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Email format is incorrect.');
  if (!state) errors.push('State is required.');
  if (!gender) errors.push('Gender is required.');

  $('add-msg').className = 'msg';
  if (errors.length) {
    $('add-msg').textContent = errors.join('\n');
    return;
  }

  user.contacts.push({ id: Date.now(), name, phone, email, state, gender: gender.value });
  save();
  $('add-form').reset();
  showContacts();
  $('add-msg').className = 'msg ok';
  $('add-msg').textContent = 'Contact added.';
});

document.addEventListener('click', e => {
  if (e.target.dataset.del && confirm('Delete this contact?')) {
    user.contacts = user.contacts.filter(c => c.id != e.target.dataset.del);
    save();
    showContacts();
  }
});

$('empty').textContent = 'Press Search to show your contacts.';
